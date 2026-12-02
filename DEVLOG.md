# Development Log

Project: LGU Computing Society Activity Planner (Assignment 3)
Student: Fajar Rizwan, Fa24-BSCS-026, Section I
Each stage below has a matching commit (`git log --oneline`).

## Development stages

| # | Stage | What was done | Commit message |
|---|---|---|---|
| 1 | Design | Page sketches, record structure, pseudocode for adding an item and calculating the quotation, time-slot clash rule. Rules worked out for R = 6: 11% discount, PKR 220 service charge, maximum of min(capacity, 8). | Add design note with page sketches, record structure and pseudocode |
| 2 | Data and Home | `data.js` with 10 records in 3 categories. One shared `style.css` replaced the three per-page CSS methods of Assignment 2. The Home summary is calculated by embedded JavaScript, and the welcome alert uses an inline `onclick`. | Add shared data, shared stylesheet and Home page summary |
| 3 | Catalogue | Cards are generated from the array. Search ignores case and surrounding spaces, and works together with the category filter. There is a no-results message and a Show all button. | Add planner page with generated catalogue, search and category filter |
| 4 | Plan and quotation | Add, update, remove and clear. Duplicate check with a while loop, quantity cap, clash rule, quotation in the required order, budget check, `confirm()` before clearing. | Add plan building, quotation, budget check and clear with confirm |
| 5 | Request form | Validation of all fields, errors beside the controls, summary only when valid, Reset clears errors, summary and the counter. | Add membership request form with JavaScript validation |
| 6 | Loop practice | Separate `do...while` console test with an empty-array guard. | Add separate do...while console test with empty-array guard |
| 7 | Testing and documents | Test cases in Chrome and Edge, narrow-screen check, HTML validation, README, DOM tree, screenshots. | (documentation commits) |

## Bug 1: Planner page scrolled sideways on a phone

* **Symptom:** At 375 px wide (phone size) the planner page could be scrolled sideways. With three items in the plan the page measured 444 px wide, and the right edge of the plan, quotation and budget panels was cut off.
* **Cause:** Below 900 px the layout grid changes to one column with `grid-template-columns: 1fr`. A `1fr` column has a minimum width of `auto`, so it cannot be narrower than the widest thing inside it. Here that was the five-column plan table. The column grew to fit the table, and the page grew with it.
* **Correction:** The column was changed to `minmax(0, 1fr)`, so it may shrink to the screen width and the table scrolls inside its own `.table-wrap`. On phones the unit-price column of the plan table is also hidden (each card still shows the price), so the table fits without scrolling.
* **Test:** At 375 px with W101, C201 and S302 in the plan, `document.documentElement.scrollWidth` now equals **375** (it was 444). The table wrapper's `scrollWidth` equals its `clientWidth` (321 = 321), so the Remove buttons are fully visible.

## Bug 2: The discount showed "- PKR 0.00"

* **Symptom:** With an empty plan, or a plan with fewer than three activities, the discount row showed **"- PKR 0.00"**. The assignment says every amount in an empty plan must be zero, and a minus sign in front of zero looks like a negative amount.
* **Cause:** `renderQuotation()` always added the text `"- "` in front of `formatMoney(quote.discount)`, even when the discount was 0.
* **Correction:** An `if...else` now adds the minus sign only when `quote.discount > 0`. Otherwise it shows `formatMoney(0)`.
* **Test:** Empty plan: the discount shows "PKR 0.00". Two activities (W101 x 2, C201 x 1): "PKR 0.00". Three activities (+ S302 x 3): "- PKR 396.00". Removing S302 brings back "PKR 0.00".

## Design decision that changed

**Where the "last action" message appears.** At first, the message after Add, Remove and similar actions was a paragraph at the top of the *Your plan* panel (see the stage 3 commit). In testing, a member who clicked **Add to plan** on a card lower down the list could not see the message, because the plan panel had scrolled off the screen. On a phone the plan panel sits below all ten cards. This mattered most for the clash and seat-limit messages, which say why nothing was added. The message was moved to a small **toast** fixed to the bottom of the screen, with `role="status"`, so it can be seen from any card. It closes when clicked and hides itself after 7 seconds (`setTimeout`).

## Scope mistake corrected

In Assignment 2 the registration script declared its variables at the top level with `var` (`var form`, `var password`, `var notice`). `var` at the top level creates properties of the global `window` object, so any other script on the page could overwrite them by accident. In Assignment 3:

* Values needed during only one calculation are declared with `let`/`const` **inside the function** that uses them. Examples: `fullName`, `ageText` and `chosenDate` in `validateForm()`, `subtotal` and `i` in `calculateQuotation()`, `index` in `findPlanIndex()`, and `availableCount`, `lowest` and `highest` in the Home page's `calculateSummary()`.
* Only rule constants and element references that several functions share are declared at the top of a file, and with `const`, so they cannot be reassigned.
* `messageTimer` in `planner.js` is deliberately **outside** `showPlanMessage()`. If it were a local variable, each call would create a new variable, `clearTimeout()` could not cancel the previous timer, and an old timer would hide a newer message early.
* The shared array uses a distinctive name, `societyActivities`. Classic scripts on the same page share one global scope, and a second `const` with the same name in `planner.js` would cause *"Identifier has already been declared"*.
