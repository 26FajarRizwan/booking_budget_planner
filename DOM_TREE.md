# DOM Tree: Quotation section (planner.html)

This is the DOM tree of the **Quotation** section after three activities are added: W101 x 2, C201 x 1 and S302 x 3. Element nodes are written as `tag#id.class` and text nodes as `"text"`. The whitespace-only text nodes the browser creates from line breaks in the HTML are left out to keep the tree readable.

```
section#quotation.panel                          <- PARENT
|
+-- h2#quote-heading                             <- child 1   (sibling of dl and p)
|     +-- "Quotation"                            <- TEXT NODE
|
+-- dl.quote-list                                <- child 2   (sibling of h2 and p)
|     +-- div.quote-row
|     |     +-- dt
|     |     |     +-- "Distinct activities"
|     |     +-- dd#quote-count
|     |           +-- "3"                        <- written by renderQuotation()
|     +-- div.quote-row
|     |     +-- dt
|     |     |     +-- "Subtotal"
|     |     +-- dd#quote-subtotal
|     |           +-- "PKR 3600.00"
|     +-- div.quote-row
|     |     +-- dt#quote-discount-label
|     |     |     +-- "Discount (11%)"
|     |     +-- dd#quote-discount.discount-on    <- class added with classList.toggle()
|     |           +-- "- PKR 396.00"
|     +-- div.quote-row
|     |     +-- dt
|     |     |     +-- "Service charge"
|     |     +-- dd#quote-service
|     |           +-- "PKR 220.00"
|     +-- div.quote-row.quote-total
|           +-- dt
|           |     +-- "Final total"
|           +-- dd#quote-total
|                 +-- "PKR 3424.00"
|
+-- p#quote-note.hint                            <- child 3   (sibling of h2 and dl)
      +-- "Group discount applied: your plan has 3 different activities."
```

## Identified nodes

| Role | Node | Why |
|---|---|---|
| Parent | `section#quotation` | It contains `h2`, `dl` and `p`. |
| Its children | `h2#quote-heading`, `dl.quote-list`, `p#quote-note` | They are the elements directly inside the section. |
| Two siblings | `h2#quote-heading` and `dl.quote-list` | They share the same parent. Inside the list, `dt` and `dd#quote-total` in the last row are siblings too. |
| Text node | `"Quotation"` inside `h2#quote-heading` | It is a text node, not an element. The `"PKR 3424.00"` text node inside `dd#quote-total` is another one. `renderQuotation()` replaces it each time it sets `.textContent`. |

## How JavaScript changes this tree

* `document.getElementById("quote-total").textContent = formatMoney(quote.total);` replaces the text node inside `dd#quote-total`. The element itself stays the same.
* `discountValue.classList.toggle("discount-on", quote.discountApplies);` adds or removes the class on `dd#quote-discount`, so the CSS turns the discount green only when it applies.
* In the plan table next to this section, `renderPlan()` creates new `tr`, `td`, `input` and `button` nodes with `document.createElement()` and joins them with `appendChild()`. User-entered text is never inserted with `innerHTML`.
