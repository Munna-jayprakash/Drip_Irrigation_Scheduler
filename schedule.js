const log = (msg) => {
  console.log(msg);
  document.getElementById("out").textContent += msg + "\n";
};
// Arrow function: calculates daily watering minutes
const getMins = (rain, temp, skips) => {
  if (rain >= 10) return 0;
  let m = rain >= 2 ? 10 : (temp > 35 ? 25 : 20);
  return skips >= 2 ? m + 5 : m;
};
// Task 3: Validate positive daily water limit using do...while
let limit;
do {
  limit = Number(prompt("Enter daily water limit (litres):"));
} while (isNaN(limit) || limit <= 0);

// Task 1 & 4: Scheduler function
const runSchedule = (label, rainArr, tempArr) => {
  log(`\n--- ${label} ---`);
  let skips = 0, totalMins = 0, i = 0;

  while (i < 1) {
    if (rainArr.length !== tempArr.length) return log("Invalid data");
    i++;
  }

  for (let d = 0; d < rainArr.length; d++) {
    let mins = getMins(rainArr[d], tempArr[d], skips);
    if (mins * 1.5 > limit) mins = Math.floor(limit / 1.5);

    if (mins === 0) {
      skips++;
      log(`Day ${d + 1}: 0 min (skipped - heavy rain)`);
    } else {
      let note = skips >= 2 ? " + recovery bonus" : (tempArr[d] > 35 && rainArr[d] < 2 ? " (hot day)" : "");
      log(`Day ${d + 1}: ${mins} min${note}`);
      skips = 0;
      totalMins += mins;
    }
  }
  log(`Total: ${totalMins} min | ${(totalMins * 1.5).toFixed(1)} Litres`);
  return totalMins;
};
// Automated Test Cases (Runs & Verifies Once)
const assert = (name, actual, expected) =>
  log(`${name}: ${actual === expected ? "PASS " : "FAIL "} (Got ${actual} min)`);

assert("Test 1 (Sample Forecast)", runSchedule("Task 1: Sample Forecast", [0, 12, 15, 0, 5, 0, 1], [32, 28, 27, 36, 30, 38, 34]), 105);
assert("Test 2 (Rain Every Day)", runSchedule("Task 4A: Rain Every Day", [12, 15, 20, 11, 14, 18, 10], [26, 25, 24, 26, 25, 24, 25]), 0);
assert("Test 3 (Never Rains)", runSchedule("Task 4B: Never Rains", [0, 0, 1, 0, 0, 1, 0], [34, 37, 35, 38, 36, 33, 39]), 160);