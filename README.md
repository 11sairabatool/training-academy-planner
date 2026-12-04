# TechPulse Interactive Training Academy Planner

## Overview

This web application is built for Web Technologies (BSCS Semester 5). It provides an interactive course planner, dynamic quotation engine, and client-side validated registration portal using pure HTML5, CSS3, JavaScript, and DOM manipulation without external frameworks.

## Architecture and Integration

- **HTML, CSS, JavaScript, and DOM Interaction:** The semantic HTML defines document structure. Shared `style.css` provides responsive grid/flexbox layouts. JavaScript operates on the in-memory DOM: reading user controls via `.value`, binding interactive events with `addEventListener()`, modifying element states via `.classList`, and projecting calculated values securely through `.textContent`.
- **Script Placement:**
  - _Inline JavaScript:_ An alert event handler on the Home page hero button (`onclick`).
  - _Embedded JavaScript:_ Calculation of minimum, maximum, and total catalogue metrics inside `<script>` on `index.html`.
  - _External JavaScript:_ Modular logic inside `planner.js` and `registration.js`.

## Data Model & Roll Number Formula (R = 7)

Based on roll number ending in 7:

- **Discount Rate:** 12% (5 + 7%) applied when $\ge 3$ distinct items are chosen.
- **Service Charge:** PKR 240 (100 + 20 \* 7) per non-empty plan.
- **Quantity Cap:** $\min(\text{capacity}, 9)$.
- **Additional Business Rule:** If the subtotal exceeds PKR 15,000, the PKR 240 service charge is 100% waived as a student incentive.

## Functions & Return Values

1. `calculateQuotation()`: Aggregates subtotal, applies discount and fee logic, updates UI, and returns numeric `finalTotal`.
2. `filterCatalogue()`: Reads search input and category dropdown to filter `COURSES_DATA`.
3. `addItemToPlan(id, qty, max)`: Searches existing items via a `while` loop, enforcing upper quantity limits.

## Assistance Declaration

All application logic, calculations, DOM handling, and documentation were implemented independently in compliance with course guidelines.
