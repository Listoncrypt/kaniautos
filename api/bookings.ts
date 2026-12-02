import { Buffer } from "node:buffer";
import type { IncomingMessage, ServerResponse } from "node:http";

type BookingRequest = IncomingMessage & { body?: unknown };
type BookingDetails = {
  name: string;
  phone: string;
  email: string;
  vehicle: string;
  service: string;
  location: string;
  date: string;
  time: string;
  notes: string;
  companyWebsite?: string;
};

const BUSINESS_EMAIL = process.env.GOOGLE_ACCOUNT_EMAIL || "contactkaniautos@gmail.com";
const TIME_ZONE = process.env.GOOGLE_CALENDAR_TIME_ZONE || "Europe/London";
const ALLOWED_ORIGINS = new Set(
  (process.env.BOOKING_ALLOWED_ORIGINS ||
    "https://kaniautos.vercel.app,http://localhost:3000,http://127.0.0.1:3000,http://localhost:8443,http://127.0.0.1:8443")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
);

function reply(
  response: ServerResponse,
  status: number,
  payload: Record<string, unknown>,
) {
  response.statusCode = status;
  response.setHeader("Content-Type", "application/json; charset=utf-8");
  response.setHeader("Cache-Control", "no-store");
  response.end(JSON.stringify(payload));
}

async function getRequestBody(request: BookingRequest): Promise<unknown> {
  if (request.body && typeof request.body === "object") return request.body;
  if (typeof request.body === "string") return JSON.parse(request.body);

  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of request) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    size += buffer.length;
    if (size > 16_384) throw new Error("Booking form is too large.");
    chunks.push(buffer);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

function clean(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function isValidDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}

function isFutureBookingDate(date: string, time: string): boolean {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const value = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  const today = `${value("year")}-${value("month")}-${value("day")}`;

  if (date !== today) return date > today;
  if (!time) return true;
  return time >= `${value("hour")}:${value("minute")}`;
}

function addWallClockHour(date: string, time: string): { date: string; time: string } {
  const start = new Date(`${date}T${time}:00.000Z`);
  start.setUTCHours(start.getUTCHours() + 1);
  return {
    date: start.toISOString().slice(0, 10),
    time: start.toISOString().slice(11, 16),
  };
}

function nextDate(date: string): string {
  const next = new Date(`${date}T00:00:00.000Z`);
  next.setUTCDate(next.getUTCDate() + 1);
  return next.toISOString().slice(0, 10);
}

async function getAccessToken(): Promise<string> {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  const refreshToken = process.env.GOOGLE_REFRESH_TOKEN;

  if (!clientId || !clientSecret || !refreshToken) {
    throw new Error("Google Calendar and Gmail are not configured yet.");
  }

  const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      refresh_token: refreshToken,
      grant_type: "refresh_token",
    }),
  });
  const token = (await tokenResponse.json()) as { access_token?: string };
  if (!tokenResponse.ok || !token.access_token) {
    throw new Error("Google authorization could not be refreshed.");
  }
  return token.access_token;
}

async function sendBookingEmail(accessToken: string, booking: BookingDetails) {
  const dateAndTime = booking.time ? `${booking.date} at ${booking.time}` : `${booking.date} (time not specified)`;
  const body = [
    "A new booking request was submitted on the Kani Autos website.",
    "",
    "This is a request and is not confirmed until you contact the customer.",
    "",
    `Name: ${booking.name}`,
    `Phone: ${booking.phone}`,
    `Email: ${booking.email}`,
    `Vehicle: ${booking.vehicle}`,
    `Service: ${booking.service}`,
    `Location: ${booking.location}`,
    `Preferred date and time: ${dateAndTime}`,
    `Notes: ${booking.notes || "None"}`,
  ].join("\r\n");
  const message = [
    `To: ${BUSINESS_EMAIL}`,
    "Subject: New booking request - Kani Autos",
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=UTF-8",
    "Content-Transfer-Encoding: base64",
    "",
    Buffer.from(body, "utf8").toString("base64"),
  ].join("\r\n");

  const response = await fetch("https://gmail.googleapis.com/gmail/v1/users/me/messages/send", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ raw: Buffer.from(message, "utf8").toString("base64url") }),
  });
  if (!response.ok) throw new Error("The booking email could not be sent.");
}

async function addCalendarEvent(accessToken: string, booking: BookingDetails) {
  const dateAndTime = booking.time ? `${booking.date} at ${booking.time}` : `${booking.date} (all day)`;
  const event = {
    summary: `Booking request: ${booking.service}`,
    description: [
      "Website booking request — not yet confirmed.",
      "",
      `Name: ${booking.name}`,
      `Phone: ${booking.phone}`,
      `Email: ${booking.email}`,
      `Vehicle: ${booking.vehicle}`,
      `Service: ${booking.service}`,
      `Location: ${booking.location}`,
      `Preferred date and time: ${dateAndTime}`,
      `Notes: ${booking.notes || "None"}`,
    ].join("\n"),
    location: booking.location,
    visibility: "private",
    status: "tentative",
    ...(booking.time
      ? {
          start: { dateTime: `${booking.date}T${booking.time}:00`, timeZone: TIME_ZONE },
          end: (() => {
            const end = addWallClockHour(booking.date, booking.time);
            return { dateTime: `${end.date}T${end.time}:00`, timeZone: TIME_ZONE };
          })(),
        }
      : { start: { date: booking.date }, end: { date: nextDate(booking.date) } }),
  };
  const calendarId = encodeURIComponent(process.env.GOOGLE_CALENDAR_ID || "primary");
  const response = await fetch(
    `https://www.googleapis.com/calendar/v3/calendars/${calendarId}/events?sendUpdates=none`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(event),
    },
  );
  if (!response.ok) throw new Error("The Calendar event could not be created.");
}

export default async function bookingHandler(
  request: BookingRequest,
  response: ServerResponse,
) {
  const origin = request.headers.origin;
  if (origin && !ALLOWED_ORIGINS.has(origin)) {
    return reply(response, 403, { error: "This booking request is not allowed." });
  }

  if (origin) {
    response.setHeader("Access-Control-Allow-Origin", origin);
    response.setHeader("Vary", "Origin");
  }
  response.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  response.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (request.method === "OPTIONS") {
    response.statusCode = 204;
    return response.end();
  }
  if (request.method !== "POST") {
    return reply(response, 405, { error: "Use POST to send a booking request." });
  }

  let rawBooking: unknown;
  try {
    rawBooking = await getRequestBody(request);
  } catch {
    return reply(response, 400, { error: "Enter your booking details and try again." });
  }
  if (!rawBooking || typeof rawBooking !== "object") {
    return reply(response, 400, { error: "Enter your booking details and try again." });
  }

  const values = rawBooking as Record<string, unknown>;
  if (clean(values.companyWebsite, 200)) {
    return reply(response, 200, { ok: true, calendarAdded: true });
  }

  const booking: BookingDetails = {
    name: clean(values.name, 120),
    phone: clean(values.phone, 60),
    email: clean(values.email, 254),
    vehicle: clean(values.vehicle, 120) || "Not provided",
    service: clean(values.service, 100) || "General enquiry",
    location: clean(values.location, 180) || "Not provided",
    date: clean(values.date, 10),
    time: clean(values.time, 5),
    notes: clean(values.notes, 1000),
  };

  const requiredFields = [booking.name, booking.phone, booking.date];
  const validTime = !booking.time ||
    (/^([01]\d|2[0-3]):[0-5]\d$/.test(booking.time));
  if (
    requiredFields.some((field) => !field) ||
    (booking.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(booking.email)) ||
    !isValidDate(booking.date) ||
    !validTime ||
    !isFutureBookingDate(booking.date, booking.time)
  ) {
    return reply(response, 400, { error: "Check the booking details and choose a future date." });
  }

  try {
    const accessToken = await getAccessToken();
    await sendBookingEmail(accessToken, booking);
    try {
      await addCalendarEvent(accessToken, booking);
      return reply(response, 200, { ok: true, calendarAdded: true });
    } catch (error) {
      console.error("Calendar event creation failed", error);
      return reply(response, 200, {
        ok: true,
        calendarAdded: false,
        message: "Your request was emailed, but could not be added to Calendar automatically.",
      });
    }
  } catch (error) {
    console.error("Booking notification failed", error);
    const message = error instanceof Error && error.message.includes("not configured")
      ? error.message
      : "We could not send your request just now. Please try again or call us.";
    return reply(response, 503, { error: message });
  }
}
