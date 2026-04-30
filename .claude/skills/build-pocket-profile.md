---
name: build-pocket-profile
description: >
  End-to-end skill for building and deploying a JourneyWell Pocket Profile landing page for a new prospect.
  USE WHEN: new lead, new prospect, build landing page, pocket profile, create site for [name], new pocket profile, deploy landing page.
---

# Build Pocket Profile — Full Skill

Build a personalized, branded one-page landing site for a sales prospect, deploy it live, and wire up the booking calendar. The goal: wow them, make them feel seen, get them to book a call.

**Speed target:** Research to live URL in under 30 minutes.

---

## STEP 0 — User Provides 4 Things Only

The user provides ONLY these. Do not ask for anything else:

1. **Lead's full name** — (e.g. "Dr. Angie Huff", "Marcus Johnson")
2. **Website URL** — Their main business website
3. **Instagram handle or URL** — (e.g. "@angiehuffpharmd" or full URL)
4. **Photos** — Hero portrait (full-body + square headshot), 4 carousel images, 1 newsletter headshot. User provides file paths or URLs.

**Everything else is researched automatically.**

---

## STEP 1 — Automated Research Pipeline

Once the user provides the 4 inputs, run ALL of the following research in parallel. Do NOT ask the user for any of this data.

### 1A. Website Deep Scrape (WebFetch)

Fetch the prospect's website homepage AND /about page (or equivalent). Extract:

- **Business name** — company/brand name
- **Industry / niche** — what sector they're in
- **What they do** — main offer/service, who they serve, what result they promise (use their exact language)
- **Target audience** — who their ideal clients are
- **Professional title / credentials** — degrees, certifications, designations
- **Tagline / positioning line** — how they describe themselves in one line
- **Location** — city, state, full address if on site
- **Phone number** — business phone
- **Email** — contact email
- **Brand colors** — extract primary and secondary hex colors from the site (inspect CSS, look at buttons, headers, accents)
- **Brand tone** — professional / warm / casual / inspirational / authoritative
- **Testimonials / quotes** — pull 3+ real quotes with attribution
- **Key stats** — years in business, clients served, ratings, credentials, team size — any numbers that show credibility
- **Services / topics** — what they offer or talk about (for topic tags)
- **CTA language** — what their current buttons say, what action they push visitors toward
- **Key phrases & brand language** — pull 3-5 exact phrases they use to describe themselves
- **Awards, press, certifications** — anything that builds credibility

### 1B. Instagram Scrape (Apify API)

Use the Apify token from `.env` to scrape the Instagram profile:

```bash
APIFY_TOKEN=$(grep APIFY_TOKEN .env | cut -d= -f2 | tr -d '"')
```

Call the Apify Instagram scraper API to pull:
- **Bio text** — their Instagram bio
- **Follower count** — social proof number
- **Post count** — activity level
- **Recent post captions** — content themes, language, hashtags
- **Content topics** — what they post about (education, promos, lifestyle, client results, etc.)
- **Posting frequency** — how active they are
- **Top hashtags** — recurring tags they use

If the Apify call fails or is unavailable, fall back to WebFetch on the Instagram URL to get whatever public data is visible.

### 1C. Web Search — Find All Other Socials & Info (WebSearch)

Run targeted searches to find:

- **LinkedIn profile URL** — search: "[name] [business] LinkedIn"
- **Facebook page URL** — search: "[name] OR [business] Facebook"
- **TikTok profile** — search: "[name] OR [business] TikTok"
- **YouTube channel** — search: "[name] OR [business] YouTube"
- **Podcast** — search: "[name] [business] podcast" — find Spotify/Apple/website links, episode titles
- **Press mentions / features** — search: "[name] [business] featured in OR interview OR press OR award"
- **Google reviews / ratings** — search: "[business] [location] reviews"
- **Any missing info** — if website didn't have phone, email, address, or location, search for it

### 1D. LinkedIn Scrape (WebFetch — if found)

If LinkedIn URL is found in 1C, fetch it to extract:
- Full professional bio
- Work history highlights
- Credentials and certifications
- Any additional credibility signals

### 1E. Podcast / Content Series (WebFetch — if found)

If a podcast or YouTube channel is found:
- Fetch the podcast/channel page
- Pull 4+ episode/video titles with links
- Note the main themes and topics covered

---

## STEP 2 — Compile Research Into Site Data

After all research completes, compile everything into the data needed for the site. Map each research finding to its corresponding field in `profile-data.ts` and component files.

**If any data point could not be found**, use your best judgment based on what was gathered. For example:
- No phone found → leave it out of the site, don't fabricate
- No testimonials found → use strong quotes from their own content/bio as stand-in
- No podcast → remove the TopEpisodes and EpisodeSearch sections from `LandingPage.tsx`
- No stats found → derive from what's available (e.g. Instagram followers, years since founded)

**Before building, present a summary to the user** with all the research findings and say:
> "Here's what I found. Confirm this looks right, or tell me what to change, then I'll build the site."

Wait for user confirmation before proceeding to Step 3.

---

## STEP 3 — Clone Template & Update Data

### 3A. Clone the repo

```bash
# Clone the template project
git clone https://github.com/agency-droid/angie-huff-pocket-profile.git [prospect-name]-pocket-profile
cd [prospect-name]-pocket-profile

# Remove old git history and start fresh
rm -rf .git
git init
```

### 3B. Update `src/lib/profile-data.ts`

This is the single source of truth for all prospect data. Replace every field:

```typescript
import { Calendar, Briefcase, MessageCircle, Globe, Mail, Linkedin, Phone, Instagram, Facebook } from "lucide-react";

export const ownerName = "[FULL NAME]";
export const businessName = "[BUSINESS NAME]";
export const profession = "[TITLE / CREDENTIALS]";
export const licenseId = "[TAGLINE]";
export const location = "[CITY, STATE]";
export const bioText = "[2-3 SENTENCE BIO — use their own language]";
export const phoneNumber = "[+1XXXXXXXXXX]";
export const phoneDisplay = "[(XXX) XXX-XXXX]";
export const email = "[EMAIL]";

export const stats = [
  { val: "[STAT 1 NUMBER]", label: "[STAT 1 LABEL]" },
  { val: "[STAT 2 NUMBER]", label: "[STAT 2 LABEL]" },
  { val: "[STAT 3 NUMBER]", label: "[STAT 3 LABEL]" },
];

export const linkCards = [
  { icon: Calendar, title: "[MAIN CTA]", subtitle: "[CTA SUBTITLE]", href: "[BOOKING URL]" },
  { icon: Briefcase, title: "[SERVICE NAME]", subtitle: "[SERVICE DESCRIPTION]", href: "[WEBSITE]" },
  { icon: MessageCircle, title: "[ABOUT SECTION TITLE]", subtitle: "[TOPICS THEY COVER]", href: "[WEBSITE]" },
  { icon: Globe, title: "Visit [BUSINESS NAME]", subtitle: "[DOMAIN]", href: "[WEBSITE]" },
];

export const socials = [
  { icon: Mail, href: "mailto:[EMAIL]", label: "Email" },
  { icon: Linkedin, href: "[LINKEDIN URL]", label: "LinkedIn" },
  { icon: Phone, href: "tel:[PHONE]", label: "Phone" },
  { icon: Instagram, href: "[INSTAGRAM URL]", label: "Instagram" },
  { icon: Facebook, href: "[FACEBOOK URL]", label: "Facebook" },
];

export const socialVideos = [
  { title: "[CONTENT TITLE 1]", platform: "[PLATFORM]", video: "", href: "[LINK]" },
  { title: "[CONTENT TITLE 2]", platform: "[PLATFORM]", video: "", href: "[LINK]" },
  { title: "[CONTENT TITLE 3]", platform: "[PLATFORM]", video: "", href: "[LINK]" },
];

export const vCardData = `BEGIN:VCARD
VERSION:3.0
FN:[FULL NAME]
N:[LAST];[FIRST];;;
TITLE:[TITLE]
ORG:[BUSINESS NAME]
TEL;TYPE=WORK:[PHONE]
EMAIL:[EMAIL]
ADR;TYPE=WORK:;;[ADDRESS];[CITY];[STATE];[ZIP];US
URL:[WEBSITE]
END:VCARD`;

export const ease: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94];
```

### 3C. Replace images in `src/assets/`

Replace these files with the new prospect's images:

| File | What it is |
|------|-----------|
| `hero-portrait-full.jpg` | Full-body or portrait photo (hero section) |
| `hero-portrait.png` | Square headshot (intro card) |
| `carousel-1.jpg` | Professional photo |
| `carousel-2.jpg` | Lifestyle / action shot |
| `carousel-3.jpg` | Team / clinic / workspace |
| `carousel-4.jpg` | Personal / candid |
| `newsletter-angie.png` | Rename to `newsletter-[name].png` — friendly headshot |

Update any image import paths in components if filenames change.

### 3D. Update component hardcoded text

These components have prospect-specific text hardcoded that MUST be updated:

| Component | What to change |
|-----------|---------------|
| `HeroSection.tsx` | Announcement bar text, nav links, rotating quotes array, quote sources |
| `IntroSection.tsx` | Headline, body copy, CTA button text, subtitle overlay |
| `BioSection.tsx` | Opening line ("Hey, it's your friend..."), full bio paragraph, CTA text |
| `TopEpisodes.tsx` | Episodes array (title, image, link for each) — or remove section if no podcast |
| `EpisodeSearch.tsx` | Topics array (labels + links) — or repurpose as "Services" |
| `BookSection.tsx` | Title, subtitle, badges, author name/credential, CTA button |
| `PhotoCarousel.tsx` | Image imports, background gradient colors |
| `NewsletterSection.tsx` | Headline, subheadline, image import, form submit URL, checkbox label |
| `JourneyWellPitch.tsx` | Personalized message with prospect's name, pitch paragraphs |
| `BookingSection.tsx` | Headline, description, GHL calendar embed URL |
| `Footer.tsx` | All column links, contact info, social icons, copyright name |
| `ContentShowcaseBar.tsx` | Social video data (reads from profile-data.ts) |

### 3E. Update brand colors

Search for the current accent color (`#74c7a0` for Angie's site) and replace with the new prospect's primary brand color across all components. Key places:

- Gradient backgrounds in `PhotoCarousel.tsx`, `NewsletterSection.tsx`
- Button colors in `HeroSection.tsx`, `BookSection.tsx`
- Accent elements in `IntroSection.tsx`
- Tailwind classes with custom colors

---

## STEP 4 — Build & Test Locally

```bash
npm install
npm run dev
```

Open in browser, verify every section looks correct with the new prospect's data and images.

---

## STEP 5 — Push to GitHub & Deploy

```bash
# Create new GitHub repo
GITHUB_TOKEN=$(grep GITHUB_TOKEN .env | head -1 | cut -d= -f2 | tr -d '"')

# Initialize and push
git add -A
git commit -m "Initial commit: [Prospect Name] pocket profile site"
git remote add origin https://agency-droid:${GITHUB_TOKEN}@github.com/agency-droid/[prospect-name]-pocket-profile.git
git push -u origin main

# Deploy to Vercel
VERCEL_TOKEN=$(grep VERCEL_TOKEN .env | cut -d= -f2 | tr -d '"')
vercel --token "$VERCEL_TOKEN" --prod --yes --scope tims-projects-98c8acbc

# Add custom domain
curl -X POST "https://api.vercel.com/v9/projects/[prospect-name]-pocket-profile/domains" \
  -H "Authorization: Bearer $VERCEL_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"[prospect-name].tryjourneywell.com"}'

# Add verification TXT record to Porkbun (use the value from Vercel response)
PORKBUN_API_KEY=$(grep PORKBUN_API_KEY .env | cut -d= -f2 | tr -d '"')
PORKBUN_SECRET=$(grep PORKBUN_SECRET .env | cut -d= -f2 | tr -d '"')
curl -X POST "https://api.porkbun.com/api/json/v3/dns/create/tryjourneywell.com" \
  -H "Content-Type: application/json" \
  -d "{\"apikey\":\"$PORKBUN_API_KEY\",\"secretapikey\":\"$PORKBUN_SECRET\",\"type\":\"TXT\",\"name\":\"_vercel\",\"content\":\"[VERIFICATION VALUE FROM VERCEL]\",\"ttl\":\"600\"}"

# Verify domain
curl -X POST "https://api.vercel.com/v9/projects/[prospect-name]-pocket-profile/domains/[prospect-name].tryjourneywell.com/verify" \
  -H "Authorization: Bearer $VERCEL_TOKEN"
```

---

## STEP 6 — Wire Up GHL Booking

Update the GHL calendar embed in `BookingSection.tsx` with the prospect's specific calendar URL. If a new calendar needs to be created in GoHighLevel:

1. Use `GHL_API_KEY` from `.env`
2. Create calendar under `GHL_LOCATION_ID`
3. Get the embed widget URL
4. Update `BookingSection.tsx` iframe src

---

## STEP 7 — Final Checklist

Before handing off to Tim:

- [ ] All prospect data is correct (name, business, links, phone, email)
- [ ] All images are replaced (hero, carousel, newsletter)
- [ ] Brand colors updated throughout
- [ ] All component text updated (no "Angie" references remaining)
- [ ] CTA buttons link to correct booking URL
- [ ] Site builds without errors (`npm run build`)
- [ ] Deployed to Vercel and live
- [ ] Custom domain `[name].tryjourneywell.com` is verified and resolving
- [ ] GitHub repo pushed and accessible to Tim
- [ ] `.env` is NOT committed (check `.gitignore`)

---

## Credentials

All credentials are in `.env` (loaded via Doppler). Never hardcode or commit them.

Key tokens needed:
- `GITHUB_TOKEN` — push to GitHub
- `VERCEL_TOKEN` — deploy to Vercel
- `PORKBUN_API_KEY` + `PORKBUN_SECRET` — DNS management
- `GHL_API_KEY` — GoHighLevel calendar
- `APIFY_TOKEN` — social scraping (research phase)

---

## JOURNEYWELL OFFER — THE CONTENT AUTHORITY SYSTEM™

This is the core offer that every Pocket Profile landing page must communicate. The landing page has a dual purpose:

1. **Showcase the prospect** — make them feel seen with their own data, images, brand, and content
2. **Pitch JourneyWell's offer** — show them what their brand COULD look like with JourneyWell's system, and drive them to book a call

### The Offer Summary

JourneyWell's **Content Authority System™** helps established professional service firms ($1M-10M revenue) transform from "invisible expert" to "industry authority" — without the partners having to become content creators themselves.

### Target Audience for the Offer

- Established firms with proven expertise but limited digital presence
- Sell high-ticket services ($5K-50K+) where trust and authority matter
- Have subject matter experts who can provide insights but need help packaging them
- Currently rely on referrals/outbound but want inbound marketing
- Have budget for marketing but lack the team or expertise to execute consistently

### Pain Points to Address (Pick the 2-3 most relevant to the prospect)

1. Digital presence stuck in 2010 — credibility gap when prospects research them online
2. Less experienced competitors getting more visibility and market positioning
3. Past marketing investments that didn't move the needle — "content doesn't work for our industry"
4. Expertise locked in founders' heads — can't scale beyond direct hours
5. Overwhelmed by platforms and content types — analysis paralysis

### Desired Outcomes to Highlight (Pick the 2-3 most relevant)

1. Transform from best-kept secret to most visible authority
2. Expertise working 24/7 — prospects come pre-educated and 80% sold
3. Content library becomes a valuable business asset
4. Sales cycle compresses 30-50%
5. Shift from chasing business to selectively choosing ideal clients
6. Team has clear talking points — eliminates founder bottleneck
7. Command premium pricing as the category leader

### The Unique Mechanism — 7-Step System

1. **Expertise Extraction Process™** — 60 min/month interviews pull insights from experts, no writing required
2. **Authority Amplifier Framework™** — 1 core piece → 15+ platform-optimized assets
3. **Omnipresence Distribution Protocol™** — strategic sequencing creates perception of industry dominance
4. **Conversion Content Matrix™** — content follows engagement-to-conversion pathway, generates qualified leads
5. **Insight-to-Asset Pipeline™** — systematically captures IP into a growing content library

### Steps to Outcome

| Step | Timeline | What Happens |
|------|----------|-------------|
| Authority Audit & Quick Win | Days 1-7 | Brand audit, competitor analysis, first optimized piece published |
| Authority Blueprint | Days 8-14 | Content pillars, 90-day roadmap, brand voice guidelines |
| Content Ecosystem Setup | Days 15-21 | Platform optimization, templates, distribution workflow |
| First Content Sprint | Days 22-30 | First recording session, initial content batch, analytics visible |
| Amplification & Optimization | Days 31-60 | Data-driven refinement, scale top performers |
| Authority Acceleration | Days 61-90 | Expand platforms, lead capture optimization, case studies |
| Rinse & Repeat | Ongoing | Continuous calendar, recording, optimization, strategy calls |

### Results Timeline

- **Day 7:** First optimized content live, 2-3x engagement over previous content
- **Day 30:** 40-60% engagement increase, content calendar for 60 days finalized
- **Day 60:** First leads attributable to content, 15-30% audience growth
- **Day 90:** 20-40% increase in inbound inquiries, measurable improvement in prospect quality

### Pricing Tiers

| Tier | Price | Best For |
|------|-------|----------|
| **Content Foundation** | $3,750/mo (3-mo min) | Steady visibility — 1 studio shoot, 1 YouTube episode, 2 platforms, 15 short-form clips |
| **Authority Builder** | $5,500/mo (3-mo min) | Full authority system — all platforms, 2 recording days, podcast, 12 posts + 8 graphics, monthly strategy |
| **Industry Domination** | $7,500/mo (4-mo min) | Market leadership — 4 podcasts, 4-14 YouTube uploads, 30+ short-form pieces, quarterly strategy summit, media pitching |

### How to Use This in the Landing Page

The **JourneyWellPitch** component is where the offer lives. For each prospect, personalize it:

1. **Opening line** — "A Message for [First Name]"
2. **Headline** — "[First Name], this is what your brand looks like at its full potential."
3. **Pitch paragraph 1** — Reference their specific industry/niche. Use language from the Content Authority System that maps to their pain points. Example: "At JourneyWell, we help [industry] professionals like you turn their expertise into a full content engine — without you having to become a content creator yourself."
4. **Pitch paragraph 2** — Reference their specific strengths found in research. Example: "You have [X years] of experience, [credential], and a story that deserves to be heard. We have the team and the system to make sure the right audience finds you — and stays."
5. **Pain point callout** — Pick the 1-2 pain points most relevant to this prospect based on research (e.g., if their website is outdated, mention the credibility gap; if competitors are more visible, mention that)
6. **Outcome promise** — Pick the 1-2 outcomes most relevant (e.g., "prospects coming pre-sold", "commanding premium pricing")
7. **CTA** — "Book a Call with JourneyWell →" linking to the GHL calendar

**DO NOT include pricing on the landing page.** The goal is to get them on a call, not to sell a package directly.

**DO NOT make the pitch generic.** Every JourneyWellPitch section must reference the prospect by name and include at least 2 specific details from the research (their niche, credentials, current gaps, etc.).

### Headline for Reference

> "From Invisible Expert to Industry Authority: Our proven Content Authority System™ helps established professional firms command premium fees and attract ideal clients—without partners becoming content creators themselves."

Use this as inspiration for copy, but always personalize it to the specific prospect.

---

## Agent Rules

1. **Only ask for 4 things** — name, website, Instagram, photos. Research everything else automatically.
2. **Run all research in parallel** — WebFetch the site, Apify the Instagram, WebSearch for socials — all at once for speed.
3. **Use the prospect's own language** — pull exact phrases from their website/socials for copy. Never make up marketing language.
4. **Present research summary before building** — show the user what you found and get confirmation before writing any code.
5. **Clone from the template repo** — don't build from scratch. Use `angie-huff-pocket-profile` as the base template.
6. **Remove sections that don't apply** — if no podcast, remove TopEpisodes + EpisodeSearch from LandingPage.tsx. Don't leave placeholder content.
7. **Practice domain only** — deploy to `*.tryjourneywell.com`, never `journeywell.com`
8. **Grep for old prospect name** — before deploying, search all files for "Angie", "angie", "Huff", "SYNC Life" to make sure nothing was missed.
9. **Don't fabricate data** — if you can't find a phone number, email, or stat, leave it out. Never invent information.
10. **Push to GitHub** — Tim needs access to review and iterate.
11. **Report the live URL** — always end by giving the user the live link.
