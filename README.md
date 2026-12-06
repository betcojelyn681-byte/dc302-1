This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Lab Answers

### Why do we await params in Next.js 16?

In Next.js 16, `params` is a Promise rather than a plain object. You must `await params` to access the dynamic route values (like `slug`) because the route parameters are resolved asynchronously. This enables better streaming and parallel rendering.

### When does loading.tsx show, and when does error.tsx show?

`loading.tsx` shows immediately when navigating to a route while the page content is still loading (for example, during the 2-second delay in the project page). `error.tsx` shows when an error is thrown while rendering a route in that segment (for example, visiting `/projects/broken` throws an error).

### Why must error.tsx start with "use client"?

`error.tsx` is an error boundary that must handle errors on the client side, including user interactions like clicking the retry/reset button. Error boundaries use React hooks and event handlers, which only work in Client Components, so `error.tsx` must be marked with `"use client"`.
