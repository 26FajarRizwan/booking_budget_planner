# Design Note: LGU Computing Society Activity Planner

Fajar Rizwan, Fa24-BSCS-026, Section I. Roll digit R = 6.

This continues the Assignment 2 site. Members pick society activities for December 2026, get a participation-fee quotation and send a membership request.

## 1. Page sketches

```
index.html (Home)               planner.html (Planner)                    registration.html (Request)
+---------------------------+   +---------------------------------------+  +---------------------------+
| seal | title |  nav  |Join|   | seal | title |  nav  |Join            |  | seal | title | nav | Join |
+---------------------------+   +---------------------------------------+  +---------------------------+
| hero photo                |   | Activity Planner + rules (11%, 220)   |  | Membership Request        |
|  heading, intro           |   +-----------------------+---------------+  | [Personal details]        |
|  [Open planner] [Welcome] |   | Search [____] Cat [v] | YOUR PLAN     |  |  name, email, age, date   |
+---------------------------+   | [Show all]            | name qty cost |  | [Membership]              |
| How it works (3 steps)    |   | "Showing 9 of 10"     | [x] remove    |  |  plan [v]  (o)Morning ... |
+---------------------------+   | +-------+ +-------+   | [Clear plan]  |  | [Interests] [ ] [ ] [ ]   |
| Summary from data.js      |   | | card  | | card  |   +---------------+  | [Comments] 0 / 200        |
|  [count] [lowest][highest]|   | | qty[1]| | qty[1]|   | QUOTATION     |  | [Submit] [Reset]          |
+---------------------------+   | | [Add] | | [Add] |   | sub/disc/svc  |  +---------------------------+
| JavaScript needed notice  |   | +-------+ +-------+   | BUDGET [__][?]|  | Confirmation summary      |
+---------------------------+   +-----------------------+---------------+  +---------------------------+
| footer                    |   On narrow screens the plan column moves     | footer                    |
+---------------------------+   under the catalogue.                         +---------------------------+
```

## 2. Record structure (data.js)

All records are in one array of objects called `societyActivities`. There are 10 records in 3 categories: Workshop, Competition and Seminar.

```js
{ id: "W101", name: "Web Basics with HTML and CSS", category: "Workshop",
  price: 600, capacity: 30, date: "2026-12-14", slot: "Morning",
  description: "Build and style a one-page website in the CS lab." }
```

A selected item in the plan is a smaller object kept in the `plan` array:

```js
{ id: "W101", name: "Web Basics with HTML and CSS", price: 600, quantity: 2,
  date: "2026-12-14", slot: "Morning" }
```

Rules for R = 6: the discount is 5 + 6 = 11% when the plan has at least 3 distinct items. The service charge is 100 + 20 x 6 = PKR 220 for any non-empty plan. The maximum quantity is the smaller of the capacity and 2 + 6 = 8.

## 3. Pseudocode

**Adding an item**

```
addToPlan(id, quantityText)
  record   <- activity whose id matches
  quantity <- Number(quantityText)
  IF quantity is not a whole number >= 1 THEN show error, STOP
  limit <- smaller of record.capacity and 8
  IF limit = 0 THEN show "fully booked", STOP
  index <- 0, found <- -1
  WHILE index < plan length AND found = -1           // search for the same id
      IF plan[index].id = id THEN found <- index
      index <- index + 1
  IF found is not -1 THEN                            // no duplicate rows
      newQuantity <- plan[found].quantity + quantity
      IF newQuantity > limit THEN newQuantity <- limit, show "limited" message
      plan[found].quantity <- newQuantity
  ELSE
      IF another plan item has the same date AND slot THEN show clash, STOP
      IF quantity > limit THEN quantity <- limit, show "limited" message
      add {id, name, price, quantity, date, slot} to the end of plan
  redraw catalogue, plan and quotation
```

**Calculating the quotation**

```
calculateQuotation(plan)
  subtotal <- 0
  FOR each item in plan:  subtotal <- subtotal + item.price x item.quantity
  distinct <- plan length
  IF distinct >= 3 THEN discount <- round(subtotal x 11 / 100, 2) ELSE discount <- 0
  IF distinct > 0  THEN service <- 220 ELSE service <- 0
  total <- subtotal - discount + service
  RETURN subtotal, discount, service, total, distinct
```

Hand check: W101 x 2 (1200) + C201 x 1 (1200) + S302 x 3 (1200) = 3600. The discount is 396, the service charge is 220 and the total is **3424.00**.

## 4. Additional business rule: time-slot clash

**Rule:** Every activity has a date and a slot (Morning or Afternoon). An activity cannot be added if another activity already in the plan has the **same date and the same slot**. The page names the activity that clashes.

**Justification:** A member cannot attend two lab sessions at the same time. Without this rule, a member could pay for both and hold a seat that someone else needed. Seats are limited (some activities have only 3 to 6 left).

**Implementation:** `findClash(planItems, record)` uses `find()` to return the first plan item with the same `date` and `slot` but a different `id`. `addToPlan` calls it only for new items. It runs after the duplicate check, so adding more seats to the same activity is still allowed. The check is not repeated when you change the quantity of an item already in the plan.
