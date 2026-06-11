<instructions>
## 🚨 MANDATORY: CHANGELOG TRACKING 🚨

You MUST maintain this file to track your work across messages. This is NON-NEGOTIABLE.

---

## INSTRUCTIONS

- **MAX 5 lines** per entry - be concise but informative
- **Include file paths** of key files modified or discovered
- **Note patterns/conventions** found in the codebase
- **Sort entries by date** in DESCENDING order (most recent first)
- If this file gets corrupted, messy, or unsorted -> re-create it. 
- CRITICAL: Updating this file at the END of EVERY response is MANDATORY.
- CRITICAL: Keep this file under 300 lines. You are allowed to summarize, change the format, delete entries, etc., in order to keep it under the limit.

</instructions>

<changelog>

## 2026-06-11 — Font warning fixes
- Replaced restricted `Oracle` font (FONTWARNING) with **DM Sans** (Google Fonts) in `tailwind.css` + `tailwind.config.js`
- Replaced CDN-loaded `Assistant` with Google Fonts version via `index.html` `<link>`
- Added `gtstandard_m` → DM Sans and `font_awesome_5_pro` → removed icon classes in `tailwind.config.js`
- Patched `src/App.tsx` body/div font class; cleaned `<i>` icon font refs in `CartRecommendations.tsx` + `CartFooter.tsx`

</changelog>
