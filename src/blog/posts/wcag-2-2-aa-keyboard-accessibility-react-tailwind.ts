import type { BlogPost } from "@/lib/blog-data";
import { AUTHOR_DIRECTORY } from "@/lib/authors-data";

const post: BlogPost = {
  "slug": "wcag-2-2-aa-keyboard-accessibility-react-tailwind",
  "metaTitle": "WCAG 2.2 AA React Accessibility",
  "title": "Engineering WCAG 2.2 AA Keyboard Accessibility in React Design Systems",
  "excerpt": "Building predictable roving tabindex navigation, unobscured sticky focus guards, accessible contrast tokens, and automated Playwright axe gates in React and Tailwind.",
  "category": "Web Development",
  "publishedAt": "November 27, 2026",
  "publishedAtIso": "2026-11-27T00:00:00+05:30",
  "publishedModifiedIso": "2026-12-12T23:50:00+05:30",
  "lastUpdatedLabel": "December 12, 2026",
  "featured": true,
  "coverImage": "/images/blog_nov27_wcag_keyboard_a11y.webp",
  "pillar": "ui-ux-design",
  "toc": [
    {
      "id": "wcag-2-2-new-criteria",
      "title": "What WCAG 2.2 AA Changes for Engineering"
    },
    {
      "id": "focus-restoration-roving-tabindex",
      "title": "Focus Restoration & Composite Widgets"
    },
    {
      "id": "automated-playwright-axe-ci",
      "title": "Blocking Regressions with CI Axe Scans"
    }
  ],
  "content": "\n## What WCAG 2.2 AA Changes for Engineering\n\nWCAG 2.2 elevates real-world usability criteria that directly govern layout CSS and React component behavior. Sticky navigation headers can no longer cover focused form inputs or anchors when a visitor tabs down a page (**2.4.11 Focus Not Obscured**), and clickable icon buttons must meet minimum **24x24 CSS pixel** hit targets (**2.5.8 Target Size Minimum**).\n\nDuring component engineering in our [UI/UX Design Systems Practice](/services/ui-ux-design/) and projects like our [Modular Analytics Design System](/portfolio/modular-analytics-design-system/), we bake accessible focus-visible outlines and `scroll-mt-28` offsets directly into primitive design tokens so developers inherit compliance automatically.\n\n## Focus Restoration & Composite Widgets\n\nEvery disclosure dialog, mega-menu drawer, and tab panel must follow deterministic keyboard contracts:\n\n1. Opening a dialog moves focus into the dialog panel or first primary action while keeping background landmarks inert (`aria-modal=\"true\"`).\n2. Pressing `Escape` closes the active drawer and returns focus synchronously to the exact button that triggered it.\n3. Composite widgets like tab bars and dropdown lists use **roving tabindex** (`tabIndex={isActive ? 0 : -1}`) with Arrow keys so users step past groups in one `Tab` press instead of tabbing through 40 sub-links.\n\n```tsx\n<button\n  type=\"button\"\n  aria-expanded={open}\n  aria-controls={panelId}\n  className=\"min-h-[44px] min-w-[44px] rounded-[6px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2\"\n>\n  Filter Categories\n</button>\n```\n\n## Blocking Regressions with CI Axe Scans\n\nReference [W3C WCAG 2.2 Quick Reference](https://www.w3.org/WAI/WCAG22/quickref/) alongside the [WAI-ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/) when specifying custom widgets. Wire Playwright with `@axe-core/playwright` on key user flows so color-contrast failures (`4.5:1` normal text, `3:1` UI controls), missing accessible names, or duplicate ARIA IDs block pull requests before reaching staging.\n    ",
  "readingTime": "2 min read",
  "author": AUTHOR_DIRECTORY["Anjali"]
};

export default post;
