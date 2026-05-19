# Page Topology — ollivere.co adaptation for Alex's AI Business

## Visual Order (top → bottom)

| # | Section name        | Class              | Bg colour       | Height   | Interaction model  |
|---|---------------------|--------------------|-----------------|----------|--------------------|
| 1 | Navbar              | .navbar             | transparent     | 80px     | static (sticky)    |
| 2 | Hero                | .hero-section       | --creamy-white  | 300vh    | scroll-driven      |
| 3 | About / Dark intro  | .intro-clients-section | --rich-black | tall    | scroll (fade-in)   |
| 4 | Client logos        | inside intro-clients | --rich-black→grey | 2875px | scroll + parallax |
| 5 | Skills text         | .skills-section     | --creamy-white  | 4888px   | scroll-driven train|
| 6 | Things I Do (services) | .things-i-do-section | --creamy-white | 1194px | static grid      |
| 7 | How I Work process  | .how-i-work-section | --creamy-white  | 5687px   | scroll + gallery   |
| 8 | Social proof / tweets | .social-proof-section | --creamy-white | 1841px | static           |
| 9 | Work portfolio      | .work-section       | --creamy-white  | 3518px   | static grid        |
| 10 | CTA                | .actions-section    | --rich-black    | ~600px   | static             |
| 11 | Footer             | .footer             | --rich-black    | 300px    | static             |

## Key layout facts

- **Max content width:** ~1150px centred
- **Body background:** transitions via JS class toggle on `.body` element — `.dark-bg` adds `--rich-black`
- **Navbar:** fixed top, transparent initially, no bg change on scroll
- **Hero section height:** 300vh — first ~100vh is static headline, remaining 200vh drives scroll animations
- **T-Rex:** Lottie animation (`/lottie/t-rex-05.json`), scroll-driven via Webflow IX2 — replicated with IntersectionObserver + scroll listener
- **Train:** horizontal translate driven by page scroll; uses SVG wagon images from `/public/images/`
- **Bicep icons:** Lottie animation (`/lottie/bicep-icon.json`), plays on hover

## Alex adaptation decisions

| Original              | Alex version                                     |
|-----------------------|--------------------------------------------------|
| "Great Design."       | "Killing Headcount."                             |
| "No Nonsense."        | "No Fluff."                                      |
| Martin (designer)     | Alex (AI systems builder)                        |
| Design services       | AI OS, Content Marketing Automation, Integrations|
| Client logos          | Keep visual layout, use placeholder logos for now|
| Train wagons          | Replace labels: AI OS, Automations, Integrations etc.|
| Portfolio images      | Use abstract/tech imagery or remove for now      |
| Social proof quotes   | Write Alex-appropriate testimonials              |
