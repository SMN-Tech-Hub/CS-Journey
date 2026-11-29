# Vercel Deployment

1. Push the repository to GitHub, GitLab, or Bitbucket.
2. Import it in Vercel.
3. Use the Next.js preset. The build command is `npm run build`.
4. Set environment variables if email delivery or analytics integrations are added later.
5. Deploy. Static article routes are generated from `generateStaticParams`.

The included contact API currently acknowledges submissions safely. Add a transactional email or CRM provider in `src/app/api/contact/route.ts` before collecting real messages.

## Verification
```bash
npm install
npm run build
npm run start
```
