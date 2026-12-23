# Browser configuration

Configure public values in the build environment. VITE_API_URL is the public API base. VITE_GOOGLE_CLIENT_ID and VITE_MICROSOFT_CLIENT_ID identify the public OAuth clients. DEV is a Vite build flag. Treat every VITE_ value as public. Keep signing keys, gateway secrets and OAuth secrets on the server.

Run `node check-release.mjs` before committing. In CI run `npm ci`, set RELEASE_PRIVATE_CANARY to a random synthetic marker, then run `npm run build` and `node check-release.mjs public dist`. Publish only dist. Run an offline redacted secret scan separately. Never upload local configuration or scanner output.

Verify the hosting headers in preview. The report-only CSP is a compatibility probe. Check console violations for inline styling, external providers, fonts and API origins before proposing enforcement. Review HTTPS redirects and HSTS at the TLS provider. Enable repository push protection and dependency alerts with owner approval.

Use npm run build from the project root for release verification. The check reads indexed paths and staged changes in Git, or checks a clean exported tree without Git. Run the separate offline secret scan as well. Keep customer exports outside the repository. The pattern check cannot classify arbitrary customer data.
