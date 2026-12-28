# MINA analytics — 2026-12-28

Shared stream G-H8FLV1B8H1, container GTM-5C8NB8QH, site_id bookkeeping, site_category education, content_group learning.
Explicit opt-in before any Google tag load; initial public canonical route only, one manual page_view. In-app learning route changes never add page views. A refusal, production/testing environment, unknown route or 404 sends nothing. Existing opt-out flags remain honored.

- practice_start: accepted first exercise / explicitly opened reviewed course exercise or newly started mock exercise, counted at most once per page display.
- practice_complete: successful existing completion after a counted start on that display, counted once. Does not imply course completion or passing.
- share: successful native share or link copy, method only.

All operation events use the fixed site-wide root context, no lesson/question IDs or dynamically selected history. Never send answers, scores, exercise counts, mistakes, selected exam or unit, history/export, memos, learner identities or search text. Page context is the initially loaded public canonical URL with no query, hash or referrer. No advertising. Actual natural-reader receipt is separate from isolated build/browser QA.
