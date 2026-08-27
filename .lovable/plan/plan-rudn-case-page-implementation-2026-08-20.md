# Plan: RUDN Case Page Implementation

Implementing a detailed, high-impact case study page for RUDN, following the new site style and best practices from reference sites.

## Proposed Changes

### Assets & Data
- Identify and map RUDN assets (hero, desktop/mobile views, interface details).
- Update `src/routes/cases.index.tsx` to link the RUDN card to `/cases/rudn`.

### New Route
- Create `src/routes/cases.rudn.tsx`:
    - **Hero Section**: Large immersive background with RUDN branding, title, and key project metadata (tags, link).
    - **Awards & Recognition**: Showcase industry recognition (if any) or project scale stats.
    - **Project Context**: Detailed description of the library and personal account system.
    - **Problem & Solution**: Narrative blocks explaining the migration to 1C-Bitrix, SSO integration, and user experience improvements.
    - **Visual Showcase**: High-quality imagery of the desktop and mobile interfaces, highlighting the "Library" and "Student Dashboard" features.
    - **Technical Stack**: Modular breakdown of technologies used (PHP, 1C-Bitrix, Vue.js, etc.).
    - **Team Section**: Highlight key contributors to the project.

### Navigation & UX
- Ensure smooth "Async" page transitions into and out of the case.
- Add "Back to Cases" close button consistent with the Tishina case.
- Implement scroll reveals for content sections.

## Technical Details
- Use GSAP for sophisticated reveals and number counters.
- Reuse `CoverVideo` and `ScrollAnimations` components.
- Modular layout components to ensure high density of information without clutter.
- Responsive scaling to match the 2560px design base.

## Security Considerations
- No sensitive user data or PII will be displayed.
- All external links will use `rel="noreferrer"` and `target="_blank"`.
