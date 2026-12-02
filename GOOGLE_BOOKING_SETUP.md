# Google Calendar and Gmail booking setup

The booking form sends a request to `contactkaniautos@gmail.com` and creates a private tentative event in the primary Google Calendar. A preferred time is optional; date-only requests appear as all-day events. Customers still need to submit the complete form, and the page says that a request is not confirmed until Kani Autos replies.

Google credentials stay on the server. Never put them in React code or commit a populated environment file.

## Create Google credentials

1. In [Google Cloud Console](https://console.cloud.google.com/), create or select a project and enable the **Google Calendar API** and **Gmail API**.
2. Configure the OAuth consent screen for the Google account that owns `contactkaniautos@gmail.com`. Add these scopes:
   - `https://www.googleapis.com/auth/calendar.events`
   - `https://www.googleapis.com/auth/gmail.send`
3. Create an OAuth client ID. For the OAuth Playground method below, use a Web application client and add `https://developers.google.com/oauthplayground` as an authorized redirect URI.
4. Open [OAuth 2.0 Playground](https://developers.google.com/oauthplayground/), open its settings, enable **Use your own OAuth credentials**, and enter that client ID and secret.
5. In Step 1, authorize both scopes above while signed in as `contactkaniautos@gmail.com`. In Step 2, exchange the authorization code and copy the refresh token from the response. Keep this token private.

Google may require consent-screen verification for sensitive Gmail access before unrestricted production use. Refresh-token behavior also depends on the consent screen publishing status; Google documents that authorizations for external apps left in Testing expire after seven days.

## Configure local development

Copy `google-calendar.env.example` to `.env.local`, fill in the actual OAuth values, then run Vite on port 3000. The local Vite middleware forwards `/api/bookings` to the same server-side handler Vercel uses. `.env.local` is ignored by Git.

## Configure Vercel

In the Vercel project settings, add the variables from `google-calendar.env.example` under **Settings → Environment Variables** for Production (and Preview if desired), then redeploy. The public website works with Google only after these server-side values are set.

The API uses Google's [Calendar Events insert endpoint](https://developers.google.com/workspace/calendar/api/v3/reference/events/insert) and [Gmail messages send endpoint](https://developers.google.com/workspace/gmail/api/reference/rest/v1/users.messages/send). OAuth setup details are in Google's [web server OAuth guide](https://developers.google.com/identity/protocols/oauth2/web-server) and [production readiness guidance](https://developers.google.com/identity/protocols/oauth2/production-readiness/sensitive-scope-verification).
