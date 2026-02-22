# YAM Packaging Website

A high-conversion B2B website for a Pakistan-based printing & packaging company targeting US businesses.

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **React 18**

## Getting Started

### Installation

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

Build for production:

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

## Project Structure

```
├── app/
│   ├── about/          # About/Factory page
│   ├── products/       # Products/Solutions page
│   ├── quote/          # Get a Quote page
│   ├── globals.css     # Global styles
│   ├── layout.tsx      # Root layout with SEO
│   └── page.tsx         # Homepage
├── components/
│   ├── Navigation.tsx  # Main navigation
│   └── Footer.tsx      # Footer component
└── public/             # Static assets
```

## Pages

1. **Homepage** (`/`) - Hero, trust section, product categories, MOQ/lead time, process, CTA
2. **Products** (`/products`) - Detailed product information and use cases
3. **About** (`/about`) - Factory information, manufacturing capacity, quality control
4. **Quote** (`/quote`) - Lead capture form with contact information

## Features

- ✅ Mobile-first responsive design
- ✅ SEO optimized with proper meta tags
- ✅ Clean, professional, authoritative design
- ✅ Fast loading with Next.js optimization
- ✅ Lead capture form
- ✅ Contact information (Email & WhatsApp)

## Customization

### Update Contact Information

Edit the contact details in:
- `components/Footer.tsx`
- `app/quote/page.tsx`

### Update Brand Colors

Modify the primary color in `tailwind.config.js`:

```js
colors: {
  primary: {
    // Your color palette
  }
}
```

### Add Form Backend

The quote form currently logs to console. To connect to a backend:

1. Create an API route in `app/api/quote/route.ts`
2. Update the form submission handler in `app/quote/page.tsx`

## SEO Keywords

The site is optimized for:
- custom packaging manufacturer USA
- printed boxes supplier
- custom pizza box manufacturer
- medical packaging boxes
- corrugated boxes
- food packaging boxes
- industrial packaging
- custom printed boxes

## Next Steps

1. Add real product images
2. Connect quote form to backend/email service
3. Add WhatsApp number
4. Update brand placeholders with actual client logos
5. Add Google Analytics
6. Set up form submission handling (e.g., Formspree, SendGrid, or custom API)

