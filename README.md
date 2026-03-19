# MarkeTeam – Next.js Website

Modern rebuild of [marke.team](https://marke.team) using Next.js 14 App Router, Tailwind CSS, and Google Fonts.

## Tech Stack

- **Next.js 14** – App Router
- **Tailwind CSS** – Utility-first styling
- **Google Fonts** – Syne (headings) + DM Sans (body)
- No external UI libraries, no heavy dependencies

## Project Structure

```
marketeam/
├── app/
│   ├── layout.js             # Root layout, fonts, metadata
│   ├── globals.css           # Tailwind + custom animations
│   ├── page.js               # Homepage
│   ├── google-ads-pro/
│   │   └── page.js           # Google Ads Pro service page
│   ├── facebook-ads-pro/
│   │   └── page.js           # Facebook Ads Pro service page
│   └── contato/
│       └── page.js           # Contact page
├── components/
│   ├── Navbar.js             # Sticky nav with mobile menu
│   ├── Hero.js               # Full-screen hero section
│   ├── Services.js           # 4-card services grid
│   ├── Stats.js              # Stats + "Seja encontrado" section
│   ├── Consultoria.js        # CTA + contact form section
│   └── Footer.js             # Footer with links, contact, social
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev
# → http://localhost:3000

# Build for production
npm run build
npm start
```

## Deployment

Deploy instantly to **Vercel** (recommended):

```bash
npm install -g vercel
vercel
```

Or use **Netlify**, **Railway**, or any Node.js hosting that supports Next.js.

## Customization

- **Colors** – Edit `tailwind.config.js` → `theme.extend.colors`
- **Fonts** – Edit `app/layout.js` imports
- **WhatsApp number** – Search for `551340422264` and replace with your number
- **Content** – All page content is in plain JSX — easy to edit

## Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage (Hero, Services, Stats, Consultoria) |
| `/google-ads-pro` | Google Ads Pro service detail |
| `/facebook-ads-pro` | Facebook Ads Pro service detail |
| `/contato` | Contact page with form |
