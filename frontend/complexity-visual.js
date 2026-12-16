
/* =========================================
   SORTIFY - INTERACTIVE BIG O VISUALIZER
========================================= */

(function () {
    "use strict";

    const algorithmSelect = document.getElementById("algorithmSelect");
    const arraySize = document.getElementById("arraySize");
    const complexityGrid = document.querySelector(".complexity-grid");

    if (!complexityGrid) return;

    // =====================================
    // COMPLEXITY DATA
    // =====================================

    const algorithms = {
        bubble: {
            name: "Bubble Sort",
            best: "O(n²)",
            average: "O(n²)",
            worst: "O(n²)",
            space: "O(1)",
            explanation: "Bubble Sort repeatedly compares adjacent elements. Its number of comparisons grows quadratically with the input size."
        },

        selection: {
            name: "Selection Sort",
            best: "O(n²)",
            average: "O(n²)",
            worst: "O(n²)",
            space: "O(1)",
            explanation: "Selection Sort searches the remaining unsorted section for the minimum element on every pass."
        },

        insertion: {
            name: "Insertion Sort",
            best: "O(n)",
            average: "O(n²)",
            worst: "O(n²)",
            space: "O(1)",
            explanation: "Insertion Sort is efficient when the array is already sorted, but can require many shifts for reversed input."
        },

        merge: {
            name: "Merge Sort",
            best: "O(n log n)",
            average: "O(n log n)",
            worst: "O(n log n)",
            space: "O(n)",
            explanation: "Merge Sort divides the array into smaller parts and merges them. Its time complexity remains O(n log n) in all cases."
        },

        quick: {
            name: "Quick Sort",
            best: "O(n log n)",
            average: "O(n log n)",
            worst: "O(n²)",
            space: "O(log n) average",
            explanation: "Quick Sort partitions the array around a pivot. Its performance depends on how balanced the partitions are."
        }
    };

    // =====================================
    // CREATE VISUALIZER SECTION
    // =====================================

    const visualizer = document.createElement("div");
    visualizer.id = "bigOVisualizer";

    visualizer.innerHTML = `
        <div class="bigO-heading">
            <div>
                <span class="bigO-eyebrow">COMPLEXITY ANALYTICS</span>
                <h3>Interactive Big O Visualizer</h3>
                <p>
                    Explore how algorithm growth changes as input size increases.
                </p>
            </div>
            <span class="bigO-badge">BIG O ANALYSIS</span>
        </div>

        <div class="bigO-controls">
            <div>
                <label for="bigOSize">Input Size (n)</label>
                <strong id="bigOSizeValue">20</strong>
            </div>

            <input
                type="range"
                id="bigOSize"
                min="5"
                max="50"
                value="20"
            >

            <p>Move the slider to see how complexity grows.</p>
        </div>

        <div class="bigO-chart-card">
            <div class="bigO-chart-heading">
                <div>
                    <h4>Time Complexity Growth</h4>
                    <p>Growth comparison of common Big O classes</p>
                </div>
            </div>

            <div class="bigO-chart-scroll">
                <svg
                    id="bigOChart"
                    viewBox="0 0 720 330"
                    role="img"
                    aria-label="Graph comparing constant, logarithmic, linear, linearithmic and quadratic complexity"
                ></svg>
            </div>

            <div class="bigO-legend">
                <span><i class="bigO-key key-constant"></i> O(1)</span>
                <span><i class="bigO-key key-log"></i> O(log n)</span>
                <span><i class="bigO-key key-linear"></i> O(n)</span>
                <span><i class="bigO-key key-linearithmic"></i> O(n log n)</span>
                <span><i class="bigO-key key-quadratic"></i> O(n²)</span>
            </div>
        </div>

        <div class="bigO-info-grid">
            <div class="bigO-info-card">
                <span>SELECTED ALGORITHM</span>
                <h4 id="bigOAlgorithmName">Bubble Sort</h4>
                <p id="bigOExplanation"></p>
            </div>

            <div class="bigO-info-card">
                <span>BEST CASE</span>
                <h4 id="bigOBest">O(n²)</h4>
                <p>Most favorable input condition.</p>
            </div>

            <div class="bigO-info-card">
                <span>AVERAGE CASE</span>
                <h4 id="bigOAverage">O(n²)</h4>
                <p>Expected performance for typical input.</p>
            </div>

            <div class="bigO-info-card">
                <span>WORST CASE</span>
                <h4 id="bigOWorst">O(n²)</h4>
                <p>Most demanding input condition.</p>
            </div>

            <div class="bigO-info-card">
                <span>SPACE COMPLEXITY</span>
                <h4 id="bigOSpace">O(1)</h4>
                <p>Additional memory required by the algorithm.</p>
            </div>
        </div>

        <div class="bigO-note">
            <strong>How to read this graph?</strong>
            <p>
                A flatter curve means slower growth in resource usage.
                A steeper curve means the algorithm may require
                significantly more work as the input gets larger.
                The graph shows conceptual growth, not actual execution time.
            </p>
        </div>
    `;

    const guide = document.querySelector(".complexity-guide");

    if (guide) {
        guide.insertAdjacentElement("beforebegin", visualizer);
    } else {
        complexityGrid.insertAdjacentElement("afterend", visualizer);
    }

    // =====================================
    // STYLES
    // =====================================

    const style = document.createElement("style");

    style.textContent = `
        #bigOVisualizer {
            margin-top: 28px;
            padding: 27px;
            border-radius: 19px;
            border: 1px solid rgba(151,130,255,.18);
            background:
                radial-gradient(circle at 100% 0%,
                rgba(121,103,255,.13), transparent 40%),
                var(--card, #151f35);
            color: var(--text, #fff);
        }

        .bigO-heading {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            gap: 15px;
            margin-bottom: 25px;
        }

        .bigO-eyebrow {
            color: #a99aff;
            font-size: 10px;
            font-weight: 800;
            letter-spacing: 1.5px;
        }

        .bigO-heading h3 {
            font-size: 19px;
            margin: 8px 0;
        }

        .bigO-heading p,
        .bigO-chart-heading p {
            color: var(--muted);
            font-size: 11px;
            line-height: 1.8;
        }

        .bigO-badge {
            padding: 8px 12px;
            border-radius: 9px;
            background: rgba(121,103,255,.15);
            color: #b8adff;
            font-size: 10px;
            font-weight: 800;
            white-space: nowrap;
        }

        .bigO-controls {
            padding: 18px;
            margin-bottom: 20px;
            background: rgba(121,103,255,.07);
            border: 1px solid rgba(121,103,255,.15);
            border-radius: 12px;
        }

        .bigO-controls > div {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 12px;
        }

        .bigO-controls label {
            font-size: 12px;
            font-weight: 700;
        }

        .bigO-controls strong {
            color: #a99aff;
            font-size: 14px;
        }

        .bigO-controls input {
            width: 100%;
            accent-color: #8875ff;
            cursor: pointer;
        }

        .bigO-controls p {
            color: var(--muted);
            font-size: 10px;
            margin-top: 9px;
        }

        .bigO-chart-card {
            padding: 20px;
            background: rgba(5,10,25,.28);
            border: 1px solid var(--border);
            border-radius: 14px;
        }

        .bigO-chart-heading h4 {
            font-size: 13px;
            margin-bottom: 6px;
        }

        .bigO-chart-scroll {
            width: 100%;
            overflow-x: auto;
            margin-top: 15px;
        }

        #bigOChart {
            display: block;
            width: 100%;
            min-width: 500px;
            height: auto;
        }

        #bigOChart .grid-line {
            stroke: rgba(150,160,190,.15);
            stroke-width: 1;
        }

        #bigOChart .axis-label {
            fill: #929bb4;
            font-size: 11px;
        }

        #bigOChart .curve {
            fill: none;
            stroke-width: 3;
            stroke-linecap: round;
            stroke-linejoin: round;
        }

        #bigOChart .curve-point {
            stroke: #151f35;
            stroke-width: 2;
        }

        .bigO-legend {
            display: flex;
            flex-wrap: wrap;
            gap: 15px;
            margin-top: 17px;
        }

        .bigO-legend span {
            display: flex;
            align-items: center;
            gap: 7px;
            color: var(--muted);
            font-size: 10px;
        }

        .bigO-key {
            width: 9px;
            height: 9px;
            border-radius: 50%;
        }

        .key-constant { background: #35d6a0; }
        .key-log { background: #54a5ff; }
        .key-linear { background: #b39aff; }
        .key-linearithmic { background: #ffad65; }
        .key-quadratic { background: #ff668b; }

        .bigO-info-grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0,1fr));
            gap: 13px;
            margin-top: 20px;
        }

        .bigO-info-card {
            padding: 18px;
            border-radius: 12px;
            background: rgba(121,103,255,.07);
            border: 1px solid rgba(121,103,255,.13);
        }

        .bigO-info-card span {
            color: var(--muted);
            font-size: 9px;
            font-weight: 800;
            letter-spacing: .8px;
        }

        .bigO-info-card h4 {
            color: #b8adff;
            font-size: 18px;
            margin: 10px 0;
        }

        .bigO-info-card p {
            color: var(--muted);
            font-size: 10px;
            line-height: 1.8;
        }

        .bigO-info-card:first-child h4 {
            font-size: 15px;
            color: var(--text);
        }

        .bigO-note {
            margin-top: 20px;
            padding: 18px;
            background: rgba(53,214,160,.06);
            border: 1px solid rgba(53,214,160,.15);
            border-radius: 12px;
        }

        .bigO-note strong {
            color: #54d9ae;
            font-size: 12px;
        }

        .bigO-note p {
            margin-top: 8px;
            color: var(--muted);
            font-size: 11px;
            line-height: 1.9;
        }

        body.light-mode #bigOVisualizer {
            background: #fff;
            border-color: rgba(121,103,255,.15);
            box-shadow: 0 8px 25px rgba(24,38,75,.05);
        }

        body.light-mode .bigO-chart-card {
            background: #f8f9ff;
        }

        body.light-mode #bigOChart .curve-point {
            stroke: #f8f9ff;
        }

        body.light-mode .bigO-info-card {
            background: #f6f5ff;
        }

        body.light-mode .bigO-info-card h4 {
            color: #5945b7;
        }

        body.light-mode .bigO-note {
            background: #effaf5;
        }

        @media(max-width: 760px) {
            #bigOVisualizer {
                padding: 19px;
            }

            .bigO-info-grid {
                grid-template-columns: repeat(2,minmax(0,1fr));
            }
        }

        @media(max-width: 480px) {
            .bigO-heading {
                flex-direction: column;
            }

            .bigO-info-grid {
                grid-template-columns: 1fr;
            }

            .bigO-chart-card {
                padding: 12px;
            }
        }
    `;

    document.head.appendChild(style);

    // =====================================
    // DRAW GRAPH
    // =====================================

    const chart = document.getElementById("bigOChart");
    const sizeSlider = document.getElementById("bigOSize");
    const sizeValue = document.getElementById("bigOSizeValue");

    const chartWidth = 720;
    const chartHeight = 330;

    const left = 58;
    const right = 690;
    const top = 20;
    const bottom = 270;

    const maxN = 50;
    const maxY = maxN * maxN;

    const curves = [
        {
            label: "O(1)",
            color: "#35d6a0",
            fn: n => 1
        },
        {
            label: "O(log n)",
            color: "#54a5ff",
            fn: n => Math.log2(n + 1)
        },
        {
            label: "O(n)",
            color: "#b39aff",
            fn: n => n
        },
        {
            label: "O(n log n)",
            color: "#ffad65",
            fn: n => n * Math.log2(n + 1)
        },
        {
            label: "O(n²)",
            color: "#ff668b",
            fn: n => n * n
        }
    ];

    function drawGraph(selectedN) {
        const x = n => left + (n / maxN) * (right - left);
        const y = value =>
            bottom - (value / maxY) * (bottom - top);

        let svg = "";

        // Horizontal grid lines
        for (let i = 0; i <= 5; i++) {
            const gy = top + i * ((bottom - top) / 5);

            svg += `
                <line
                    class="grid-line"
                    x1="${left}"
                    y1="${gy}"
                    x2="${right}"
                    y2="${gy}"
                />
            `;
        }

        // Vertical grid lines
        for (let i = 0; i <= 5; i++) {
            const gx = left + i * ((right - left) / 5);

            svg += `
                <line
                    class="grid-line"
                    x1="${gx}"
                    y1="${top}"
                    x2="${gx}"
                    y2="${bottom}"
                />
            `;
        }

        // Axes
        svg += `
            <line x1="${left}" y1="${top}" x2="${left}" y2="${bottom}"
                stroke="#929bb4" stroke-width="1.5"/>
            <line x1="${left}" y1="${bottom}" x2="${right}" y2="${bottom}"
                stroke="#929bb4" stroke-width="1.5"/>

            <text class="axis-label" x="${left}" y="310">0</text>
            <text class="axis-label" x="${right}" y="310" text-anchor="end">50</text>
            <text class="axis-label" x="375" y="330" text-anchor="middle">Input Size (n)</text>
            <text class="axis-label" x="15" y="15">Growth</text>
        `;

        // Curves
        curves.forEach(curve => {
            let points = [];

            for (let n = 1; n <= maxN; n++) {
                points.push(`${x(n)},${y(curve.fn(n))}`);
            }

            svg += `
                <polyline
                    class="curve"
                    points="${points.join(" ")}"
                    stroke="${curve.color}"
                />
            `;

            const pointX = x(selectedN);
            const pointY = y(curve.fn(selectedN));

            svg += `
                <circle
                    class="curve-point"
                    cx="${pointX}"
                    cy="${pointY}"
                    r="5"
                    fill="${curve.color}"
                />
            `;
        });

        // Selected input marker
        const selectedX = x(selectedN);

        svg += `
            <line
                x1="${selectedX}"
                y1="${top}"
                x2="${selectedX}"
                y2="${bottom}"
                stroke="#ffffff"
                stroke-width="1"
                stroke-dasharray="5 5"
                opacity=".45"
            />
            <text
                x="${selectedX}"
                y="290"
                text-anchor="middle"
                fill="#b8adff"
                font-size="11"
            >n = ${selectedN}</text>
        `;

        chart.innerHTML = svg;
    }

    // =====================================
    // UPDATE SELECTED ALGORITHM
    // =====================================

    function updateAlgorithm() {
        const selected = algorithmSelect
            ? algorithmSelect.value
            : "bubble";

        const data = algorithms[selected] || algorithms.bubble;

        document.getElementById("bigOAlgorithmName").textContent = data.name;
        document.getElementById("bigOExplanation").textContent = data.explanation;

        document.getElementById("bigOBest").textContent = data.best;
        document.getElementById("bigOAverage").textContent = data.average;
        document.getElementById("bigOWorst").textContent = data.worst;
        document.getElementById("bigOSpace").textContent = data.space;
    }

    // =====================================
    // SLIDER EVENTS
    // =====================================

    function updateGraph() {
        const value = Number(sizeSlider.value);

        sizeValue.textContent = value;
        drawGraph(value);
    }

    sizeSlider.addEventListener("input", updateGraph);

    if (arraySize) {
        arraySize.addEventListener("input", () => {
            sizeSlider.value = arraySize.value;
            updateGraph();
        });
    }

    if (algorithmSelect) {
        algorithmSelect.addEventListener("change", updateAlgorithm);
    }

    // =====================================
    // INITIALIZE
    // =====================================

    if (arraySize) {
        sizeSlider.value = arraySize.value;
    }

    updateGraph();
    updateAlgorithm();

    console.log("Sortify Big O Complexity Visualizer loaded!");

})();
