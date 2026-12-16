
/* =========================================
   SORTIFY - COMPLETE JAVASCRIPT
   C++ BACKEND + SORTING VISUALIZER
   + PERFORMANCE COMPARISON
   + LIVE PERFORMANCE BAR CHART
========================================= */

// =========================================
// 1. DOM ELEMENTS
// =========================================

const barsContainer = document.getElementById("barsContainer");
const arraySize = document.getElementById("arraySize");
const arraySizeValue = document.getElementById("arraySizeValue");
const algorithmSelect = document.getElementById("algorithmSelect");
const speedControl = document.getElementById("speedControl");

const generateBtn = document.getElementById("generateBtn");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

const comparisonCount = document.getElementById("comparisonCount");
const swapCount = document.getElementById("swapCount");
const executionTime = document.getElementById("executionTime");

const performanceComparisons = document.getElementById("performanceComparisons");
const performanceSwaps = document.getElementById("performanceSwaps");
const performanceTime = document.getElementById("performanceTime");

const themeToggle = document.getElementById("themeToggle");
const manualArrayInput = document.getElementById("manualArrayInput");
const useArrayBtn = document.getElementById("useArrayBtn");
const sortedNumbers = document.getElementById("sortedNumbers");
const exploreBtn = document.getElementById("exploreBtn");

const compareAllBtn = document.getElementById("compareAllBtn");
const comparisonTableBody = document.getElementById("comparisonTableBody");
const comparisonStatus = document.getElementById("comparisonStatus");
const bestAlgorithm = document.getElementById("bestAlgorithm");

// =========================================
// 2. GLOBAL VARIABLES
// =========================================

let array = [];
let originalInputArray = [];
let events = [];

let comparisons = 0;
let swaps = 0;

let isSorting = false;
let isPaused = false;
let isComparing = false;
let cancelled = false;

let currentEvent = 0;
let runId = 0;

const BENCHMARK_RUNS = 7;

const algorithmNames = {
    bubble: "Bubble Sort",
    selection: "Selection Sort",
    insertion: "Insertion Sort",
    merge: "Merge Sort",
    quick: "Quick Sort"
};

const algorithms = [
    "bubble",
    "selection",
    "insertion",
    "merge",
    "quick"
];

// =========================================
// 3. MEDIAN CALCULATION
// =========================================

function calculateMedian(times) {
    const sortedTimes = [...times].sort((a, b) => a - b);
    const middle = Math.floor(sortedTimes.length / 2);

    if (sortedTimes.length % 2 !== 0) {
        return sortedTimes[middle];
    }

    return (sortedTimes[middle - 1] + sortedTimes[middle]) / 2;
}

// =========================================
// 4. PERFORMANCE CHART STYLES
// =========================================

function addPerformanceChartStyles() {
    if (document.getElementById("sortifyChartStyles")) return;

    const style = document.createElement("style");
    style.id = "sortifyChartStyles";

    style.textContent = `
        .sortify-chart-card {
            width: 100%;
            margin-top: 24px;
            padding: 24px;
            border-radius: 16px;
            background: var(--card, #151f35);
            border: 1px solid rgba(150, 150, 255, 0.15);
            box-sizing: border-box;
        }

        .sortify-chart-title {
            font-size: 19px;
            font-weight: 700;
            margin: 0 0 6px;
            color: var(--text, #ffffff);
        }

        .sortify-chart-subtitle {
            font-size: 13px;
            margin: 0 0 25px;
            color: var(--muted, #a0a8bd);
        }

        .sortify-chart-row {
            display: grid;
            grid-template-columns: 115px minmax(60px, 1fr) 115px;
            align-items: center;
            gap: 12px;
            margin: 18px 0;
        }

        .sortify-chart-label {
            font-size: 13px;
            font-weight: 600;
            color: var(--text, #ffffff);
        }

        .sortify-chart-track {
            width: 100%;
            height: 17px;
            overflow: hidden;
            border-radius: 20px;
            background: rgba(130, 130, 160, 0.15);
        }

        .sortify-chart-bar {
            height: 100%;
            width: 0;
            border-radius: 20px;
            background: linear-gradient(90deg, #7967ff, #4c9bff);
            transition: width 0.8s ease;
        }

        .sortify-chart-bar.fastest {
            background: linear-gradient(90deg, #14b87a, #35d69a);
        }

        .sortify-chart-value {
            font-size: 12px;
            font-weight: 600;
            text-align: right;
            color: var(--text, #ffffff);
            white-space: nowrap;
        }

        .sortify-chart-legend {
            display: flex;
            flex-wrap: wrap;
            gap: 16px;
            margin-top: 22px;
            font-size: 12px;
            color: var(--muted, #a0a8bd);
        }

        .sortify-legend-item {
            display: flex;
            align-items: center;
            gap: 7px;
        }

        .sortify-legend-dot {
            width: 10px;
            height: 10px;
            border-radius: 50%;
            background: #7967ff;
        }

        .sortify-legend-dot.fastest {
            background: #14b87a;
        }

        .sortify-chart-empty {
            padding: 25px 10px;
            text-align: center;
            color: var(--muted, #a0a8bd);
            font-size: 14px;
        }

        @media (max-width: 600px) {
            .sortify-chart-card {
                padding: 16px;
            }

            .sortify-chart-row {
                grid-template-columns: 85px minmax(45px, 1fr);
                gap: 9px;
            }

            .sortify-chart-value {
                grid-column: 2;
                text-align: left;
                margin-top: -7px;
                font-size: 11px;
            }

            .sortify-chart-label {
                font-size: 12px;
            }

            .sortify-chart-track {
                height: 14px;
            }
        }
    `;

    document.head.appendChild(style);
}

// =========================================
// 5. CREATE CHART CONTAINER
// =========================================

function createPerformanceChart() {
    addPerformanceChartStyles();

    let chartCard = document.getElementById("sortifyPerformanceChart");

    if (chartCard) return chartCard;

    chartCard = document.createElement("div");
    chartCard.id = "sortifyPerformanceChart";
    chartCard.className = "sortify-chart-card";

    chartCard.innerHTML = `
        <h3 class="sortify-chart-title">
            Algorithm Performance Chart
        </h3>

        <p class="sortify-chart-subtitle">
            Execution time comparison of all five sorting algorithms.
            Lower time means faster sorting.
        </p>

        <div id="sortifyChartBars">
            <div class="sortify-chart-empty">
                Run Compare All Algorithms to see the chart.
            </div>
        </div>

        <div class="sortify-chart-legend">
            <div class="sortify-legend-item">
                <span class="sortify-legend-dot"></span>
                Other algorithms
            </div>

            <div class="sortify-legend-item">
                <span class="sortify-legend-dot fastest"></span>
                Fastest algorithm
            </div>
        </div>
    `;

    const comparisonCard =
        comparisonTableBody?.closest(".comparison-card");

    const tableWrapper =
        comparisonTableBody?.closest(".comparison-table-wrapper");

    if (comparisonCard) {
        comparisonCard.appendChild(chartCard);
    } else if (tableWrapper?.parentElement) {
        tableWrapper.parentElement.appendChild(chartCard);
    } else if (comparisonTableBody?.parentElement) {
        comparisonTableBody.parentElement.appendChild(chartCard);
    } else {
        const performanceSection = document.getElementById("performance");

        if (performanceSection) {
            performanceSection.appendChild(chartCard);
        }
    }

    return chartCard;
}

// =========================================
// 6. RENDER PERFORMANCE CHART
// =========================================

function renderPerformanceChart(results, fastestAlgorithm) {
    const chartCard = createPerformanceChart();
    const chartBars = chartCard.querySelector("#sortifyChartBars");

    if (!chartBars || !results.length) return;

    const maxTime = Math.max(...results.map(item => item.time), 0);

    chartBars.innerHTML = "";

    results.forEach(result => {
        const isFastest = result.algorithm === fastestAlgorithm;

        // Relative width, with a visible minimum for very small values.
        const width = maxTime > 0
            ? Math.max((result.time / maxTime) * 100, 2)
            : 2;

        const row = document.createElement("div");
        row.className = "sortify-chart-row";

        const label = document.createElement("div");
        label.className = "sortify-chart-label";
        label.textContent = result.name;

        const track = document.createElement("div");
        track.className = "sortify-chart-track";

        const bar = document.createElement("div");
        bar.className = "sortify-chart-bar";

        if (isFastest) {
            bar.classList.add("fastest");
        }

        bar.style.width = `${width}%`;

        const value = document.createElement("div");
        value.className = "sortify-chart-value";
        value.textContent = `${result.time.toFixed(6)} ms`;

        track.appendChild(bar);

        row.appendChild(label);
        row.appendChild(track);
        row.appendChild(value);

        chartBars.appendChild(row);
    });
}

// =========================================
// 7. CLEAR COMPARISON RESULTS
// =========================================

function clearComparisonResults() {
    if (comparisonTableBody) {
        comparisonTableBody.innerHTML = `
            <tr>
                <td colspan="4">No comparison performed yet.</td>
            </tr>
        `;
    }

    if (comparisonStatus) {
        comparisonStatus.textContent =
            "Generate an array or enter your own numbers, then start comparison.";
    }

    if (bestAlgorithm) {
        bestAlgorithm.textContent = "";
    }

    const chartBars = document.getElementById("sortifyChartBars");

    if (chartBars) {
        chartBars.innerHTML = `
            <div class="sortify-chart-empty">
                Run Compare All Algorithms to see the chart.
            </div>
        `;
    }
}

// =========================================
// 8. GENERATE RANDOM ARRAY
// =========================================

function generateArray() {
    if (isComparing) {
        alert("Please wait until comparison finishes.");
        return;
    }

    if (isSorting) {
        stopSorting();
    }

    const size = Number(arraySize.value);

    array = [];

    for (let i = 0; i < size; i++) {
        array.push(Math.floor(Math.random() * 95) + 5);
    }

    originalInputArray = [...array];

    if (sortedNumbers) {
        sortedNumbers.textContent =
            "Your sorted numbers will appear here.";
    }

    resetStatistics();
    clearComparisonResults();
    renderBars();

    pauseBtn.textContent = "Ⅱ Pause";
    startBtn.disabled = false;
}

// =========================================
// 9. MANUAL NUMBER INPUT
// =========================================

function useManualArray() {
    if (isComparing) {
        alert("Please wait until comparison finishes.");
        return;
    }

    const input = manualArrayInput.value.trim();

    if (!input) {
        alert("Please enter some numbers first!");
        manualArrayInput.focus();
        return;
    }

    const values = input.split(/[\s,]+/).filter(Boolean);
    const newArray = values.map(Number);

    if (newArray.some(value => !Number.isFinite(value))) {
        alert("Invalid input! Please enter numbers only.");
        return;
    }

    if (newArray.length > 100) {
        alert("Please enter a maximum of 100 numbers.");
        return;
    }

    if (
        newArray.some(
            value => !Number.isInteger(value) || value < 1 || value > 100
        )
    ) {
        alert("Please enter whole numbers between 1 and 100.");
        return;
    }

    if (newArray.length === 0) {
        alert("Please enter at least one number.");
        return;
    }

    if (isSorting) {
        stopSorting();
    }

    array = [...newArray];
    originalInputArray = [...newArray];

    if (arraySize) {
        arraySize.value = Math.min(array.length, Number(arraySize.max));
        arraySizeValue.textContent = `${array.length} Elements`;
    }

    if (sortedNumbers) {
        sortedNumbers.textContent =
            "Your sorted numbers will appear here.";
    }

    resetStatistics();
    clearComparisonResults();
    renderBars();

    pauseBtn.textContent = "Ⅱ Pause";
    startBtn.disabled = false;

    alert("Your numbers have been added successfully!");
}

// =========================================
// 10. RENDER SORTING BARS
// =========================================

function renderBars(active = [], sorted = []) {
    if (!barsContainer) return;

    barsContainer.innerHTML = "";

    const maxValue = Math.max(...array, 1);

    array.forEach((value, index) => {
        const bar = document.createElement("div");

        bar.className = "bar";

        bar.style.height =
            `${Math.max((value / maxValue) * 100, 3)}%`;

        if (sorted.includes(index)) {
            bar.classList.add("sorted");
        }

        if (active.includes(index)) {
            bar.classList.add("comparing");
        }

        bar.title = `Value: ${value}`;

        barsContainer.appendChild(bar);
    });
}

// =========================================
// 11. RESET STATISTICS
// =========================================

function resetStatistics() {
    comparisons = 0;
    swaps = 0;

    events = [];
    currentEvent = 0;

    updateStatistics();
    updateExecutionTime(0);
}

// =========================================
// 12. UPDATE STATISTICS
// =========================================

function updateStatistics() {
    if (comparisonCount) {
        comparisonCount.textContent = comparisons;
    }

    if (swapCount) {
        swapCount.textContent = swaps;
    }

    if (performanceComparisons) {
        performanceComparisons.textContent = comparisons;
    }

    if (performanceSwaps) {
        performanceSwaps.textContent = swaps;
    }
}

function updateExecutionTime(time) {
    const formattedTime = `${Number(time).toFixed(6)} ms`;

    if (executionTime) {
        executionTime.textContent = formattedTime;
    }

    if (performanceTime) {
        performanceTime.textContent = formattedTime;
    }
}

// =========================================
// 13. RECORD ANIMATION EVENTS
// =========================================

function recordEvent(values, active = [], sorted = []) {
    events.push({
        values: [...values],
        active: [...active],
        sorted: [...sorted],
        comparisons,
        swaps
    });
}

// =========================================
// 14. BUBBLE SORT
// =========================================

function bubbleSort(data) {
    const a = [...data];
    const sorted = [];

    for (let i = 0; i < a.length - 1; i++) {
        for (let j = 0; j < a.length - i - 1; j++) {
            comparisons++;

            recordEvent(a, [j, j + 1], sorted);

            if (a[j] > a[j + 1]) {
                [a[j], a[j + 1]] = [a[j + 1], a[j]];

                swaps++;

                recordEvent(a, [j, j + 1], sorted);
            }
        }

        sorted.push(a.length - 1 - i);
    }

    recordEvent(a, [], a.map((_, i) => i));
}

// =========================================
// 15. SELECTION SORT
// =========================================

function selectionSort(data) {
    const a = [...data];
    const sorted = [];

    for (let i = 0; i < a.length - 1; i++) {
        let min = i;

        for (let j = i + 1; j < a.length; j++) {
            comparisons++;

            recordEvent(a, [min, j], sorted);

            if (a[j] < a[min]) {
                min = j;
            }
        }

        if (min !== i) {
            [a[i], a[min]] = [a[min], a[i]];

            swaps++;

            recordEvent(a, [i, min], sorted);
        }

        sorted.push(i);
    }

    recordEvent(a, [], a.map((_, i) => i));
}

// =========================================
// 16. INSERTION SORT
// =========================================

function insertionSort(data) {
    const a = [...data];

    for (let i = 1; i < a.length; i++) {
        let key = a[i];
        let j = i - 1;

        while (j >= 0) {
            comparisons++;

            recordEvent(a, [j, j + 1]);

            if (a[j] > key) {
                a[j + 1] = a[j];

                swaps++;

                recordEvent(a, [j, j + 1]);

                j--;
            } else {
                break;
            }
        }

        a[j + 1] = key;

        recordEvent(a, [j + 1]);
    }

    recordEvent(a, [], a.map((_, i) => i));
}

// =========================================
// 17. MERGE SORT
// =========================================

function mergeSort(data) {
    const a = [...data];

    function merge(left, mid, right) {
        const L = a.slice(left, mid + 1);
        const R = a.slice(mid + 1, right + 1);

        let i = 0;
        let j = 0;
        let k = left;

        while (i < L.length && j < R.length) {
            comparisons++;

            recordEvent(a, [left + i, mid + 1 + j]);

            if (L[i] <= R[j]) {
                a[k++] = L[i++];
            } else {
                a[k++] = R[j++];
            }

            swaps++;

            recordEvent(a, [k - 1]);
        }

        while (i < L.length) {
            a[k++] = L[i++];

            swaps++;

            recordEvent(a, [k - 1]);
        }

        while (j < R.length) {
            a[k++] = R[j++];

            swaps++;

            recordEvent(a, [k - 1]);
        }
    }

    function divide(left, right) {
        if (left >= right) return;

        const mid = Math.floor((left + right) / 2);

        divide(left, mid);
        divide(mid + 1, right);

        merge(left, mid, right);
    }

    divide(0, a.length - 1);

    recordEvent(a, [], a.map((_, i) => i));
}

// =========================================
// 18. QUICK SORT
// =========================================

function quickSort(data) {
    const a = [...data];

    function partition(low, high) {
        const pivot = a[high];

        let i = low - 1;

        for (let j = low; j < high; j++) {
            comparisons++;

            recordEvent(a, [j, high]);

            if (a[j] < pivot) {
                i++;

                if (i !== j) {
                    [a[i], a[j]] = [a[j], a[i]];

                    swaps++;

                    recordEvent(a, [i, j]);
                }
            }
        }

        if (i + 1 !== high) {
            [a[i + 1], a[high]] = [a[high], a[i + 1]];

            swaps++;

            recordEvent(a, [i + 1, high]);
        }

        return i + 1;
    }

    function sort(low, high) {
        if (low < high) {
            const pi = partition(low, high);

            sort(low, pi - 1);
            sort(pi + 1, high);
        }
    }

    sort(0, a.length - 1);

    recordEvent(a, [], a.map((_, i) => i));
}

// =========================================
// 19. SPEED CONTROL
// =========================================

function getSpeed() {
    switch (speedControl.value) {
        case "slow":
            return 500;

        case "fast":
            return 40;

        default:
            return 150;
    }
}

function wait(ms) {
    return new Promise(resolve => {
        setTimeout(resolve, ms);
    });
}

// =========================================
// 20. PAUSE / RESUME
// =========================================

async function waitWhilePaused(id) {
    while (isPaused && !cancelled && id === runId) {
        await wait(100);
    }
}

// =========================================
// 21. STOP SORTING
// =========================================

function stopSorting() {
    cancelled = true;
    isPaused = false;
    isSorting = false;

    runId++;

    if (pauseBtn) {
        pauseBtn.textContent = "Ⅱ Pause";
    }

    if (startBtn) {
        startBtn.disabled = false;
    }
}

// =========================================
// 22. C++ BACKEND CONNECTION
// =========================================

async function sortUsingBackend(inputArray, algorithm) {
    const response = await fetch(
        "http://localhost:3000/api/sort",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                array: inputArray,
                algorithm: algorithm
            })
        }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(
            result.message || result.error || "Backend sorting failed."
        );
    }

    return result;
}

// =========================================
// 23. BENCHMARK BACKEND 7 TIMES
// =========================================

async function benchmarkBackend(inputArray, algorithm) {
    const times = [];
    let finalResult = null;

    const expected = [...inputArray].sort((a, b) => a - b);

    for (let i = 0; i < BENCHMARK_RUNS; i++) {
        const result = await sortUsingBackend(
            inputArray,
            algorithm
        );

        const isCorrect =
            Array.isArray(result.sortedArray) &&
            result.sortedArray.length === expected.length &&
            result.sortedArray.every(
                (value, index) => value === expected[index]
            );

        if (!isCorrect) {
            throw new Error(
                algorithmNames[algorithm] + " returned an incorrect result."
            );
        }

        times.push(Number(result.executionTime));
        finalResult = result;
    }

    return {
        result: finalResult,
        medianTime: calculateMedian(times),
        allTimes: times
    };
}

// =========================================
// 24. GET ALGORITHM STATISTICS
// =========================================

function getAlgorithmStats(inputArray, algorithm) {
    const oldComparisons = comparisons;
    const oldSwaps = swaps;
    const oldEvents = events;

    comparisons = 0;
    swaps = 0;
    events = [];

    try {
        switch (algorithm) {
            case "bubble":
                bubbleSort(inputArray);
                break;

            case "selection":
                selectionSort(inputArray);
                break;

            case "insertion":
                insertionSort(inputArray);
                break;

            case "merge":
                mergeSort(inputArray);
                break;

            case "quick":
                quickSort(inputArray);
                break;

            default:
                throw new Error("Invalid algorithm.");
        }

        return {
            comparisons: comparisons,
            operations: swaps
        };

    } finally {
        comparisons = oldComparisons;
        swaps = oldSwaps;
        events = oldEvents;
    }
}

// =========================================
// 25. PERFORMANCE COMPARISON
// =========================================

async function compareAllAlgorithms() {
    if (isSorting) {
        alert("Please wait until current sorting finishes.");
        return;
    }

    if (isComparing) return;

    if (!originalInputArray.length) {
        alert("Please generate an array first.");
        return;
    }

    const inputArray = [...originalInputArray];

    isComparing = true;

    if (compareAllBtn) {
        compareAllBtn.disabled = true;
        compareAllBtn.textContent = "Comparing...";
    }

    if (comparisonStatus) {
        comparisonStatus.textContent =
            "Testing all algorithms 7 times. Please wait...";
    }

    if (comparisonTableBody) {
        comparisonTableBody.innerHTML = `
            <tr>
                <td colspan="4">Please wait, comparison is running...</td>
            </tr>
        `;
    }

    if (bestAlgorithm) {
        bestAlgorithm.textContent = "";
    }

    const chartBars = document.getElementById("sortifyChartBars");

    if (chartBars) {
        chartBars.innerHTML = `
            <div class="sortify-chart-empty">
                Performance chart is being prepared...
            </div>
        `;
    }

    const results = [];

    try {
        for (const algorithm of algorithms) {
            const stats = getAlgorithmStats(
                inputArray,
                algorithm
            );

            const benchmark = await benchmarkBackend(
                inputArray,
                algorithm
            );

            results.push({
                algorithm,
                name: algorithmNames[algorithm],
                comparisons: stats.comparisons,
                operations: stats.operations,
                time: benchmark.medianTime
            });
        }

        // Find fastest median time
        const fastest = results.reduce((best, current) => {
            return current.time < best.time ? current : best;
        });

        // Display comparison table
        if (comparisonTableBody) {
            comparisonTableBody.innerHTML = "";

            results.forEach(result => {
                const row = document.createElement("tr");

                if (result.algorithm === fastest.algorithm) {
                    row.classList.add("best-row");
                }

                const nameCell = document.createElement("td");
                nameCell.textContent = result.name;

                const comparisonsCell = document.createElement("td");
                comparisonsCell.textContent = result.comparisons;

                const operationsCell = document.createElement("td");
                operationsCell.textContent = result.operations;

                const timeCell = document.createElement("td");
                timeCell.textContent = `${result.time.toFixed(6)} ms`;

                row.appendChild(nameCell);
                row.appendChild(comparisonsCell);
                row.appendChild(operationsCell);
                row.appendChild(timeCell);

                comparisonTableBody.appendChild(row);
            });
        }

        // Show fastest algorithm
        if (bestAlgorithm) {
            bestAlgorithm.textContent =
                `Fastest in this test: ${fastest.name} (${fastest.time.toFixed(6)} ms).`;
        }

        // Render graphical comparison chart
        renderPerformanceChart(results, fastest.algorithm);

        if (comparisonStatus) {
            comparisonStatus.textContent =
                `Comparison completed. Each algorithm was tested ${BENCHMARK_RUNS} times using the same original array.`;
        }

        console.log("Performance Comparison:", results);

    } catch (error) {
        console.error("Comparison Error:", error);

        if (comparisonStatus) {
            comparisonStatus.textContent =
                "Comparison failed: " + error.message;
        }

        if (comparisonTableBody) {
            comparisonTableBody.innerHTML = `
                <tr>
                    <td colspan="4">Comparison failed. Please try again.</td>
                </tr>
            `;
        }

        if (bestAlgorithm) {
            bestAlgorithm.textContent = "";
        }

        alert(
            "Comparison Error: " + error.message +
            "\n\nPlease check whether your backend server is running."
        );

    } finally {
        isComparing = false;

        if (compareAllBtn) {
            compareAllBtn.disabled = false;
            compareAllBtn.textContent = "Compare All Algorithms";
        }
    }
}

if (compareAllBtn) {
    compareAllBtn.addEventListener("click", compareAllAlgorithms);
}

// =========================================
// 26. START SORTING
// =========================================

async function startSorting() {
    if (isSorting || isComparing) return;

    if (!originalInputArray.length) {
        generateArray();
    }

    if (!originalInputArray.every(Number.isInteger)) {
        alert("Please use whole numbers for sorting.");
        return;
    }

    isSorting = true;
    isPaused = false;
    cancelled = false;

    const id = ++runId;

    const inputForSorting = [...originalInputArray];

    array = [...inputForSorting];

    comparisons = 0;
    swaps = 0;

    events = [];
    currentEvent = 0;

    updateStatistics();
    updateExecutionTime(0);

    if (sortedNumbers) {
        sortedNumbers.textContent =
            "Connecting to C++ backend...";
    }

    startBtn.disabled = true;
    pauseBtn.textContent = "Ⅱ Pause";

    const algorithm = algorithmSelect.value;

    try {
        const benchmark = await benchmarkBackend(
            inputForSorting,
            algorithm
        );

        const backendResult = benchmark.result;
        const stableExecutionTime = benchmark.medianTime;

        if (cancelled || id !== runId) return;

        switch (algorithm) {
            case "bubble":
                bubbleSort(inputForSorting);
                break;

            case "selection":
                selectionSort(inputForSorting);
                break;

            case "insertion":
                insertionSort(inputForSorting);
                break;

            case "merge":
                mergeSort(inputForSorting);
                break;

            case "quick":
                quickSort(inputForSorting);
                break;

            default:
                throw new Error("Invalid algorithm.");
        }

        // Play animation
        for (let i = 0; i < events.length; i++) {
            if (cancelled || id !== runId) return;

            await waitWhilePaused(id);

            if (cancelled || id !== runId) return;

            const event = events[i];

            array = [...event.values];

            comparisons = event.comparisons;
            swaps = event.swaps;

            renderBars(event.active, event.sorted);
            updateStatistics();

            currentEvent = i;

            await wait(getSpeed());
        }

        if (cancelled || id !== runId) return;

        // Verify C++ and JavaScript results
        const frontendResult = [...array];
        const cppResult = backendResult.sortedArray;

        const resultsMatch =
            frontendResult.length === cppResult.length &&
            frontendResult.every(
                (value, index) => value === cppResult[index]
            );

        if (!resultsMatch) {
            throw new Error(
                "C++ and JavaScript results do not match."
            );
        }

        array = [...cppResult];

        renderBars([], array.map((_, i) => i));

        if (sortedNumbers) {
            sortedNumbers.textContent = array.join(", ");
        }

        if (events.length > 0) {
            const finalEvent = events[events.length - 1];

            comparisons = finalEvent.comparisons;
            swaps = finalEvent.swaps;
        }

        updateStatistics();
        updateExecutionTime(stableExecutionTime);

        console.log("C++ Backend Result:", backendResult);
        console.log("All benchmark times:", benchmark.allTimes);
        console.log("Median execution time:", stableExecutionTime);

        isSorting = false;
        startBtn.disabled = false;
        pauseBtn.textContent = "Ⅱ Pause";

        alert("Sorting completed successfully using C++ backend!");

    } catch (error) {
        if (cancelled || id !== runId) return;

        console.error("Sorting Error:", error);

        alert(
            "Sorting Error: " + error.message +
            "\n\nPlease check whether your backend server is running."
        );

        isSorting = false;
        isPaused = false;

        startBtn.disabled = false;
        pauseBtn.textContent = "Ⅱ Pause";

        array = [...inputForSorting];

        renderBars();

        if (sortedNumbers) {
            sortedNumbers.textContent =
                "Sorting failed. Please try again.";
        }
    }
}

// =========================================
// 27. PAUSE AND RESUME
// =========================================

function togglePause() {
    if (!isSorting) return;

    isPaused = !isPaused;

    pauseBtn.textContent =
        isPaused ? "▶ Resume" : "Ⅱ Pause";
}

// =========================================
// 28. RESET
// =========================================

function resetSorting() {
    if (isComparing) {
        alert("Please wait until comparison finishes.");
        return;
    }

    stopSorting();

    comparisons = 0;
    swaps = 0;

    events = [];
    currentEvent = 0;

    updateStatistics();
    updateExecutionTime(0);

    if (sortedNumbers) {
        sortedNumbers.textContent =
            "Your sorted numbers will appear here.";
    }

    array = [...originalInputArray];

    renderBars();
}

// =========================================
// 29. LIGHT / DARK MODE
// =========================================

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("light-mode");

        themeToggle.textContent =
            document.body.classList.contains("light-mode")
                ? "☀"
                : "☾";
    });
}

// =========================================
// 30. BUTTON EVENTS
// =========================================

if (generateBtn) {
    generateBtn.addEventListener("click", generateArray);
}

if (startBtn) {
    startBtn.addEventListener("click", startSorting);
}

if (pauseBtn) {
    pauseBtn.addEventListener("click", togglePause);
}

if (resetBtn) {
    resetBtn.addEventListener("click", resetSorting);
}

if (arraySize) {
    arraySize.addEventListener("input", () => {
        if (isComparing) return;

        arraySizeValue.textContent =
            `${arraySize.value} Elements`;

        generateArray();
    });
}

if (useArrayBtn) {
    useArrayBtn.addEventListener("click", useManualArray);
}

if (manualArrayInput) {
    manualArrayInput.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            useManualArray();
        }
    });
}

// =========================================
// 31. EXPLORE VISUALIZER
// =========================================

if (exploreBtn) {
    exploreBtn.addEventListener("click", () => {
        document.getElementById("visualizer").scrollIntoView({
            behavior: "smooth"
        });
    });
}

// =========================================
// 32. INITIALIZE WEBSITE
// =========================================

generateArray();
createPerformanceChart();

console.log("Sortify initialized successfully!");

// =========================================
// 33. SIDEBAR ACTIVE LINK ON SCROLL
// =========================================

const sections = document.querySelectorAll(
    "#dashboard, #visualizer, #performance, #algorithms"
);

const navLinks = document.querySelectorAll(".nav-link");

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => {
                    link.classList.remove("active");

                    if (
                        link.getAttribute("href") ===
                        "#" + entry.target.id
                    ) {
                        link.classList.add("active");
                    }
                });
            }
        });
    }, {
        rootMargin: "-20% 0px -60% 0px"
    });

    sections.forEach(section => {
        observer.observe(section);
    });
}
