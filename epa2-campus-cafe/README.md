# EPA 2: Repair the Campus Café

CM-501 Frontend Web Development. The Campus Café "before" pages, repaired to be semantic and accessible (WCAG 2.2 AA). Hand-written HTML, CSS and one small JavaScript file. No framework.

| File | What it is |
|------|------------|
| `menu.html` | Repaired menu page (Part A) |
| `contact.html` | Repaired contact page with accessible form (Part B) |
| `before.css` | Styles: contrast, focus, skip link and helper classes fixed. The fixed 1100 px layout stays (responsive layout is EPA 3) |
| `form.js` | Accessible form validation for `contact.html` |
| `TEST-PROTOCOL.md` | Accessibility test protocol (Part C) |

The first commit in the history is the unchanged starter kit, so `git diff 4caa03d` shows before and after.

`img/` (`special.jpg`, `latte.jpg`, `contact.png`) comes from the starter kit and still has to be added to this folder.

View locally: open `menu.html` in a browser, or run `npx serve .`
