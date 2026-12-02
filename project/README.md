# MUDT Student Ambassadors

## Project Overview

**MUDT Student Ambassadors** is a peer-to-peer platform where students of Munich University of Digital Technologies & Applied Sciences (MUDT) can register as student ambassadors, get approved, create profiles and connect with prospective and incoming students. Think of it as MUDT's own version of Unibuddy, starting with the student ambassador programme.

The project is built as part of **CM501 – Frontend Web Development** at MUDT. It is a student project concept, not an official MUDT website.

The aim is not just a website with a registration form, but a system that manages an actual ambassador programme.

## Users

1. **Student ambassadors:** current MUDT students who apply, get verified and help others understand university life.
2. **Prospective and incoming students:** people considering MUDT or preparing to join who want to talk to someone already studying there.
3. **Programme administrators:** people who review applications, approve ambassadors, manage profiles and oversee the programme.

## The ambassador journey

1. Discover the programme through MUDT communication channels.
2. Create an account with a university email address.
3. Complete an application: study information, interests, languages, motivation.
4. Application review by a programme administrator.
5. Approval and onboarding.
6. Create an ambassador profile: photo, biography, study programme, interests, topics.
7. Start connecting: the approved profile becomes discoverable.

Applying to become an ambassador and being publicly listed are two separate stages. Registering never makes a profile public.

## Planned sections

| Section | What it does | Phase |
|---|---|---|
| A. Ambassador application portal | Register, apply, select programme and semester, list languages and interests, track status | Build first |
| B. Ambassador dashboard | Manage profile, availability, topics, incoming conversation requests | Build second |
| C. Discover ambassadors | Browse profiles, filter by programme, language and interests, request a conversation | Draft pages exist |
| D. Administration dashboard | View applications, approve or reject, request more information, suspend or deactivate profiles, basic statistics | Later |

## Pages in this folder (HTML baseline and EPA 3)

| File | Purpose |
|---|---|
| `index.html` | Responsive home page |
| `how-it-works.html` | The seven-step journey and what each role can do |
| `ambassadors.html` | Browse and filter ambassadors (sample profiles) |
| `apply.html` | Ambassador application form |
| `styleguide.html` | Design system: colours with contrast ratios, type scale, spacing, components with states, breakpoints |
| `tokens.css` | All design tokens, defined once |
| `styles.css` | Base, layout and components, using only tokens |
| `icon.svg` | Favicon |
| `journey-illustration.svg` | Illustration used in a `figure` on `how-it-works.html` |

Sample ambassador profiles (Amira K., Jonas W., Priya S.) are fictional placeholders.

## HTML Baseline Checklist (M1–M10)

Mark a requirement complete only after checking the code or testing the page.

| ID | Requirement | Where to check | ✓ / ✗ |
|---|---|---|---|
| **M1** | Correct document language, viewport, page-specific title, meta description and favicon on every page | `<head>` of every page, `icon.svg` | ☐ |
| **M2** | Landmarks (`header`, `nav`, `main`, `footer`) and a working skip link | Top of every page | ☐ |
| **M3** | Main navigation is a list of links; current page has `aria-current="page"` | `nav` in the header | ☐ |
| **M4** | One `h1` per page and a logical heading hierarchy | All pages | ☐ |
| **M5** | Images have useful `alt`, dimensions and lazy loading; at least one image in a `figure` with caption | `how-it-works.html` (figure). Avatars are decorative (`aria-hidden`) | ☐ |
| **M6** | Lists for steps, cards and tags; related content grouped with `article` / `section` | Home page, ambassadors page, journey list | ☐ |
| **M7** | Descriptive link text; contact information in `address` with `mailto:` | Footer of every page (the email address is a placeholder) | ☐ |
| **M8** | Dates use `time` with a machine-readable `datetime` | `index.html`, next programme start | ☐ |
| **M9** | Forms have associated labels, instructions and accessible validation | `apply.html`, filter form on `ambassadors.html` | ☐ |
| **M10** | HTML validator: 0 errors; axe: 0 violations for the checks performed; everything works with the keyboard | Test and record results here | ☐ |

### M10 testing tools

- [W3C HTML Validator](https://validator.w3.org/)
- [axe DevTools](https://www.deque.com/axe/devtools/)
- Keyboard check: Tab and Shift+Tab through all links and controls, Enter and Space to activate, focus always visible.

## Optional enhancements (O1–O8) used on this site

| ID | Enhancement | Used? |
|---|---|---|
| O1 | `srcset` / `<picture>` | No |
| O2 | Table with `caption` and `th scope` | Yes: roles table on `how-it-works.html`, tables in the style guide |
| O3 | `<details>` / `<summary>` | No |
| O4 | `<dl>` | Yes: programme and languages in the ambassador cards |
| O5 | `<blockquote>` / `<abbr>` | No |
| O6 | Icon link with `aria-label` | No |
| O7 | `<iframe>` with `title` | No |
| O8 | `lang` on a foreign-language passage | No |

## Design

The site is for prospective students and their families, and for current students who want to help, so it should feel calm and trustworthy but friendly and student-led. The colours come from the MUDT website (deep navy and blue), with a darker blue accent because the bright MUDT blue gives only about 3.2:1 contrast with white text, below the 4.5:1 required for normal text. Spacing, colours and type sizes are tokens in `tokens.css`, and the style guide documents them with their contrast ratios. The layout is mobile first with CSS Grid for the page and card layouts and Flexbox inside components. The breakpoints are `40rem` and `64rem`, and the ambassador card uses a container query at `28rem`, so it adapts to the space it is placed in. Headings use `clamp()` and text blocks are limited to 65 characters per line. I tested with [FILL IN: the widths and zoom levels you really tested, e.g. 320, 768, 1280 and 1920 px and 400% zoom, and the contrast checker you used]. [FILL IN: one sentence on how you used AI. Suggested: "I used Claude to draft the first version of the style guide and HTML baseline and to explain the choices, and I then read, tested and adjusted the code myself so that I can explain every line."]

## Accessibility

Semantic landmarks, one `h1` per page, a skip link, visible focus styles, labelled form fields and text contrast of at least 4.5:1 are kept from EPA 2.

## Technology

- **Frontend:** hand-written HTML and CSS (custom properties, Grid, Flexbox, container queries). No framework.
- **Backend and database:** not implemented yet.
- **Deployment:** GitHub Pages.

## Project status

In development. EPA 3 draft: style guide and responsive pages. Next: ambassador dashboard and administration dashboard.

---

**Course:** CM501 – Frontend Web Development · **Institution:** Munich University of Digital Technologies (MUDT)
