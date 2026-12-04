# Software Testing Documentation (12 Test Cases)

| #   | Test Action                                 | Expected Result                                         | Actual Result                   | Status |
| --- | ------------------------------------------- | ------------------------------------------------------- | ------------------------------- | ------ |
| 1   | Empty plan                                  | All monetary values show PKR 0.00                       | PKR 0.00                        | PASS   |
| 2   | Add existing item again                     | Updates quantity up to max limit without duplicate rows | Quantity incremented            | PASS   |
| 3   | Quantity at permitted max (9)               | Added successfully                                      | Item added with qty 9           | PASS   |
| 4   | Quantity above max (10)                     | Alert thrown and capped at allowed limit                | Alert shown & capped            | PASS   |
| 5   | Discount with 2 vs 3 distinct items         | 0% discount on 2 items; 12% applied on 3 distinct items | 12% discount active on 3rd item | PASS   |
| 6   | Remove item dropping count to 2             | Discount is removed immediately (0%)                    | Discount reverts to 0.00        | PASS   |
| 7   | Search with spaces and mixed case (" web ") | Matches "Modern Full-Stack Web Development"             | Matching item displayed         | PASS   |
| 8   | Search with no matches ("XYZ999")           | Shows "No courses found matching your criteria"         | Red error message displayed     | PASS   |
| 9   | Budget equal to final total                 | Status: Exactly on budget!                              | Shown in green                  | PASS   |
| 10  | Negative budget (-500) or blank             | Handled via try-catch, shows invalid budget warning     | Error message displayed         | PASS   |
| 11  | Form submission with past date              | Inline error: "Date cannot be in the past."             | Prevented with inline error     | PASS   |
| 12  | Form reset click                            | Clears all fields, errors, confirmation box, counter    | Form restored to initial state  | PASS   |

### Manual Calculation Verifications:

- **Scenario A (3 distinct courses):**
  - WEB101 (12,000 x 1) + DEV102 (9,500 x 1) + DAT202 (7,500 x 1) = PKR 29,000.
  - Subtotal > 15,000 -> Service Charge = PKR 0 (Waived).
  - Discount (12%) = 29,000 x 0.12 = PKR 3,480.
  - Final Total = 29,000 - 3,480 + 0 = **PKR 25,520.00**. (Application verified: matches 25,520.00).
