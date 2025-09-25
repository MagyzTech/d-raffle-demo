# D-Raffle Demo

A Next.js raffle application built with Tailwind CSS, featuring user authentication, ticket purchasing, and payment integration.

## Features

- User registration and authentication
- Ticket purchasing system
- Payment integration with Paystack
- Referral system
- Investment enrollment
- Responsive design with Tailwind CSS

## Deploy your own

Deploy using [Vercel](https://vercel.com):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/MagyzTech/d-raffle-demo)

## Setup

1. Clone the repository:
```bash
git clone https://github.com/MagyzTech/d-raffle-demo.git
cd d-raffle-demo
```

2. Install dependencies:
```bash
yarn install
```

3. Create environment file:
```bash
cp .env.example .env.local
```

4. Add your Paystack keys to `.env.local`:
```
PAYSTCK_KEY=your_paystack_public_key
PAYSTACK_SECRET_KEY=your_paystack_secret_key
```

5. Start development server:
```bash
yarn dev
```

## How to use

Execute [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app) with [npm](https://docs.npmjs.com/cli/init) or [Yarn](https://yarnpkg.com/lang/en/docs/cli/create/) to bootstrap the example:

```bash
npx create-next-app --example with-tailwindcss with-tailwindcss-app
# or
yarn create next-app --example with-tailwindcss with-tailwindcss-app
```

Deploy it to the cloud with [Vercel](https://vercel.com/new?utm_source=github&utm_medium=readme&utm_campaign=next-example) ([Documentation](https://nextjs.org/docs/deployment)).
