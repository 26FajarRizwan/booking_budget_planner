# Testing Record

Project: LGU Computing Society Activity Planner. Fajar Rizwan, Fa24-BSCS-026, Section I.
Rules under test (R = 6): 11% discount for at least 3 distinct items, PKR 220 service charge for a non-empty plan, maximum seats = min(capacity, 8). Additional rule: time-slot clash.

**Browsers:** Google Chrome 158.0.8127.89 and Microsoft Edge 158.0.4370.45 on Windows 11.
**Date of testing:** 2 December 2026 (so "today" for the date rule is 2026-12-02).
**How the actual results were recorded:** each action was performed in the real pages. Values were typed into the controls and the buttons were clicked through the browser's developer tools (DevTools Protocol). The visible text and CSS classes were then read back. The same steps were run in both browsers.

## Test cases

| # | Test | Input / action | Expected result | Actual result | Pass/Fail |
|---|---|---|---|---|---|
| 1 | Empty plan | Open planner.html, add nothing | 0 distinct items; subtotal, discount, service charge and total all PKR 0.00 | Count 0; Subtotal PKR 0.00, Discount PKR 0.00, Service PKR 0.00, Total PKR 0.00; note "Your plan is empty, so every amount is PKR 0.00." | Pass |
| 2 | Adding an existing item again | Add W101 x 2, then add W101 x 3 again | Still one W101 row, quantity 5, cost 3000.00 | One row "W101 x5 = 3000.00"; message "...was already in your plan, so its seats were updated to 5." | Pass |
| 3 | Quantity at the permitted maximum | Add C201 (capacity 40) x 8 | Accepted: 8 seats, cost 9600.00 | "Added 8 seat(s) of Speed Programming Contest"; cost 9600.00 | Pass |
| 4 | Quantity above the maximum | (a) Change C201 to 9 in the plan. (b) W101 has 5, add 5 more. (c) Add S302 (capacity 3) x 4. (d) Add W104 (capacity 5) x 6 | Each is capped at its own limit (8, 8, 3, 5) with a message | (a) set to 8, "allows at most 8 seats". (b) "You asked for 10 in total, so your plan now has 8". (c) "3 were added instead of 4". (d) "5 were added instead of 6" | Pass |
| 5 | Discount with two versus three distinct items | W101 x 2 + C201 x 1, then add S302 x 3 | 2 items: discount 0.00, total 2620.00. 3 items: discount 396.00, total 3424.00 | 2 items: Discount PKR 0.00, Total PKR 2620.00. 3 items: Discount - PKR 396.00, Total PKR 3424.00 | Pass |
| 6 | Removing an item so the discount no longer applies | From test 5 (3 items), click Remove on S302 | Back to 2 items, discount 0.00, total 2620.00, hint asks for 1 more activity | Total PKR 2620.00, Discount PKR 0.00, note "Add 1 more different activity to get the 11% group discount." | Pass |
| 7 | Search with mixed case and surrounding spaces | Type `  PyThOn  ` in Search | Only "Python for Beginners" is shown | "Showing 1 of 10 activities." and only Python for Beginners | Pass |
| 8 | Search with no matches | Type `quantum`, category Seminar, then press Show all | Helpful no-results message; Show all restores 10 cards and the plan is unchanged | 'No activities match "quantum" in the Seminar category. Check the spelling, or press Show all...'; Show all shows 10 of 10; plan rows unchanged | Pass |
| 9 | Budget equal to the final total | Plan total PKR 3424.00, budget `3424` | "Exactly on budget", gold status class | "Exactly on budget. Your total and your budget are both PKR 3424.00." with class `status-exact` | Pass |
| 10 | Blank, zero and negative budgets | With total 3424.00 enter: `   `, `0`, `-50`, `abc`; also `0` with an empty plan | Blank, negative and non-numeric are invalid. 0 is a valid budget (over budget here; exactly on budget with an empty plan) | Blank: "Please enter a budget. 0 is allowed...". `0`: "Over budget... by PKR 3424.00" (`status-over`). `-50`: "A budget cannot be negative." `abc`: '"abc" is not a number.' Empty plan + 0: "Exactly on budget" | Pass |
| 11 | Invalid form submission, including a past date | (a) Submit an empty form. (b) Name of 5 spaces, email `ali.raza@`, age 15, date 2026-12-01 | Errors beside every wrong field, no page reload, no summary | (a) 7 errors (name, email, age, date, plan, time, interests); focus moves to Full Name. (b) "A name made only of spaces is not accepted", "Enter an email in the form name@example.com", "Age must be from 16 to 65. You entered 15.", "The date cannot be earlier than today (2026-12-02)." URL unchanged, summary hidden | Pass |
| 12 | Valid submission followed by Reset | Name `  Ali Raza  `, ali.raza@example.com, age 21, date 2026-12-14, Student plan, Morning, two interests, comment containing `<b>hackathon</b>`; Submit, then Reset | Summary appears with trimmed name; the HTML tag is shown as plain text. Reset clears fields, errors, summary and counter | Summary shows 8 rows, "Name = Ali Raza", comment shown literally as `<b>hackathon</b>`. After Reset: fields empty, 0 errors, summary hidden, counter "0 / 200 characters", colour reset | Pass |
| 13 | Time-slot clash rule | W101 (14 Dec, Morning) in the plan; add S301 (14 Dec, Morning) | S301 is not added; the message names W101 | "Time-slot clash: Careers in Cloud Computing is on Mon, 14 Dec 2026 (Morning), the same time as Web Basics with HTML and CSS." Plan unchanged | Pass |
| 14 | Fully booked record | Look at W103 (capacity 0) | Card marked fully booked; cannot be added | Badge "Workshop · Fully booked", seats box and button disabled, button text "Fully booked" | Pass |
| 15 | Invalid seat input | Add S303 with `0` and with `2.5`; clear the seats box of W101 in the plan | Error message; nothing added; old quantity kept | "Seats must be a whole number of 1 or more. Nothing was added..." / "...still has 2 seat(s)." | Pass |
| 16 | Clear plan with confirm() | Clear plan and Cancel; Clear plan and OK; Clear plan when already empty | Cancel keeps the plan; OK empties it; empty plan gives an alert | Cancel: 2 rows kept, "Clear cancelled. Your plan was not changed." OK: 0 rows, all PKR 0.00. Empty: alert "Your plan is already empty." | Pass |
| 17 | Filtering keeps the plan | 3 items in the plan, search `zzz` | Catalogue empty, plan and quotation unchanged | Plan still 3 rows, total PKR 2044.50 | Pass |
| 18 | Age and date boundaries | Ages 16, 65, 66, 16.5; date = today | 16, 65 and today accepted; 66 rejected; 16.5 must be a whole number | 16 and 65: no error; 66: "You entered 66."; 16.5: "Age must be a whole number."; 2026-12-02: no error | Pass |
| 19 | Comment limit and live count | Type 185 characters; then put 210 characters in the box from a script (this bypasses `maxlength`) and submit | Count updates live; turns gold near the limit and red over it; over 200 is rejected | "185 / 200 characters" in gold; "210 / 200 characters" in red and the error "Comments must be 200 characters or fewer." | Pass |
| 20 | Home summary and welcome alert | Open index.html; click "Show welcome message" | 9 available activities (W103 has 0 seats), lowest PKR 300.00, highest PKR 2500.00; alert shown | "9", "PKR 300.00", "PKR 2500.00"; alert "Welcome to the LGU Computing Society!..." | Pass |
| 21 | do...while test | `node loop-practice.js` | Sample subtotal 3600; empty array gives 0; without the guard a TypeError is caught | "Result: 3600.00 ... PASS", "Result: 0.00 ... PASS", "The body ran once and failed: Cannot read properties of undefined (reading 'price')" | Pass |

## Manual quotation calculations

Worked by hand first, then compared with the planner.

**Quotation A: three activities, discount applies**

| Item | Price x Seats | Line cost |
|---|---|---|
| W101 Web Basics with HTML and CSS | 600 x 2 | 1200.00 |
| C201 Speed Programming Contest | 1200 x 1 | 1200.00 |
| S302 Cybersecurity Awareness Talk | 400 x 3 | 1200.00 |

Subtotal = 1200 + 1200 + 1200 = **3600.00**. Three distinct items, so discount = 3600 x 11 / 100 = **396.00**. Service charge = 100 + 20 x 6 = **220.00**. Final total = 3600 - 396 + 220 = **3424.00**.
Program: Subtotal PKR 3600.00, Discount - PKR 396.00, Service PKR 220.00, Total **PKR 3424.00**. Match.

**Quotation B: three activities, discount with paisa**

| Item | Price x Seats | Line cost |
|---|---|---|
| W104 JavaScript and the DOM | 900 x 1 | 900.00 |
| S303 AI Tools for Software Teams | 350 x 1 | 350.00 |
| C202 UI Design Challenge | 800 x 1 | 800.00 |

Subtotal = **2050.00**. Discount = 2050 x 0.11 = **225.50**. Service = **220.00**. Total = 2050 - 225.50 + 220 = **2044.50**.
Program: Subtotal PKR 2050.00, Discount - PKR 225.50, Service PKR 220.00, Total **PKR 2044.50**. Match.

**Quotation C: two activities, no discount**

W101 x 2 (1200) + C201 x 1 (1200): subtotal **2400.00**, discount **0.00** (only 2 distinct), service **220.00**, total **2620.00**. Program: **PKR 2620.00**. Match.

## Browser comparison

All 21 tests were run in both browsers and gave **identical results** (the recorded outputs matched line for line, apart from the browser name). Visual differences observed:

* The calendar icon inside the date box is drawn differently in Edge.
* Edge's vertical scrollbar was 8 px wider in the test window, so the page content area was 8 px narrower. The layout, wrapping and page height were the same.

No functional differences were observed.

## Narrow-screen usability

Tested at 375 x 812 px (phone size). After the fix in DEVLOG.md (Bug 1), the page width is 375 px on all three pages, so there is no sideways scrolling. On the planner, the plan column moves under the catalogue, the filters stack, the plan table fits (the unit-price column is hidden on phones), and the action message is a toast at the bottom of the screen. On the form, the Age and Date fields stack and the confirmation summary becomes one column. See `screenshots/05-planner-mobile-375px.png`.

## Console check

During every test, both browsers were listening for uncaught exceptions and `console.error` messages. **None occurred** on index.html, planner.html or registration.html. The only console output is the intended `console.log` messages, for example "Add W101 x2: Added 2 seat(s)...", "Removed S302. Items left: 2", "Home summary calculated" and "Membership request is valid (not sent to any server)".

## HTML validation

All three pages were checked with the W3C Nu Html Checker (<https://validator.w3.org/nu/>) using **Validate by URI** on the live site, on 2 December 2026.

| Page | Errors | Warnings | Result |
|---|---|---|---|
| https://bookingbudgetplanner.vercel.app/index.html | 0 | 0 | Document checking completed. No errors or warnings to show. |
| https://bookingbudgetplanner.vercel.app/planner.html | 0 | 0 | Document checking completed. No errors or warnings to show. |
| https://bookingbudgetplanner.vercel.app/registration.html | 0 | 0 | Document checking completed. No errors or warnings to show. |

Evidence: `validation/w3c-validation-results.txt` (validator output) and the screenshots `screenshots/08-validation-index.png`, `09-validation-planner.png` and `10-validation-registration.png`.

## Screenshots

| File | Shows |
|---|---|
| `screenshots/01-home-desktop.png` | Home page with the calculated summary |
| `screenshots/02-planner-desktop.png` | Planner with 3 activities, 11% discount applied and a budget exactly on total |
| `screenshots/03-planner-clash-rule.png` | Time-slot clash message (additional rule) |
| `screenshots/04-planner-no-results.png` | Combined search and filter with no matches |
| `screenshots/05-planner-mobile-375px.png` | Planner at phone width |
| `screenshots/06-form-validation-errors.png` | Validation errors beside the controls, including a past date |
| `screenshots/07-form-successful-submission.png` | Confirmation summary after a valid submission |
| `screenshots/08-validation-index.png` | W3C validation result for index.html |
| `screenshots/09-validation-planner.png` | W3C validation result for planner.html |
| `screenshots/10-validation-registration.png` | W3C validation result for registration.html |
