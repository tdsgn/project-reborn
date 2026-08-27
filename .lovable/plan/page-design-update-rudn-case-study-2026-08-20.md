# Page Design Update: RUDN Case Study

I will refactor the RUDN case study page to align with the "STS-Cirk" reference, featuring a fixed floating close button, cleaner content hierarchy, and improved typography and layout.

## Design Changes
- **Header & Navigation**: Hide the global site header on the case page.
- **Fixed Close Button**: Implement a sticky top-right close button that stays visible while scrolling.
- **Intro Section**: Redesign the hero to include a structured intro: Title, Client, Services, and a table of contents/summary.
- **Layout & Typography**:
  - Increase typography scale and letter-spacing for a high-end feel.
  - Fix image sizing: Desktop screenshots will span more width; mobile/detail screens will be properly contained.
  - Staggered grid layouts for technical sections.
- **Content Distribution**: More whitespace and "breathing room" between sections.

## Technical Details
- **CSS Transitions**: Maintain existing GSAP reveals and smooth transitions.
- **Components**: Update `src/routes/cases.rudn.tsx` with new structural blocks.
- **Styling**: Use semantic Tailwind classes to avoid hardcoded colors.
