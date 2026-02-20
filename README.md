# IDazzle

> Your personal beauty companion that actually gets you.

Ever stood in front of a mirror wondering why that foundation makes you look orange? Or why that "universally flattering" lipstick shade makes you look like you haven't slept in a week? Yeah, we've been there too.

IDazzle was born from those exact frustrations. It's not just another beauty app—it's like having a makeup artist friend who actually knows their stuff, right in your pocket.

## The Story Behind IDazzle

Let's be honest: the beauty industry can be overwhelming. Walk into any Sephora and you're bombarded with hundreds of products, each claiming to be "perfect for everyone." But here's the thing—everyone's skin is different. What works for your best friend might be a disaster for you.

We built IDazzle because we believe everyone deserves to know what actually works for *their* unique features. Not what some marketing department says. Not what's trending on TikTok. What works for *you*.

## What IDazzle Does

### 🔍 Actually Useful Face Analysis

Upload a selfie, and IDazzle breaks down what's really going on with your face:

- **Your face shape** (finally know if you're oval, round, heart-shaped, or something else)
- **Skin type** (oily? dry? that tricky combination?)
- **Undertone** (warm, cool, or neutral—this is the secret sauce for picking colors that don't make you look sick)
- **Skin health** (hydration levels, texture, those pesky pores)

No vague "you're beautiful!" messages. Just real, actionable info.

### 💄 Product Recommendations That Make Sense

Remember that foundation that looked perfect in the bottle but turned you orange? IDazzle prevents that tragedy. We match products to your actual skin analysis:

- Foundation shades that blend seamlessly
- Lipstick colors that complement your undertone
- Skincare products for your specific concerns
- Price comparisons so you're not overpaying

### 🌿 Skincare Routines You'll Actually Follow

We don't believe in 12-step routines that require a chemistry degree to understand. IDazzle gives you:

- Simple morning and evening routines
- DIY face mask recipes with stuff you probably have in your kitchen
- Realistic timelines (no "overnight transformation" lies)
- Tips that don't require buying 20 expensive products

### 👗 Fashion That Fits *You*

This is where it gets fun. IDazzle doesn't just show you pretty clothes—it shows you clothes that work for *your* coloring:

- Color palettes based on your undertone
- Virtual try-on to see how things look before you buy
- Style suggestions for occasions (date night, job interview, lazy Sunday)
- Links to actually buy the stuff (because who has time to hunt it down?)

## How It Works

1. **Snap a photo** - Just a quick selfie, nothing fancy
2. **Get your analysis** - Takes about 10 seconds
3. **Browse your matches** - Products, colors, styles picked for you
4. **Try things on virtually** - See how that lipstick or outfit looks before committing
5. **Shop smart** - Compare prices, find stores, actually get what works

## Built With

- **Angular 21** - Because we like our apps fast and modern
- **YouCam API** - Powers the face analysis magic
- **Google Gemini API** - Keeps our fashion and product data fresh
- **A lot of coffee** - Seriously, this project consumed an unhealthy amount

## Getting Started

### What You'll Need

- Node.js 20 or newer
- npm 10 or newer
- API keys from:
  - [YouCam Makeup API](https://yce.makeupar.com/) (for face analysis)
  - [Google AI Studio](https://aistudio.google.com/) (for live fashion data)

### Quick Start

```bash
# Grab the code
git clone https://github.com/yourusername/idazzle.git
cd idazzle

# Install dependencies
npm install

# Set up your API keys in a .env file
echo "YOUCAM_API_KEY=your-key-here" > .env
echo "GEMINI_API_KEY=your-key-here" >> .env

# Fire it up
npm run start:dev
```

Then open <http://localhost:4200> and start exploring.

### Running Without API Keys

No API keys? No problem. IDazzle runs in demo mode with sample data so you can still see how everything works.

## Project Structure

```
src/app/
├── components/          # Reusable UI pieces
│   ├── header/         # Navigation
│   ├── footer/         # Site footer
│   └── try-on-modal/   # Virtual try-on popup
│
├── pages/              # Main screens
│   ├── home/          # Landing page
│   ├── analyze/       # Photo capture
│   ├── results/       # Your analysis
│   ├── skincare/      # Routines & remedies
│   ├── fashion/       # Style recommendations
│   ├── products/      # Product catalog
│   └── artists/       # Makeup artist finder
│
├── services/           # API integrations
│   ├── youcam.service.ts      # Face analysis
│   ├── gemini-api.service.ts  # Live data
│   └── image-placeholder.service.ts  # Fashion images
│
└── models/             # Data structures
```

## Pages You'll Love

| Page | What It Does |
|------|--------------|
| **Home** | Get a feel for what IDazzle offers |
| **Analyze** | Upload your selfie and get analyzed |
| **Results** | See your face analysis with product matches |
| **Skincare** | Daily routines, DIY recipes, lifestyle tips |
| **Fashion** | Color palettes, virtual try-on, shopping |
| **Products** | Browse products matched to your profile |
| **Artists** | Find makeup artists near you |

## The Tech Behind the Magic

### Server-Side Rendering (SSR)

IDazzle uses SSR for faster initial loads and better SEO. In development, we run two servers (API + Angular). In production, everything runs on a single server.

```bash
# Development (two servers)
npm run start:dev

# Production (single server)
npm run build:ssr
npm run serve:ssr
```

### API Integration

**YouCam API** handles the heavy lifting for face analysis:

- Face shape detection
- Skin type classification
- Feature mapping
- Beauty scoring

**Google Gemini API** keeps things fresh:

- Live fashion searches
- Real-time product data
- Price comparisons
- Trend tracking

## What's Next

We're not done yet. Here's what we're cooking:

- **User accounts** - Save your analysis history
- **Social features** - Share looks with friends
- **AR try-on** - Real-time makeup application
- **More APIs** - Expanding our product database
- **Mobile app** - Because sometimes you need beauty advice on the go

## Want to Contribute?

We'd love your help! Whether it's fixing bugs, adding features, or just improving documentation:

1. Fork it
2. Create your branch (`git checkout -b feature/something-awesome`)
3. Commit your changes (`git commit -m 'Add something awesome'`)
4. Push to your branch (`git push origin feature/something-awesome`)
5. Open a Pull Request

## The Team

Built by beauty enthusiasts who got tired of wasting money on products that didn't work.

## License

MIT License - use it, modify it, build something cool with it.

## Thanks To

- **YouCam** - For the impressive face analysis tech
- **Google** - For Gemini API and making our fashion data live
- **Pexels** - For the beautiful placeholder images
- **Angular Team** - For building a framework that's actually enjoyable to use
- **Coffee shops everywhere** - For the fuel

---

*Made with  [Kilo Code](https://kilo.ai/) and way too much caffeine for beauty lovers everywhere.*
