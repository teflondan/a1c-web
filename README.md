# A1C Capital Management Website

## Pages
- `/` - Homepage
- `/global-equities` - Global Public Equities
- `/private-equity` - Private Equity
- `/alternative-assets` - Alternative Assets
- `/property-development` - Property Development
- `/team` - Team
- `/contact` - Contact

## Deployment to Vercel

### Option 1: Deploy via GitHub (Recommended)

1. Create a new repository on GitHub
2. Upload these files to the repository
3. Go to [vercel.com](https://vercel.com)
4. Click "New Project"
5. Import your GitHub repository
6. Vercel will auto-detect Next.js and deploy

### Option 2: Deploy via Vercel CLI

```bash
npm install -g vercel
vercel
```

## Connect Your Domain

After deployment:
1. Go to your Vercel project settings
2. Click "Domains"
3. Add `a1c.capital`
4. Update DNS in SiteGround to point to Vercel

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)
