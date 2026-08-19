# Bagels, Coffee & Lunch in Bryan, TX

## Mission
Create implementation-ready, token-driven UI guidance for Bagels, Coffee & Lunch in Bryan, TX that is optimized for consistency, accessibility, and fast delivery across e-commerce storefront.

## Brand
- Product/brand: Bagels, Coffee & Lunch in Bryan, TX
- URL: https://sunbeambagels.com/
- Audience: online shoppers and consumers
- Product surface: e-commerce storefront

## Style Foundations
- Visual style: structured, tokenized, content-first
- Main font style: `font.family.primary=forma-djr-mono`, `font.family.stack=forma-djr-mono, sans-serif`, `font.size.base=14px`, `font.weight.base=400`, `font.lineHeight.base=20px`
- Typography scale: `font.size.xs=13px`, `font.size.sm=14px`, `font.size.md=15px`, `font.size.lg=16px`, `font.size.xl=18px`, `font.size.2xl=26px`, `font.size.3xl=76.8px`, `font.size.4xl=102.4px`
- Color palette: `color.text.primary=#ffffff`, `color.text.secondary=#333333`, `color.text.tertiary=#0000ee`, `color.surface.base=#000000`, `color.surface.muted=#ee3629`, `color.surface.raised=#fce9d5`, `color.surface.strong=#f6e9d2`, `color.border.strong=rgb(255, 255, 255) rgb(255, 255, 255) rgba(0, 0, 0, 0)`
- Spacing scale: `space.1=5px`, `space.2=9px`, `space.3=10px`, `space.4=15px`, `space.5=20px`, `space.6=25px`, `space.7=30px`, `space.8=40px`
- Radius/shadow/motion tokens: `radius.xs=10px`, `radius.sm=14px`, `radius.md=100px`, `radius.lg=999px` | `motion.duration.instant=200ms`, `motion.duration.fast=300ms`

## Accessibility
- Target: WCAG 2.2 AA
- Keyboard-first interactions required.
- Focus-visible rules required.
- Contrast constraints required.

## Writing Tone
Concise, confident, implementation-focused.

## Rules: Do
- Use semantic tokens, not raw hex values, in component guidance.
- Every component must define states for default, hover, focus-visible, active, disabled, loading, and error.
- Component behavior should specify responsive and edge-case handling.
- Interactive components must document keyboard, pointer, and touch behavior.
- Accessibility acceptance criteria must be testable in implementation.

## Rules: Don't
- Do not allow low-contrast text or hidden focus indicators.
- Do not introduce one-off spacing or typography exceptions.
- Do not use ambiguous labels or non-descriptive actions.
- Do not ship component guidance without explicit state rules.

## Guideline Authoring Workflow
1. Restate design intent in one sentence.
2. Define foundations and semantic tokens.
3. Define component anatomy, variants, interactions, and state behavior.
4. Add accessibility acceptance criteria with pass/fail checks.
5. Add anti-patterns, migration notes, and edge-case handling.
6. End with a QA checklist.

## Required Output Structure
- Context and goals.
- Design tokens and foundations.
- Component-level rules (anatomy, variants, states, responsive behavior).
- Accessibility requirements and testable acceptance criteria.
- Content and tone standards with examples.
- Anti-patterns and prohibited implementations.
- QA checklist.

## Component Rule Expectations
- Include keyboard, pointer, and touch behavior.
- Include spacing and typography token requirements.
- Include long-content, overflow, and empty-state handling.
- Include known page component density: links (23), buttons (4), inputs (2), navigation (1).

- Extraction diagnostics: Audience and product surface inference confidence is low; verify generated brand context.

## Quality Gates
- Every non-negotiable rule must use "must".
- Every recommendation should use "should".
- Every accessibility rule must be testable in implementation.
- Teams should prefer system consistency over local visual exceptions.
