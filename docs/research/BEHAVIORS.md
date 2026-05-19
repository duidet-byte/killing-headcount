# Behaviors — ollivere.co

## 1. Hero T-Rex scroll animation

- **Trigger:** user scrolls within the hero section (first 300vh)
- **Mechanism:** Webflow IX2 (scroll position % → Lottie frame)
- **Lottie file:** `/lottie/t-rex-05.json` (460KB, 88 SVG paths)
- **Effect:** T-Rex enters from right, grows, appears to "eat" the second line of the headline. Blood splatter appears. Background fades from cream → grey → dark.
- **Implementation:** Use `lottie-react` + scroll event listener. Map `scrollY / sectionHeight` to Lottie frame. Drive background colour via CSS custom property updated in JS.

## 2. Background colour transition (scroll-driven)

- **Trigger:** scroll position within hero section
- **State A (top):** background-color = `#f7f7ef` (creamy white), text = `#252222`
- **State B (mid):** background-color = `#c0c0ba` (warm grey), text = `#252222`
- **State C (bottom):** background-color = `#252222` (rich black), text = `#f7f7ef`
- **Transition:** linear interpolation as scroll progresses
- **Implementation:** `useEffect` scroll listener, interpolate RGB values

## 3. Horizontal train (scroll-driven)

- **Trigger:** scroll within `.skills-section` (~4888px tall)
- **Effect:** A train image (wagons + cab) translates horizontally from right to left as user scrolls
- **Mechanism:** CSS `translateX` from +100vw to -200vw driven by scroll progress
- **Train wagons:** SVG images from `/public/images/` (`creative-direction.svg`, `branding.svg`, etc.)
- **Implementation:** sticky container + scroll listener → translateX update

## 4. Lottie bicep icons (hover)

- **Trigger:** hover on each service card
- **Effect:** Lottie bicep animation plays (forward on mouseenter, reverse on mouseleave)
- **File:** `/lottie/bicep-icon.json`

## 5. Navbar

- **Behavior:** fixed/sticky top, transparent background
- **Logo:** Lottie animation (`ollivere-dark-logo-animation.json`) — rippling text effect
- **Menu button:** toggles fullscreen overlay menu

## 6. Scroll-triggered fade-ins

- **Trigger:** IntersectionObserver as sections enter viewport
- **Effect:** opacity 0 → 1, translateY 20px → 0
- **Transition:** 0.6s ease

## 7. Client logos

- **Layout:** scattered absolute positioning on dark background
- **Interaction:** static (no hover effects observed)

## 8. Portfolio images gallery (How I Work)

- **Layout:** horizontal scrolling strip of images
- **Trigger:** scroll within how-i-work-section
- **Effect:** images translate horizontally as user scrolls down
