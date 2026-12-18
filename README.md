# Task 3 — Semantic HTML5 & Accessible Component Architecture

## Project
TaskFlow is a responsive enterprise dashboard demonstrating semantic HTML5 structure and accessible interface components.

## Requirements covered
- Semantic landmarks: `header`, `nav`, `main`, `section`, `article`, `aside`, and `footer`.
- Keyboard support: skip link, visible focus styles, native buttons/links, and a native accessible `dialog`.
- Accessible forms: explicit labels, fieldset/legend, required fields, native validation, helper text, and live status feedback.
- Accessible data table: caption, column headers, row headers, and scoped header cells.
- Responsive dashboard layout for desktop, tablet, and mobile.
- Reduced-motion preference support.

## Project structure
```text
task3_semantic_html5/
├── index.html
├── projects.html
├── styles.css
├── app.js
├── components/
└── assets/
```

## Run locally
Open `index.html` in a modern browser. No build tools or dependencies are required.

## Validation checklist
1. Run `index.html` and `projects.html` through https://validator.w3.org/nu/
2. Test keyboard-only navigation (Tab, Shift+Tab, Enter, Space, Escape).
3. Test the dialog open/close flow and form validation.
4. Test at 320px, 768px, 1024px, and 1440px viewport widths.
5. Confirm no horizontal page overflow at mobile widths.

## Notes
The project is provided as a ready-to-publish source repository. Run the W3C validator before submission and include its result in your GitHub repository. The W3C service has not been run from this environment.
