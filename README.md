<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/dab57351-7160-48fc-beb7-6b54b90714d3

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Contact form

New inquiries are sent to `hasnatimtiaz949@gmail.com`. The visitor's address is
set as Reply-To so you can reply directly to the inquiry.

1. Enable 2-Step Verification for the Gmail account that will send the messages.
2. Create a [Google App Password](https://myaccount.google.com/apppasswords) for Oplyza.
3. Add it as `CONTACT_GMAIL_APP_PASSWORD` in your hosting provider's server
   secrets, or in `.env.local` for local development. If the Gmail sender differs
   from the recipient, also set `CONTACT_SMTP_USER` to the sending address.
4. For production, run `npm run build` and then `npm start`. The Node server
   serves both the site and the form endpoint. Static-only hosting does not
   run the form endpoint.

Restart the server after updating its environment.
