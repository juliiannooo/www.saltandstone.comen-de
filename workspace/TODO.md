<instructions>
This file powers chat suggestion chips. Keep it focused and actionable.

# Be proactive
- Suggest ideas and things the user might want to add *soon*. 
- Important things the user might be overlooking (SEO, more features, bug fixes). 
- Look specifically for bugs and edge cases the user might be missing (e.g., what if no user has logged in).

# Rules
- Each task must be wrapped in a "<todo id="todo-id">" and "</todo>" tag pair.
- Inside each <todo> block:
  - First line: title (required)
  - Second line: description (optional)
- The id must be a short stable identifier for the task and must not change when you rewrite the title or description.
- You should proactively review this file after each response, even if the user did not explicitly ask, maintain it if there were meaningful changes (new requirement, task completion, reprioritization, or stale task cleanup).
- Think BIG: suggest ambitious features, UX improvements, technical enhancements, and creative possibilities.
- Balance quick wins with transformative ideas — include both incremental improvements and bold new features.
- Aim for 3-5 high-impact tasks that would genuinely excite the user.
- Tasks should be specific enough to act on, but visionary enough to inspire.
- Remove or rewrite stale tasks when completed, obsolete, or clearly lower-priority than current work.
- Re-rank by impact and user value, not just urgency.
- Draw inspiration from the project's existing features — what would make them 10x better?
- Don't be afraid to suggest features the user hasn't explicitly mentioned.
</instructions>

<!-- Add tasks here only when there are real next steps. -->
<todo id="seo-meta">
Add proper SEO meta tags
Add og:title, og:description, og:image, and canonical URL to index.html for better shareability.
</todo>

<todo id="mobile-nav-polish">
Polish mobile navigation interactions
Add smooth slide transitions and focus trapping in the mobile drawer for better UX.
</todo>

<todo id="cart-functionality">
Wire up cart state management
The cart drawer currently has no add/remove logic — connect product cards to a real cart state (useState or Zustand).
</todo>

<todo id="newsletter-form">
Make newsletter form functional
NewsletterPopup and footer signup currently have no submit handler — add validation + API integration.
</todo>
