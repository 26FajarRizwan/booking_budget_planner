# LGU Computing Society Activity Planner (Assignment 3)

Prepared by Fajar Rizwan, Fa24-BSCS-026, Section I, Lahore Garrison University.
Web Technologies, BSCS Semester 5. This continues the Assignment 2 LGU Computing Society website.

* **Repository URL:** https://github.com/26FajarRizwan/booking_budget_planner
* **Live URL:** https://bookingbudgetplanner.vercel.app

## Files

| File | Purpose |
|---|---|
| `index.html` | Home: introduction, summary calculated by embedded JavaScript, inline welcome alert |
| `planner.html` + `planner.js` | Interactive planner: catalogue, search/filter, plan, quotation, budget |
| `registration.html` + `registration.js` | Membership request form with JavaScript validation |
| `data.js` | Shared array of 10 activity records |
| `style.css` | Shared responsive stylesheet |
| `loop-practice.js` | Separate do...while console test (`node loop-practice.js`) |
| `images/` | LGU seal and laboratory photograph |
| `screenshots/` | Planner, validation errors, successful submission, HTML validation |
| `DESIGN_NOTE.md` | Page sketches, record structure, pseudocode, additional rule |
| `DOM_TREE.md` | DOM tree of the Quotation section |
| `DEVLOG.md` | Development stages, two bugs, changed decision, scope mistake |
| `TESTING.md` | 21 test cases, manual calculations, browser and screen checks |

To run the site, open `index.html` in a browser. No server or database is needed.

## Explanation

**How the parts work together.** HTML gives each page its structure: the header, the catalogue, the plan table and the form. CSS in style.css gives all three pages the same green and gold design and changes the layout on narrow screens. JavaScript adds behaviour. When a page loads, the browser builds the DOM, a tree of objects that represents the HTML. JavaScript finds nodes with getElementById() and querySelector(), reads controls through .value, and changes the page with textContent, classList and createElement(). The browser shows each change without reloading.

**Placement of JavaScript.** Inline JavaScript appears once, in the onclick attribute of the "Show welcome message" button on index.html, which calls alert(). Embedded JavaScript is the script element at the end of index.html that calculates the summary from data.js. External JavaScript is in data.js, planner.js and registration.js. Scripts load at the end of the body, and data.js loads before the code that reads it.

**Data structure and functions.** data.js holds societyActivities, one array of ten objects in three categories. Each object has an id, name, category, price, capacity, date, slot and description. The plan is a second array of objects with id, name, price, quantity, date and slot. filterActivities() uses filter() for search and category together. addToPlan() calls findPlanIndex(), a while loop, so an existing item is updated instead of duplicated. calculateQuotation() follows the order subtotal, discount, service charge, total. checkBudget() compares that total with the budget.

**Parameters, return values and scope.** getMaxQuantity(record) receives one record as a parameter and returns Math.min(record.capacity, 8). For S302, which has three seats left, it returns 3. Inside calculateQuotation(planItems), subtotal, discount and the loop counter i are declared with let or const. They exist only while the function runs and cannot clash with variables elsewhere.

**Numeric conversion.** Values from input boxes are always strings. If the text "2" were added to an existing quantity of 3, JavaScript would join them into "32" instead of calculating 5. parseQuantity() and parseBudget() convert the text with Number() and check it before any calculation. A blank box is checked as text first, because Number("") returns 0 and would hide the mistake. Invalid input throws an Error, and try...catch turns it into a helpful message on the page.

**Additional business rule.** Each activity has a date and a morning or afternoon slot. findClash() stops a member from adding two activities held at the same time, such as Web Basics with HTML and CSS and Careers in Cloud Computing on the morning of 14 December. A member cannot attend both, so the rule keeps limited seats free for other students.

**Limitation.** The plan is kept only in a JavaScript array, so it is lost when the page is refreshed and is not passed to the request form. Seat capacity is not reduced after a booking either, because there is no server or database.

## Assistance Declaration

**AI assistance was used in this project.** Claude, an AI assistant made by Anthropic, worked in the project folder at my request. Using the Assignment 3 brief and my Assignment 2 website as a starting point, it produced the first versions of:

* the HTML pages, `style.css`, `data.js`, `planner.js`, `registration.js` and `loop-practice.js`;
* the design note (including the pseudocode and the hand calculations), the DOM tree, the development log, `TESTING.md` and this README.

**How the work was checked:** every test case in TESTING.md was run in the real pages in Chrome and Edge. The quotations were calculated by hand and compared with the program. All pages were checked at 375 px width, and the console was watched for errors. The two bugs in DEVLOG.md were found during this testing and fixed in separate commits.

**My own review and changes:** I chose to continue my Assignment 2 topic, the LGU Computing Society, and gave the AI the assignment brief and my Assignment 2 files. I published the project to my GitHub repository (booking_budget_planner), deployed it on Vercel, and took the W3C validation screenshots of the live pages myself. Before the demonstration, I will trace `addToPlan()` and `calculateQuotation()` by hand with the sample plan from TESTING.md (W101 x 2, C201 x 1 and S302 x 3 = PKR 3424.00). I will only present code that I can explain.
