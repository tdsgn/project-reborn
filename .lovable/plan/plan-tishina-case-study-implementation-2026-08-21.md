# Plan: Tishina Case Study Implementation

Update the Tishina case study route to match the project's high-end case study structure (similar to RUDN and S7), incorporating content and assets from the studio's portfolio.

## Steps

1. **Populate Case Study Data**
   - Update `src/routes/cases.tishina.tsx` with content extracted from `https://tdsgn.ru/portfolio/tishina/`.
   - Use the high-end layout structure: sticky column for headings, large typography, staggered grids, and ScrollReveal animations.

2. **Integrate Assets**
   - Import the newly registered assets from `src/assets/cases/tishina/`.
   - Set up the main hero section with the `tishina-hero` asset.
   - Use `tishina-logo` in the project nav bar.
   - Distribute `tishina-1` through `tishina-8` and `tishina-s-img` across Problem, Approach, Design, and Results sections.

3. **Refine UI & Navigation**
   - Add the project team section using the `byName` helper from `@/data/team`.
   - Ensure the "Close Case" button and global `Header` are consistent with other case studies.
   - Implement the inverted final CTA (black background, white text) for "Обсудить проект".

## Technical Details

- **Route**: `src/routes/cases.tishina.tsx`
- **Components**: `Header`, `Footer`, `ScrollReveal`, `Counter`, `CoverVideo`
- **Assets**: 11 total PNG assets (hero, logo, and project screenshots) registered via Lovable CDN.
- **Styling**: Tailwind CSS, GSAP for reveals, high-contrast typography.
