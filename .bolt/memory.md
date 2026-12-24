# Project memory

## Product intent & audience

- Website for **Vitthal Rukmani Palace and Garden** — a wedding and event venue in Solapur.
- Audience: families and event planners booking weddings, receptions, and functions.
- Core features built: hero with stats, story section, event spaces (Grand Palace Hall, Rukmani Garden Lawn, Vitthal Banquet Hall), video tour section, amenities, gallery with click-to-enlarge, packages (Silver/Gold/Royal), testimonials, FAQs, footer contact.
- Booking inquiry form persists leads to a Supabase database table (no auth required for visitors).

## Brand personality & voice

- Regal, warm, trustworthy — emphasizes heritage ("25+ Years of Trust") and grandeur.
- Copy oriented toward celebrations and family milestones.

## Visual design & UX direction

- Theme: royal deep blue + gold palette to evoke a palace venue.
- Full-screen night-time palace hero photo with CTA ("Book Your Date") and quick stats (2,500+ guests, 25 years, 12 acres).
- Single-page landing layout with smooth scrolling navigation and scroll animations.
- **Video Tour section** (between Event Spaces and Amenities): theater-style cards for Grand Palace Hall and Rukmani Garden Lawn walkthroughs — photo thumbnail with gold play button and clip length, in-card playback with native controls, plus a "Book a live visit" link scrolling to the booking form.
- Uses stock/placeholder media (photos and now videos); 8-photo gallery with click-to-enlarge.
- Data (spaces, video tours, amenities, packages, FAQs) centralized in a site-data module.

## Decisions, constraints & rationale

- Stack: Vite + React (JSX), Tailwind, lucide-react icons; `@/` path alias; no extra UI/icon packages.
- Video tour uses free stock clips (Mixkit) as placeholders since direct Pexels video links were unreachable from the build environment; the section is structured so real venue footage can be swapped in easily.
- Video Tour added to desktop and mobile navigation.
- Supabase stores booking inquiries so no lead is lost; form fields: name, phone, event type, date, guest count, message; thank-you confirmation on submit.
- Contact details (phone, email, Solapur address) are **realistic placeholders pending real values from the owner** — swap when provided. Do not store real contact values here until confirmed.
- No authentication in the app; only Supabase connection config lives in environment/secure config, never hardcode secrets.

## Open questions & assumptions

- Real phone number, email, and address need to be supplied by the client (current ones are placeholders).
- Real walkthrough footage of the hall and lawn should replace the stock clips when available.
- Package prices are "starting price" placeholders — actual pricing may need updating.
- Possible next steps suggested: photo lightbox keyboard navigation, venue location map embed.