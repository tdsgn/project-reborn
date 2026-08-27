# Plan: S7 Airlines Case Implementation

Implement the S7 Airlines social media case study as a standalone page, following the structural and visual patterns established in the RUDN case.

## User Review Required

> [!IMPORTANT]
> I need you to upload the visual assets (images/videos) for the S7 case so I can integrate them. I will use placeholders or generic S7 brand colors/styles until the assets are provided.

- **Content Strategy**: I will extract and adapt text from the provided Behance concept, focusing on social media strategy, visual identity, and engagement metrics for S7 Airlines.
- **Design Language**: I'll use the signature S7 "Bright Green" (#C4D600) and "White/Black" palette, maintaining the high-end GSAP-driven layout from the RUDN case.

## Proposed Changes

### Routes & Data
- Create `src/routes/cases.s7.tsx` as a new standalone route.
- Update `src/routes/cases.index.tsx` to link the S7 card to the new route.
- (Internal) Register the route in TanStack Router.

### Components & UI
- **Hero Section**: Large typography ("S7 Social Media"), team credits, and brand tags.
- **Problem/Task Section**: Outline the challenge of maintaining brand consistency across social channels.
- **Visual Strategy**: "Green Line" concept - a section for the visual system used in social media posts.
- **Case Gallery**: Staggered grid of social media layouts (zigzag pattern like RUDN).
- **Tech/Results**: Summary of tools used and engagement outcomes.
- **CTA**: Final block for project discussion.

## Technical Details
- Use `ScrollReveal` for entry animations.
- Use `sticky` layouts for section headers.
- Reuse `CoverVideo` for the hero/case covers.
- Maintain the 20px border-radius and soft shadows (15% opacity) for consistency.
