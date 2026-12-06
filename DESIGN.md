# Motocare redesign direction

## Discovery
- Artifact: local-service marketing homepage with an appointment-to-WhatsApp flow.
- Audience: drivers in Oulu who want seasonal tire changes without a garage visit.
- Primary action: choose a service and appointment slot, then review and send a WhatsApp message.
- Positioning: practical, local, capable, welcoming.
- Adjectives: direct, reliable, human, energetic.
- Essence: Oulu, on wheels.
- Language: English and Finnish, switchable in-page.

## Aesthetic and signature move
- Direction: workshop editorial, inspired by service signage and a well-run local garage.
- Signature: a full-width charcoal hero with a large animated line sketch of a mechanic changing a tire, centered copy, and a wrench-shaped orange booking CTA.
- Imagery: original automotive line art, with a slow wheel turn and gentle scene drift; no scattered decorative icon sketches.

## Tokens
- Display: Barlow Condensed, heavy and condensed.
- Body: Manrope, clear and contemporary.
- Type scale: 1.25 ratio from 16px base.
- Spacing base: 8px.
- Radius: 4px and 12px.
- Shadow: defined edge, used sparingly.
- Palette (OKLCH): bg oklch(0.97 0.015 83), surface oklch(1 0 0), fg oklch(0.19 0.015 145), muted oklch(0.48 0.02 145), border oklch(0.87 0.02 83), accent oklch(0.68 0.2 42), accent-fg oklch(0.16 0.02 42), success oklch(0.57 0.13 153), warning oklch(0.75 0.16 75), error oklch(0.56 0.18 25).

## Craft
- Layout: full-bleed illustrated hero, editorial service price rows, horizontal about feature, compact location/contact footer.
- Components: EN/FI toggle, anchor navigation, labeled booking fields, service selection, date and time selection, WhatsApp handoff with prefilled details.
- Location: embedded Google Map plus a one-tap directions link.
- Reviews: Google review connection placeholder without fabricated testimonials; separate customer review submission queue and approval-only publication.
- Decorative animation: a single tire-change line illustration in the hero with a slow wheel rotation and scene drift; disabled for reduced-motion preferences.
- Motion: short opacity/transform transitions only; reduced-motion respected.
- Accessibility: keyboard focus, 44px target controls, labels, semantic sections, mobile stacking.
- Stack: static HTML, CSS custom properties, vanilla JavaScript.

## Changelog
- 2026-12-05: initial bilingual review prototype.
- 2026-12-05: added Google Maps embed/directions, reviews area, client-side moderation demo, and animated service sketches.
- 2026-12-05: replaced small decorative sketches with the full hero line-art scene after comparing the current Motocare homepage.
- 2026-12-05: replaced the tire-only service list with six bilingual service descriptions and matching appointment choices; removed unconfirmed prices.
- 2026-12-05: expanded the review desk into a prototype owner dashboard for offers, scrolling notices, editable/hidden services, contact and map details, and review approval/denial.
- 2026-12-05: added a bilingual gallery using the three workshop photos in `Photos/` and an admin editor to add, replace, caption, or delete gallery images.
- 2026-12-06: aligned the owner dashboard header with the main site's Motocare wordmark and moved it to the upper-right corner.

## Slop audit
- Marketing homepage priorities: booking CTA is visible and repeated; six services are described and Oulu service area is explicit.
- Avoids the default feature-card grid; uses photographic split hero, price ledger, and booking strip.
- User requested a design that does not feel like a generic AI template.
- Prototype limitation: WhatsApp number and owner settings are configurable in browser localStorage; booking is not stored on a server.
- Prototype limitation: admin demo credentials are client-side and are not secure authentication; production needs server-side auth and shared persistence.
- Prototype limitation: gallery changes and uploaded image data are kept in this browser's localStorage; the static demo has a 1.5 MB per-image upload limit.
- Prototype limitation: Google reviews are not connected without the owner's Place ID/API credentials or Business Profile API access. The demo admin has no authentication and stores review state only in browser localStorage.

- 2026-12-06: captured the original Motocare header logo and reused the asset in the website header/footer and admin login/dashboard.
- 2026-12-06: improved reading comfort across desktop and mobile, raising body copy, form controls, service descriptions, and contact details; replaced the stock About photo with a real Motocare workshop photo.
- 2026-12-06: added live-server password changes, encrypted TOTP authenticator setup, one-time recovery codes, and session-version invalidation; GitHub Pages keeps these security controls hidden because it has no server-side authentication.
