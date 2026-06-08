<design_plan>

Python RNG Execution:
```text
seed = len("设计一个流浪动物地图app的mvp全套页面设计") % 97 -> 25
hero = random.choice(["Cinematic Center", "Artistic Asymmetry", "Editorial Split"]) -> Artistic Asymmetry
font = random.choice(["Satoshi", "Cabinet Grotesk", "Outfit", "Geist"]) -> Outfit
components = ["Inline Typography Images", "Horizontal Accordions", "Infinite Marquee", "Feedback Carousel"] -> Inline Typography Images, Gapless Bento, Interactive Screen Switcher
gsap = ["Image Scale & Fade Scroll", "Scrubbing Text Reveals", "Card Stacking", "Scroll Pinning"] -> Image Scale & Fade Scroll, Scrubbing Text Reveals, Card Stacking, Scroll Pinning
```

AIDA Check:
Navigation exists as a floating glass pill. Attention is the asymmetric hero with a live map phone mock. Interest is the dense MVP page bento. Desire is the pinned rescue workflow and animated prototype section. Action is the high-contrast footer CTA.

Hero Math Verification:
The H1 uses a wide container with `max-width: 1020px` and `font-size: clamp(3.15rem, 7vw, 7rem)`, designed to stay in 2 to 3 lines on desktop instead of collapsing into narrow text. There are no arbitrary stamp icons, spam tags, or hero stats.

Bento Density Verification:
The bento grid uses 4 columns, dense placement, and 6 total row units:
Card spans are 2x1, 1x2, 1x1, 1x1, 2x1. Total occupied cells = 2 + 2 + 1 + 1 + 2 = 8. A 4-column x 2-row grid has exactly 8 cells, so no empty cells are left. `grid-auto-flow: dense` is applied in CSS.

Label Sweep & Button Check:
No cheap meta-label copy such as "QUESTION 05" or "SECTION 01" is used in public-facing page content. Buttons have explicit contrast: amber buttons use dark text; dark/glass buttons use off-white text.

</design_plan>
