# heathersandbox

A small [Next.js](https://nextjs.org) starter with sign-in by [Clerk](https://clerk.com).

| Page | Who can see it |
|------|----------------|
| `/` | Everyone |
| `/sign-in`, `/sign-up` | Everyone |
| `/dashboard` | Signed-in users only |

## Run it on your computer

You need Node.js 20.9 or later.

```bash
npm install
npx clerk@latest init --accountless --no-skills
npm run dev
```

Open http://localhost:3000.

The `clerk init` step writes temporary development keys to `.env.local`, so you
can try sign-in without a Clerk account. To use your own Clerk app instead, copy
`.env.example` to `.env.local` and paste in its two keys.

## Deploy to Vercel

1. Import this repository at https://vercel.com/new.
2. In the project, add Clerk from the Vercel Marketplace, which sets
   `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY` for you.
3. Redeploy so that the build picks up the keys.

The build fails until the keys are set.

## Protect another page

Call `await auth.protect()` before the page reads or shows anything private, as
`app/dashboard/page.tsx` does. `proxy.ts` does not protect pages by itself.
