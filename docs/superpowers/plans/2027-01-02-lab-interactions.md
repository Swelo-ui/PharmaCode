# Pharmacy interactions · Next 14, React and CSS modules

For each scope, add a regression check first, observe the failure, implement, then rerun. Preserve data selectors and existing routes.

- [ ] app/not-found.tsx and components/WrongDoseBottle.tsx: put GET search before recovery links, stack on phones, animate glass and capsules on activation with a new quote.
- [ ] components/FooterBeaker.tsx and Footer.tsx: test 0→1→2→3→0, animate drop before ripple and endpoint, allow wrapping.
- [ ] app/search/page.tsx: server-render a finite magnifier animation and query links for misses only. Check long inputs and matching results.
- [ ] components/CopyToast.tsx: ignore editable fields, animate a check, restart dismissal on repeat, never write clipboard.
- [ ] Verify reduced motion, keyboard, touch, overlap and desktop/mobile visuals on a local production build after tsc, lint and build. Push scoped changes only if checks pass.
