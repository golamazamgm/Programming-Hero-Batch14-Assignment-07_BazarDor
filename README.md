# বাজার দর (Bazar Dor)

A modern Bengali daily grocery & commodity price tracker built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4**, **DaisyUI v5**, and **Better Auth** with **MongoDB** — completed for **Programming Hero Batch 14 — Assignment 7**.

- **Live Demo:** [https://bazar-dor-by-azam.vercel.app/](https://bazar-dor-by-azam.vercel.app/)
- **Assignment Requirements:** [ProgrammingHero1/B14-A7-Bazar-Dor](https://github.com/ProgrammingHero1/B14-A7-Bazar-Dor)

---

## Features

- **Live Price Ticker & Navigation Header**
  - Displays today's date in Bengali (`bn-BD`), quick category navigation pills, and a continuous scrolling marquee of latest product prices and percentage changes.
- **Home Page (`/`)**
  - Hero banner with Bengali date badge and quick navigation to all categories.
  - Highlights daily price increases and decreases with `ProductCard` summaries.
- **Categories (`/categories` & `/categories/[productType]`)**
  - Browse all 8 commodity categories (`চাল`, `ডাল`, `তেল`, `সবজি`, `মাছ`, `মাংস`, `ডিম-দুধ`, `মসলা`) with icons and product counts.
  - Interactive sorting on category product lists and custom `notFound()` handling for invalid categories.
- **Product Detail & Market Breakdown (`/product/[singleProduct]`)** *(Protected)*
  - Breadcrumb navigation (`হোম › ক্যাটাগরি › পণ্য`).
  - Today's price, yesterday's comparison, and percentage change.
  - Price summary cards (lowest, highest, and average price) and a market-wise table across divisions (`ঢাকা`, `চট্টগ্রাম`, `রাজশাহী`, `ময়মনসিংহ`, `খুলনা`, `সিলেট`).
- **Authentication & Profile (`/sign-in`, `/sign-up`, `/profile`)**
  - Email & password sign-up/sign-in with password visibility toggle (`PasswordInput`).
  - Social login with **Google** and **GitHub** powered by **Better Auth** and **MongoDB**.
  - Route protection via `src/proxy.ts` redirecting unauthenticated users from `/profile` and `/product/*` to `/sign-in` with a toast notification.
  - User profile page showing account details with live name update (`authClient.updateUser`) and sign-out.
- **UX Polish**
  - Global toast notifications (`react-hot-toast`), skeleton loading screens (`loading.tsx` & `<Suspense>` fallbacks), and a custom 404 page (`not-found.tsx`).
  - Next.js 16 **Cache Components** (`'use cache'`) and **Partial Prerendering** for fast route loads.

---

## Tech Stack

| Category | Technology |
| --- | --- |
| Framework | Next.js `16.4.6` (App Router, Turbopack, Cache Components) |
| UI Library | React `19.3.0`, TypeScript `^5` |
| Styling | Tailwind CSS `4.3.3`, DaisyUI `5.8.1`, `Noto Sans Bengali` |
| Authentication | Better Auth `^1.7.29` (`@better-auth/mongo-adapter`) |
| Database | MongoDB (`mongodb ^7.9.1`) |
| Notifications & UI | `react-hot-toast ^2.6.1`, `react-marquee-text ^1.0.6` |
| Linting | ESLint `^9` (`eslint-config-next`) |

---

## Project Structure

```text
src/
├── proxy.ts                              # Auth route guard for /profile and /product/:path
├── type.ts                               # TypeScript interfaces (Product, MarketPrice, PriceChange)
├── lib/
│   ├── auth.ts                           # Better Auth server config (MongoDB + Email/Google/GitHub)
│   └── auth-client.ts                    # Better Auth React client
├── app/
│   ├── layout.tsx                        # Root layout with Header, Footer, and Toaster
│   ├── page.tsx                          # Home page
│   ├── loading.tsx                       # Global skeleton loading screen
│   ├── not-found.tsx                     # Custom 404 page
│   ├── api/auth/[...all]/route.ts        # Better Auth API route handler
│   ├── categories/
│   │   ├── page.tsx                      # All categories page
│   │   └── [productType]/page.tsx        # Category products page
│   ├── product/[singleProduct]/
│   │   ├── loading.tsx                   # Product detail skeleton
│   │   └── page.tsx                      # Single product & market-wise price table
│   ├── profile/page.tsx                  # User profile & name update page
│   ├── sign-in/page.tsx                  # Sign-in page
│   └── sign-up/page.tsx                  # Sign-up page
└── components/
    ├── Header.tsx                        # Navbar, categories bar, and marquee
    ├── Footer.tsx                        # App footer
    ├── Hero.tsx                          # Home hero banner
    ├── UserInfo.tsx                      # Auth buttons / user dropdown menu
    ├── PasswordInput.tsx                 # Password field with show/hide eye toggle
    ├── ProductCard.tsx                   # Product price card
    ├── CategoryProductList.tsx           # Sortable category product grid
    ├── CatagoriesInHeader.tsx            # Category chips in header
    ├── Marquee.tsx & MarqueeWrapper.tsx  # Price ticker marquee
    ├── DateInHeader.tsx & DateinHero.tsx # Client-side Bengali date display
```

---

## Getting Started

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd b14-a7-solve
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root with the following variables:

```env
BETTER_AUTH_SECRET=your_better_auth_secret
BETTER_AUTH_URL=http://localhost:3000
DB_URL=your_mongodb_connection_string

# OAuth Providers (required for Google & GitHub sign-in)
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
```

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |

---

## Data Source

Product and category data are fetched from the Bazar Dor API:
- Categories: `https://api.api-store.workers.dev/api/bazardor/categories`
- Products: `https://api.api-store.workers.dev/api/bazardor/products`
