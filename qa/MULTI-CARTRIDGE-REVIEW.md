# Pie Duo v2.0 — independent review checklist

## Change under review
Four-slot digital cartridge magazine for the Pie Duo Office / Media Space prototype.

## Required functional checks
- [ ] Insert one cartridge; it becomes active.
- [ ] Insert a second, third, and fourth cartridge; earlier cartridges remain inserted.
- [ ] Attempt a fifth insertion; it is rejected with a clear message and no existing cartridge is ejected.
- [ ] Select a non-active inserted cartridge; it becomes active without removing the others.
- [ ] Open the active cartridge; the relevant Pie OS experience opens.
- [ ] Eject a non-active cartridge; active cartridge and other inserted cartridges remain.
- [ ] Eject the active cartridge; another inserted cartridge becomes active, or active state becomes empty.
- [ ] Reload the app; inserted cartridge list, active cartridge, collection and stamps persist.
- [ ] Import a v1.9 save with one loaded cartridge; it migrates to the inserted list.
- [ ] Import malformed cartridge IDs; invalid IDs are discarded safely.
- [ ] Check narrow mobile portrait and landscape layouts, keyboard access, reduced motion, and screen-reader labels.

## Architecture and safety checks
- Four is the current prototype software capacity, not a claim about physical hardware.
- Physical cartridges remain a concept; this web prototype simulates insertion and ejection.
- No cartridge is silently removed when another is inserted.
- Ejecting a cartridge never deletes collection ownership, achievements, or saved learning/game progress.
- Cartridge names and IDs are selected from the canonical cartridge registry; untrusted imported IDs are sanitized.

## Review status
- Automated build/typecheck/QA: run by the GitHub Actions workflow on push and pull request.
- Human/independent agent review: pending until a separate reviewer submits findings.
- Device/browser manual testing: pending; do not claim it passed based on static QA alone.
