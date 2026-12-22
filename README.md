# বাজার দর · BazarDor

A Bengali price comparison website for everyday groceries in Bangladesh. Compare today's prices, see the biggest changes and sign in to inspect individual markets.

## Quick start on Ubuntu

Install Node.js **24.x** with npm. Extract the entire ZIP, then open a terminal in the bazar-dor directory.

```bash
npm ci
npm run setup
npm run dev
```

Open http://localhost:3000 and register a test account. Sign in separately after registration. Setup generates a private random secret in .env.local and applies Better Auth migrations to local.sqlite. Both are ignored by Git. Use the exact configured site origin, including the port. No OAuth keys are required for email login.

To check production locally, stop the dev server and run `npm run build`, then `npm start`.

## Features

- Bengali dates in the Dhaka time zone, Bengali digits and a scrolling price ticker.
- Top six percentage increases and decreases, plus the complete product grid.
- Dynamic categories with numeric sorting, skeleton loading and friendly missing pages.
- Session-protected product pages with a division and price range for every market. The estimated average gives each market's range midpoint equal weight.
- Better Auth email registration, sign-in, sign-out and Google and GitHub OAuth integrations.
- Protected profile and separate name editor with success and error notifications.

## Stack and data

Next.js App Router, React, Tailwind CSS, Lucide, React Hot Toast, Noto Sans Bengali, Better Auth, SQLite locally and PostgreSQL for hosting.

The [assignment](https://github.com/ProgrammingHero1/B14-A7-Bazar-Dor) supplies both PNGs and the sample data. lib/data.js requests the Programming Hero API and its two mirrors, accepting the first valid result. The fetch revalidation interval is 15 minutes. A bundled snapshot of 33 products and 8 categories provides backup data. These are assignment examples, not verified live retail prices.

## Publish to GitHub

Keep the hidden .git directory to retain the included Codex-authored commits. Inspect them with `git log --oneline`. Sign in to Git on your laptop, create an [empty repository](https://github.com/new) without an initial README and run the following command after replacing USERNAME.

```bash
bash publish.sh https://github.com/USERNAME/B14-A7-Bazar-Dor.git
```

This pushes main without force. Never upload .env.local, database files or OAuth secrets. Uploading individual files through the GitHub web UI loses Git history.

## Deploy on Vercel

1. Create an empty PostgreSQL database, for example on [Neon](https://neon.com/). Use a dedicated database. Copy its connection string including the SSL settings.
2. Add DATABASE_URL to .env.local using the format in .env.example. Stop the local server and run `npm run setup` again. This creates Better Auth tables in that database. Local test accounts stay in SQLite. Remove DATABASE_URL locally after setup to keep development data separate.
3. Import the repository at [Vercel](https://vercel.com/new). Use Next.js, Node 24.x, and the default build settings. Add DATABASE_URL, BETTER_AUTH_SECRET and BETTER_AUTH_URL as server environment variables. Generate a new production secret with `openssl rand -hex 32`. Set BETTER_AUTH_URL to the final HTTPS site origin without a trailing slash. If Vercel assigns a different domain, correct this value and redeploy.
4. Configure both OAuth providers below. Add the four provider variables on Vercel and redeploy. No secrets belong in NEXT_PUBLIC variables.
5. Test the deployed site using the checklist. Submit your GitHub repository URL and the production website URL.

### Social login

Create a Web application in [Google Cloud](https://console.cloud.google.com/apis/credentials) and an OAuth app in [GitHub](https://github.com/settings/developers). Replace YOUR-DOMAIN with the production hostname.

| Provider | Server variables | Authorized callback |
| --- | --- | --- |
| Google | GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET | https://YOUR-DOMAIN/api/auth/callback/google |
| GitHub | GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET | https://YOUR-DOMAIN/api/auth/callback/github |

Use the site origin as the homepage. For local tests use http://localhost:3000 with the same callback paths and separate app credentials where needed. Restart after editing .env.local. Google apps in testing require allowed test users. Buttons show a configuration message until credentials are present.

## Submission checks

- Check / and /category/chal on a phone and desktop. Test both sorting directions.
- Visit /product/sorno-machi-chal signed out. Expect a login redirect and notification.
- Register, sign in, reopen the product and reload it directly. Inspect the market rows.
- Test both social providers using the public domain.
- Edit the name at /my-profile/update and refresh /my-profile. Log out and confirm access is restricted.
- Check /category/invalid and /product/unknown for a working return link.
- Inspect the browser console and check the home page for the saved-data banner.
