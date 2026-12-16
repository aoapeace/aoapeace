# Aoa Peace — Web Development Portfolio

Live site: <https://aoapeace.github.io/aoapeace/>

A three-page portfolio for sharing my learning and projects in HTML, CSS, accessibility, and JavaScript. It includes a keyboard-operable featured-details toggle and a contact form that validates input in the browser. The demo form does not send or store messages.

## Pages and project files

- `index.html` — Home and introduction
- `projects.html` — Selected projects and skills practiced
- `about.html` — About me and validated contact form
- `css/styles.css` — Shared visual system and responsive layouts
- `js/script.js` — Featured-details toggle and form validation
- `homework-7/` — Little Wins interactive DOM project

The portfolio uses semantic HTML, reusable CSS custom properties, and plain JavaScript. No build step or external JavaScript dependencies are required.

## Visual design

- **Proximity:** Related ideas are grouped in project and skills cards so visitors can scan the page and see which information belongs together.
- **Similarity:** Repeated card shapes, heading styles, colors, and spacing make the three pages feel like one consistent portfolio.

The palette pairs warm backgrounds with navy text, teal details, and a rust call-to-action color. Inter is used for body text and Playfair Display for headings.

## Accessibility decisions and fixes

- Added a skip link, semantic header/navigation/main/footer landmarks, one page title, and a logical heading hierarchy on each page.
- Added descriptive page titles and metadata, labeled every form field, grouped the form with a fieldset and legend, and provided inline error and status messages.
- Added visible keyboard focus styles; the featured-details control is a native button and exposes its state with `aria-expanded`.
- Form validation now checks every required field, reports errors beside the related control, and focuses the first invalid field.
- Kept body and card text dark against light surfaces and used high-contrast white text for the dark call-to-action. Confirm color combinations and run all three live pages through WAVE before the showcase.

## Showcase outline (2–3 minutes)

1. **What it does:** Introduce the home, projects, and about/contact pages; show the Little Wins project and the accessible contact form.
2. **Technical challenge:** Explain how form validation reports a specific error, updates the field's accessible state, and returns keyboard focus to the first field that needs attention.
3. **What I’m proud of:** Share how the shared styles and responsive layouts keep the pages consistent and usable across screen sizes.
