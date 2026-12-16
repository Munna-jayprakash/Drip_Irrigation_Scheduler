# Case Study No. 31 – DRIPPLAN – TERRACE-GARDEN DRIP-IRRIGATION SCHEDULER

## Overview
**DRIPPLAN** is a JavaScript-based automated drip-irrigation scheduler designed for a terrace-garden community. Using a 7-day weather forecast (expected rainfall in mm and maximum temperature in °C), the program optimizes daily watering durations, prevents water wastage during rainy days, adjusts for extreme heat, applies consecutive dry-day recovery bonuses, and enforces a user-defined daily water limit.

---

## Tech Info
- **Language:** JavaScript (ES6+)
- **Core Concepts Used:**
  - `for` loop (iterating through the 7-day forecast schedule)
  - `while` loop (validating input forecast array lengths)
  - `do...while` loop with `prompt()` (enforcing valid positive daily water limit input)
  - Conditional logic (`if/else` & ternary operators)
  - Arrow functions (`getMins`, `runSchedule`, `assert`, `log`)

---

## Irrigation Rules Implemented
| Condition | Watering Duration |
| :--- | :--- |
| Rainfall $\ge 10\text{ mm}$ | `0 min` (Skipped – heavy rain) |
| Rainfall $2\text{ mm}$ to $9.9\text{ mm}$ | `10 min` |
| Rainfall $< 2\text{ mm}$ (Temp $\le 35^\circ\text{C}$) | `20 min` |
| Rainfall $< 2\text{ mm}$ (Temp $> 35^\circ\text{C}$) | `25 min` (`+5 min` hot day adjustment) |
| After $\ge 2$ consecutive skipped days | `+5 min` recovery bonus on next watering day |
| Flow Rate | `1.5 litres / minute` (capped by daily water limit) |


## Project Structure
```text
├── index.html       # Minimal runner page to execute script and display output
├── schedule.js      # Core irrigation logic, loops, arrow functions, and test assertions
├── screenshot.png   # Output screenshot of generated schedules and passed test cases
└── README.md        # Project documentation and analytical answers

How to Run
Clone or download this repository.

Open index.html in any modern web browser (Chrome, Safari, Edge).

Enter a valid positive number when prompted for the daily water limit in litres.

View the generated 7-day schedule and automated test-case results directly on the screen (or in the browser Developer Console).