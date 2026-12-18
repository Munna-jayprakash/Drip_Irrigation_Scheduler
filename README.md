# Case Study No. 31 – DRIPPLAN – TERRACE-GARDEN DRIP-IRRIGATION SCHEDULER

**Student Name:** Munna Thakur  
**GitHub:** [@Munna-jayprakash](https://github.com/Munna-jayprakash)

## Overview
**DRIPPLAN** is a JavaScript (ES6+) automated drip-irrigation scheduler built for a terrace-garden community. Using a 7-day weather forecast (expected rainfall in mm and maximum temperature in °C), it calculates daily watering durations, prevents water wastage during rainy days, adjusts for high temperatures, applies recovery bonuses after consecutive dry skips, and enforces a user-defined daily water limit.

## Tech Stack & Core Concepts
- **Language:** JavaScript (ES6+), HTML5
- **Loops:** `for` (7-day schedule iteration), `while` (array length validation), `do...while` (user input validation)
- **Functions:** Arrow functions (`getMins`, `runSchedule`, `assert`, `log`)
- **Validation & Testing:** `prompt()`, `isNaN()`, state tracking (`skips`), and automated `assert()` checks

## Irrigation Rules
| Condition | Watering Duration |
| :--- | :--- |
| Rainfall >= 10 mm | `0 min` (Skipped – heavy rain) |
| Rainfall 2 mm to 9.9 mm | `10 min` |
| Rainfall < 2 mm (Temp <= 35 °C) | `20 min` |
| Rainfall < 2 mm (Temp > 35 °C) | `25 min` (`+5 min` hot-day bonus) |
| After >= 2 consecutive skipped days | `+5 min` recovery bonus on next watering day |
| Flow Rate | `1.5 litres / minute` (capped by daily water limit) |

## Project Structure
```text
├── index.html       # Minimal HTML page to run the script and render output
├── schedule.js      # Core irrigation logic, loops, arrow functions, and tests
├── screenshot.png   # Screenshot of schedule output and passed test cases
└── README.md        # Project documentation and analytical answers