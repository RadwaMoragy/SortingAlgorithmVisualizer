document.querySelectorAll(".algo-card").forEach((card) => {
  card.addEventListener("click", () => {
    const algo = card.dataset.algo;
    startSorting(algo);
  });
});

// --- NEW VARIABLES ---
let currentDelay = 550; // Default delay in ms

// --- NEW FUNCTIONS ---

function generateRandomArray() {
  // Generate between 5 and 20 random numbers
  const count = Math.floor(Math.random() * 15) + 5;
  const randomArr = Array.from(
    { length: count },
    () => Math.floor(Math.random() * 50) + 1
  );

  const inputField = document.getElementById("arrayInput");
  inputField.value = randomArr.join(",");

  // Flash the input border to show update
  inputField.style.borderColor = "cyan";
  setTimeout(() => (inputField.style.borderColor = "#444"), 300);

  // Draw immediately
  drawBars({ array: randomArr, compare: [] });
}

function updateSpeed() {
  const sliderVal = document.getElementById("speedSlider").value;
  const label = document.getElementById("speedVal");

  // Logic:
  // Slider 1 (Slowest) -> 1000ms delay
  // Slider 100 (Fastest) -> 50ms delay
  // Formula: Map 1-100 range to 1000-50 range

  currentDelay = 1000 - sliderVal * 9.5;

  // Update label text for better UX
  if (sliderVal < 20) label.textContent = "Slow";
  else if (sliderVal < 60) label.textContent = "Normal";
  else if (sliderVal < 90) label.textContent = "Fast";
  else label.textContent = "Turbo!";
}

// --- CRITICAL UPDATE IN EXISTING FUNCTIONS ---

// In your animateSteps() and animateMergeSort() functions,
// replace the fixed '550' with the variable 'currentDelay'

// Example for animateSteps:
// await new Promise((resolve) => setTimeout(resolve, currentDelay));

async function startSorting(algorithm) {
  const input = document.getElementById("arrayInput").value.trim();

  if (!input) {
    alert("Please enter an array.");
    return;
  }

  const array = input.split(",").map((x) => Number(x.trim()));
  drawBars({ array, compare: [] }); // initial state

  try {
    const response = await fetch("http://localhost:5000/sort", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ algorithm, array }),
    });

    const data = await response.json();

    // Extract the steps array from the object
    const steps = data.steps;

    if (!steps || !Array.isArray(steps) || steps.length === 0) {
      throw new Error("Server returned no steps.");
    }

    if (algorithm.toLowerCase().includes("merge")) {
      await animateMergeSort(steps);
    } else {
      await animateSteps(steps);
    }
  } catch (err) {
    console.error("Sorting error:", err);
    alert("Sorting error: " + err.message);
  }
}

// ---------- BUBBLE SORT ANIMATION ----------
function drawBars(step) {
  const container = document.getElementById("barsContainer");
  container.innerHTML = "";

  const arr = step.array || step;
  const compare = step.compare || [];

  arr.forEach((value, index) => {
    const box = document.createElement("div");
    box.classList.add("square-box");
    box.textContent = value;

    if (compare.includes(index)) {
      box.classList.add("highlight");
      const arrow = document.createElement("div");
      arrow.classList.add("arrow");
      arrow.textContent = "↑";
      box.appendChild(arrow);
    }

    container.appendChild(box);
  });
}

async function animateSteps(steps) {
  const container = document.getElementById("barsContainer");

  // 1. Initial Render
  if (steps.length > 0) {
    container.innerHTML = "";
    steps[0].array.forEach((num) => container.appendChild(createBox(num)));
  }

  for (let i = 0; i < steps.length; i++) {
    const step = steps[i];
    const prevStep = i > 0 ? steps[i - 1] : null;

    const boxes = container.children;
    const compare = step.compare || [];

    // Check if this step is a "Swap"
    // (If the array changed compared to the previous step, it's a swap)
    let isSwap = false;
    if (prevStep) {
      const currJson = JSON.stringify(step.array);
      const prevJson = JSON.stringify(prevStep.array);
      if (currJson !== prevJson) {
        isSwap = true;
      }
    }

    // Update the DOM
    step.array.forEach((num, idx) => {
      const box = boxes[idx];
      if (!box) return;

      // Update number
      box.textContent = num;

      // Reset classes
      box.className = "square-box";

      // Apply Highlights
      if (compare.includes(idx)) {
        if (isSwap) {
          box.classList.add("swapping"); // Purple (Action)
        } else {
          box.classList.add("compare"); // Red (Comparing)
        }
      }
    });

    await new Promise((resolve) => setTimeout(resolve, currentDelay));
  }

  // Final Success Animation: Turn everything Green at the end

  // Wave effect
  const allBoxes = document.querySelectorAll(".square-box");
  for (const box of allBoxes) {
    // 1. Force remove the "compare" (red) and "swapping" (purple) classes
    box.classList.remove("compare", "swapping");

    // 2. Add the "sorted" (green) class
    box.classList.add("sorted");

    // 3. Small delay for the satisfying "wave" effect
    await new Promise((r) => setTimeout(r, 50));
  }
}

// Helper to create the box div
function createBox(num) {
  const box = document.createElement("div");
  box.classList.add("square-box");
  box.textContent = num;
  return box;
}
// ---------- MERGE SORT ANIMATION ----------
// ---------- MERGE SORT ANIMATION (GLOBAL VIEW) ----------
async function animateMergeSort(steps) {
  const container = document.getElementById("barsContainer");

  // Ensure we are working with the single main container
  container.innerHTML = "";

  // Initialize bars based on the first step
  if (steps.length > 0) {
    steps[0].array.forEach((num) => {
      container.appendChild(createBox(num));
    });
  }

  for (let step of steps) {
    const boxes = container.children;
    const { array, range, compare, overwrite } = step;

    // 1. Update numbers and basic highlighting
    array.forEach((num, i) => {
      if (!boxes[i]) return;

      boxes[i].textContent = num;

      // Reset classes
      boxes[i].className = "square-box";

      // Highlight the specific range being worked on (Background dimming effect)
      if (range && range.length === 2) {
        if (i >= range[0] && i <= range[1]) {
          boxes[i].classList.add("range-active");
        } else {
          boxes[i].classList.add("dimmed"); // Optional: fade out inactive bars
        }
      }

      // Highlight comparison (Red)
      if (compare && compare.includes(i)) {
        boxes[i].classList.add("compare");
      }

      // Highlight Overwrite (Green/Success)
      if (overwrite === i) {
        boxes[i].classList.add("overwrite");
      }
    });

    // Speed control
    await new Promise((resolve) => setTimeout(resolve, currentDelay));
  }

  // Clean up: Remove all highlight classes at the end
  const allBoxes = document.getElementById("barsContainer").children;
  for (const box of allBoxes) {
    box.classList.remove("range-active", "dimmed", "overwrite");
    box.className = "square-box sorted"; // Reset to base + sorted
    await new Promise((r) => setTimeout(r, 50));
  }
}
// Helper functions
function createBox(num) {
  const box = document.createElement("div");
  box.classList.add("square-box");
  box.textContent = num;
  return box;
}

function highlightCompare(box) {
  box.style.background = "orange";
  box.style.transform = "scale(1.2)";
}

function animatePlaced(box) {
  box.style.background = "#40c057";
  box.style.transform = "translateY(-10px)";
}

function delay(ms) {
  return new Promise((res) => setTimeout(res, ms));
}
