# HumanTest 2.0 beta
Use Node 22 or newer. Run npm ci and npm run build. Keep the existing Vercel Vite settings. Outside https://humantest-steel.vercel.app, without the two public settings below, the site stays in guest mode.

The existing HumanTest database already has the schema. Do not run it twice.

1. In a new Supabase project, run supabase/accounts.sql once in SQL Editor. This creates a private score table. Supabase Auth manages users. No admin key belongs in this repository.
2. In Supabase Authentication, enable Google. Create a Web application OAuth client with Google using the callback URL displayed by Supabase as the authorized redirect URI. Put the client ID and secret in the Supabase Google provider settings only. Add test users if your Google app is in testing.
3. Set the Supabase Authentication Site URL to your production origin. Allow the exact redirect URL https://humantest-steel.vercel.app/dashboard/ if using the existing Vercel domain. Add the corresponding /dashboard/ URL when changing domains.
4. In Vercel set VITE_SUPABASE_URL to the project HTTPS URL and VITE_SUPABASE_PUBLISHABLE_KEY to the sb_publishable_ key. Redeploy after setting both. Never put a secret or service role key in a VITE variable.
5. Open Dashboard, continue with Google, complete a test, then sign in on another browser and verify the result. Check a different account sees no scores. Test deletion with disposable accounts before launch.

This release supports Google registration and sign-in only. Guest history can be transferred by confirmation on the dashboard. Only verified score summaries move. Detailed trial logs are discarded on transfer. Signed-in attempts save compact summaries, not detailed trials. Personal bests use the latest 500 attempts. Older cloud rows still consume database storage until cleared. No automatic retry for failed saves. Scores are submitted by clients and unsuitable for verified rankings. Keep public leaderboards disabled. Review consent, retention and account deletion before a public launch. The dashboard clears scores only, not the underlying identity.

## Optional manual AdSense units (v2.2)
Use commercial-compatible hosting. Set VITE_ADSENSE_CLIENT (ca-pub- followed by 16 digits) to generate the homepage verification tag and ads.txt for a direct Google publisher. Check your account's required ads.txt line before using. Configure the final SITE_URL, publish accurate privacy and cookie disclosures, set up the required regional consent messages and CMP, and get site approval. Leave Auto ads off. Create responsive display units and set VITE_ADSENSE_HOME_SLOT and VITE_ADSENSE_RESULT_SLOT to their numeric IDs. Only after those steps set VITE_ADSENSE_ENABLED=true and rebuild. Disable by removing that flag and rebuilding. Slots appear below the home grid and after result notes. No game score or account data is passed as ad targeting parameters. No consent platform is bundled.
