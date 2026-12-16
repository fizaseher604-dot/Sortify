
(function () {
    "use strict";

    const algorithms = {
        bubble: "Bubble Sort",
        selection: "Selection Sort",
        insertion: "Insertion Sort",
        merge: "Merge Sort",
        quick: "Quick Sort"
    };

    let originalArray = createArray(18);
    let isRunning = false;

    function createArray(size) {
        return Array.from(
            { length: size },
            () => Math.floor(Math.random() * 90) + 10
        );
    }

    function addStyles() {
        if (document.getElementById("raceModeStyles")) return;

        const style = document.createElement("style");
        style.id = "raceModeStyles";

        style.textContent = `
            #raceMode {
                margin: 35px 0;
                padding: 25px;
                border: 1px solid rgba(139, 125, 255, .25);
                border-radius: 22px;
                background: linear-gradient(145deg, #151d35, #10182b);
                color: #f4f5ff;
                box-shadow: 0 15px 40px rgba(0,0,0,.18);
            }

            #raceMode * { box-sizing: border-box; }

            #raceMode .race-heading {
                display: flex;
                justify-content: space-between;
                align-items: center;
                flex-wrap: wrap;
                gap: 12px;
                margin-bottom: 20px;
            }

            #raceMode .race-heading h2 {
                margin: 0 0 7px;
                font-size: 23px;
            }

            #raceMode .race-heading p {
                margin: 0;
                color: #9da9c5;
                font-size: 13px;
            }

            #raceMode .race-tag {
                padding: 8px 13px;
                border-radius: 20px;
                color: #c8c0ff;
                background: rgba(121,103,255,.16);
                font-size: 12px;
                font-weight: 700;
            }

            #raceMode .race-toolbar {
                display: flex;
                flex-wrap: wrap;
                align-items: end;
                gap: 12px;
                padding: 16px;
                margin-bottom: 20px;
                border-radius: 15px;
                background: rgba(8,15,32,.55);
            }

            #raceMode .race-field {
                display: flex;
                flex-direction: column;
                gap: 7px;
                flex: 1;
                min-width: 145px;
            }

            #raceMode .race-field label {
                color: #aab5d0;
                font-size: 12px;
                font-weight: 600;
            }

            #raceMode select,
            #raceMode input {
                width: 100%;
                min-height: 40px;
                padding: 9px 11px;
                border: 1px solid #354263;
                border-radius: 9px;
                outline: none;
                background: #1b2742;
                color: #fff;
            }

            #raceMode input[type="range"] {
                padding: 0;
                accent-color: #8b7dff;
            }

            #raceMode button {
                min-height: 40px;
                padding: 10px 17px;
                border: 0;
                border-radius: 9px;
                background: #7967ff;
                color: white;
                font-weight: 700;
                cursor: pointer;
                transition: .2s;
            }

            #raceMode button:hover { filter: brightness(1.13); }
            #raceMode button:disabled {
                opacity: .45;
                cursor: not-allowed;
            }

            #raceMode .race-reset {
                background: #273653;
            }

            #raceMode .race-track-grid {
                display: grid;
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 18px;
            }

            #raceMode .race-track {
                min-width: 0;
                padding: 17px;
                border: 1px solid #2d3b5c;
                border-radius: 16px;
                background: rgba(10,17,35,.65);
            }

            #raceMode .race-track:first-child {
                border-top: 3px solid #8b7dff;
            }

            #raceMode .race-track:last-child {
                border-top: 3px solid #25c6b7;
            }

            #raceMode .race-track h3 {
                margin: 0 0 14px;
                font-size: 16px;
            }

            #raceMode .race-bars {
                height: 210px;
                display: flex;
                align-items: end;
                justify-content: center;
                gap: 4px;
                padding: 10px 5px 0;
                border-bottom: 1px solid #34415f;
                overflow: hidden;
            }

            #raceMode .race-bar {
                flex: 1;
                min-width: 3px;
                max-width: 25px;
                border-radius: 5px 5px 0 0;
                background: linear-gradient(180deg, #9b8cff, #6353d8);
                transition: height .12s ease, background .12s ease;
                position: relative;
            }

            #raceMode .race-track:last-child .race-bar {
                background: linear-gradient(180deg, #45dfcf, #159d9a);
            }

            #raceMode .race-bar.active {
                background: #ffbd59 !important;
            }

            #raceMode .race-bar.sorted {
                background: #42cf91 !important;
            }

            #raceMode .race-stats {
                display: grid;
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 9px;
                margin-top: 15px;
            }

            #raceMode .race-stat {
                padding: 11px;
                border-radius: 10px;
                background: #1a2741;
            }

            #raceMode .race-stat span {
                display: block;
                color: #9eabc7;
                font-size: 11px;
                margin-bottom: 5px;
            }

            #raceMode .race-stat strong {
                font-size: 17px;
            }

            #raceMode .race-status {
                margin-top: 11px;
                color: #aeb9d2;
                font-size: 12px;
            }

            #raceMode .race-winner {
                margin-top: 20px;
                padding: 17px;
                border: 1px solid rgba(66,207,145,.3);
                border-radius: 13px;
                background: rgba(66,207,145,.08);
                color: #8ce9b8;
                text-align: center;
                font-weight: 700;
            }

            @media (max-width: 700px) {
                #raceMode { padding: 17px; }
                #raceMode .race-track-grid { grid-template-columns: 1fr; }
                #raceMode .race-bars { height: 175px; }
            }
        `;

        document.head.appendChild(style);
    }

    function buildInterface() {
        if (document.getElementById("raceMode")) return;

        const section = document.createElement("section");
        section.id = "raceMode";

        section.innerHTML = `
            <div class="race-heading">
                <div>
                    <h2>🏁 Algorithm Race Mode</h2>
                    <p>Choose two algorithms and watch them sort the same array!</p>
                </div>
                <span class="race-tag">LIVE COMPARISON</span>
            </div>

            <div class="race-toolbar">
                <div class="race-field">
                    <label for="raceAlgorithmA">Algorithm 1</label>
                    <select id="raceAlgorithmA">
                        <option value="bubble">Bubble Sort</option>
                        <option value="selection">Selection Sort</option>
                        <option value="insertion">Insertion Sort</option>
                        <option value="merge">Merge Sort</option>
                        <option value="quick">Quick Sort</option>
                    </select>
                </div>

                <div class="race-field">
                    <label for="raceAlgorithmB">Algorithm 2</label>
                    <select id="raceAlgorithmB">
                        <option value="quick">Quick Sort</option>
                        <option value="merge">Merge Sort</option>
                        <option value="insertion">Insertion Sort</option>
                        <option value="selection">Selection Sort</option>
                        <option value="bubble">Bubble Sort</option>
                    </select>
                </div>

                <div class="race-field">
                    <label for="raceSpeed">Animation Speed</label>
                    <input id="raceSpeed" type="range" min="1" max="100" value="75">
                </div>

                <button id="startRaceBtn">Start Race</button>
                <button id="newRaceArrayBtn" class="race-reset">New Array</button>
                <button id="resetRaceBtn" class="race-reset">Reset</button>
            </div>

            <div class="race-track-grid">
                <div class="race-track">
                    <h3 id="raceTitleA">Bubble Sort</h3>
                    <div class="race-bars" id="raceBarsA"></div>
                    <div class="race-stats">
                        <div class="race-stat">
                            <span>Comparisons</span>
                            <strong id="raceComparisonsA">0</strong>
                        </div>
                        <div class="race-stat">
                            <span>Operations</span>
                            <strong id="raceOperationsA">0</strong>
                        </div>
                    </div>
                    <div class="race-status" id="raceStatusA">Ready to race</div>
                </div>

                <div class="race-track">
                    <h3 id="raceTitleB">Quick Sort</h3>
                    <div class="race-bars" id="raceBarsB"></div>
                    <div class="race-stats">
                        <div class="race-stat">
                            <span>Comparisons</span>
                            <strong id="raceComparisonsB">0</strong>
                        </div>
                        <div class="race-stat">
                            <span>Operations</span>
                            <strong id="raceOperationsB">0</strong>
                        </div>
                    </div>
                    <div class="race-status" id="raceStatusB">Ready to race</div>
                </div>
            </div>

            <div class="race-winner" id="raceWinner">
                Select algorithms and press Start Race!
            </div>
        `;

        const target =
            document.getElementById("bigOVisualizer") ||
            document.querySelector(".complexity-guide") ||
            document.querySelector("main") ||
            document.querySelector(".app-container");

        if (target) {
            target.parentNode.insertBefore(section, target);
        } else {
            document.body.appendChild(section);
        }
    }

    function getElements(side) {
        return {
            bars: document.getElementById("raceBars" + side),
            comparisons: document.getElementById("raceComparisons" + side),
            operations: document.getElementById("raceOperations" + side),
            status: document.getElementById("raceStatus" + side),
            title: document.getElementById("raceTitle" + side)
        };
    }

    function renderBars(side, values, active = [], finished = false) {
        const elements = getElements(side);
        const max = Math.max(...values, 1);

        elements.bars.innerHTML = values.map((value, index) => {
            let className = "race-bar";

            if (finished) {
                className += " sorted";
            } else if (active.includes(index)) {
                className += " active";
            }

            const height = Math.max(5, (value / max) * 100);

            return `
                <div class="${className}"
                     style="height:${height}%"
                     title="${value}">
                </div>
            `;
        }).join("");
    }

    function updateStats(side, comparisons, operations, status) {
        const elements = getElements(side);

        elements.comparisons.textContent = comparisons;
        elements.operations.textContent = operations;
        elements.status.textContent = status;
    }

    function wait() {
        const speed = Number(document.getElementById("raceSpeed").value);
        const delay = 105 - speed;
        return new Promise(resolve => setTimeout(resolve, delay));
    }

    function createRunner(side, algorithm, startingArray, onFinish) {
        const values = [...startingArray];

        let comparisons = 0;
        let operations = 0;

        const elements = getElements(side);
        elements.title.textContent = algorithms[algorithm];

        function refresh(active = []) {
            renderBars(side, values, active);
            updateStats(side, comparisons, operations, "Sorting...");
        }

        async function compare(i, j) {
            comparisons++;
            refresh([i, j]);
            await wait();
            return values[i] - values[j];
        }

        async function swap(i, j) {
            [values[i], values[j]] = [values[j], values[i]];
            operations++;
            refresh([i, j]);
            await wait();
        }

        async function write(index, value) {
            values[index] = value;
            operations++;
            refresh([index]);
            await wait();
        }

        async function bubbleSort() {
            for (let i = 0; i < values.length - 1; i++) {
                for (let j = 0; j < values.length - i - 1; j++) {
                    if (await compare(j, j + 1) > 0) {
                        await swap(j, j + 1);
                    }
                }
            }
        }

        async function selectionSort() {
            for (let i = 0; i < values.length - 1; i++) {
                let min = i;

                for (let j = i + 1; j < values.length; j++) {
                    if (await compare(j, min) < 0) {
                        min = j;
                    }
                }

                if (min !== i) {
                    await swap(i, min);
                }
            }
        }

        async function insertionSort() {
            for (let i = 1; i < values.length; i++) {
                const key = values[i];
                let j = i - 1;

                while (j >= 0) {
                    comparisons++;
                    refresh([j, j + 1]);
                    await wait();

                    if (values[j] <= key) break;

                    await write(j + 1, values[j]);
                    j--;
                }

                await write(j + 1, key);
            }
        }

        async function mergeSort() {
            async function merge(left, middle, right) {
                const leftPart = values.slice(left, middle + 1);
                const rightPart = values.slice(middle + 1, right + 1);

                let i = 0;
                let j = 0;
                let k = left;

                while (i < leftPart.length && j < rightPart.length) {
                    comparisons++;
                    refresh([k]);
                    await wait();

                    if (leftPart[i] <= rightPart[j]) {
                        await write(k++, leftPart[i++]);
                    } else {
                        await write(k++, rightPart[j++]);
                    }
                }

                while (i < leftPart.length) {
                    await write(k++, leftPart[i++]);
                }

                while (j < rightPart.length) {
                    await write(k++, rightPart[j++]);
                }
            }

            async function divide(left, right) {
                if (left >= right) return;

                const middle = Math.floor((left + right) / 2);

                await divide(left, middle);
                await divide(middle + 1, right);
                await merge(left, middle, right);
            }

            await divide(0, values.length - 1);
        }

        async function quickSort() {
            async function partition(low, high) {
                const pivot = values[high];
                let i = low - 1;

                for (let j = low; j < high; j++) {
                    comparisons++;
                    refresh([j, high]);
                    await wait();

                    if (values[j] < pivot) {
                        i++;
                        if (i !== j) await swap(i, j);
                    }
                }

                if (i + 1 !== high) {
                    await swap(i + 1, high);
                }

                return i + 1;
            }

            async function sort(low, high) {
                if (low < high) {
                    const pivotIndex = await partition(low, high);
                    await sort(low, pivotIndex - 1);
                    await sort(pivotIndex + 1, high);
                }
            }

            await sort(0, values.length - 1);
        }

        const sortFunctions = {
            bubble: bubbleSort,
            selection: selectionSort,
            insertion: insertionSort,
            merge: mergeSort,
            quick: quickSort
        };

        return async function run() {
            const startTime = performance.now();

            await sortFunctions[algorithm]();

            const elapsed = performance.now() - startTime;

            renderBars(side, values, [], true);
            updateStats(
                side,
                comparisons,
                operations,
                "Finished!"
            );

            onFinish({
                side,
                algorithm,
                elapsed,
                comparisons,
                operations
            });
        };
    }

    function resetRace() {
        renderBars("A", originalArray);
        renderBars("B", originalArray);

        updateStats("A", 0, 0, "Ready to race");
        updateStats("B", 0, 0, "Ready to race");

        document.getElementById("raceWinner").textContent =
            "Select algorithms and press Start Race!";

        document.getElementById("raceTitleA").textContent =
            algorithms[document.getElementById("raceAlgorithmA").value];

        document.getElementById("raceTitleB").textContent =
            algorithms[document.getElementById("raceAlgorithmB").value];
    }

    async function startRace() {
        if (isRunning) return;

        const algorithmA = document.getElementById("raceAlgorithmA").value;
        const algorithmB = document.getElementById("raceAlgorithmB").value;

        if (algorithmA === algorithmB) {
            document.getElementById("raceWinner").textContent =
                "Please select two different algorithms!";
            return;
        }

        isRunning = true;

        const startButton = document.getElementById("startRaceBtn");
        const newArrayButton = document.getElementById("newRaceArrayBtn");
        const resetButton = document.getElementById("resetRaceBtn");

        startButton.disabled = true;
        newArrayButton.disabled = true;
        resetButton.disabled = true;

        document.getElementById("raceAlgorithmA").disabled = true;
        document.getElementById("raceAlgorithmB").disabled = true;

        document.getElementById("raceWinner").textContent =
            "🏁 The race is running...";

        resetRace();

        const results = [];

        function onFinish(result) {
            results.push(result);
        }

        const runnerA = createRunner(
            "A",
            algorithmA,
            originalArray,
            onFinish
        );

        const runnerB = createRunner(
            "B",
            algorithmB,
            originalArray,
            onFinish
        );

        try {
            await Promise.all([runnerA(), runnerB()]);

            results.sort((a, b) => a.elapsed - b.elapsed);

            const winner = results[0];
            const difference = Math.abs(results[0].elapsed - results[1].elapsed);

            document.getElementById("raceWinner").textContent =
                `🏆 Winner: ${algorithms[winner.algorithm]}! ` +
                `Finished first by ${difference.toFixed(2)} ms.`;
        } catch (error) {
            console.error("Race error:", error);

            document.getElementById("raceWinner").textContent =
                "Something went wrong. Please reset and try again.";
        } finally {
            isRunning = false;
            startButton.disabled = false;
            newArrayButton.disabled = false;
            resetButton.disabled = false;
            document.getElementById("raceAlgorithmA").disabled = false;
            document.getElementById("raceAlgorithmB").disabled = false;
        }
    }

    function initialize() {
        addStyles();
        buildInterface();

        if (!document.getElementById("raceMode")) return;

        resetRace();

        document.getElementById("startRaceBtn")
            .addEventListener("click", startRace);

        document.getElementById("newRaceArrayBtn")
            .addEventListener("click", function () {
                if (isRunning) return;

                originalArray = createArray(18);
                resetRace();
            });

        document.getElementById("resetRaceBtn")
            .addEventListener("click", function () {
                if (isRunning) return;
                resetRace();
            });

        document.getElementById("raceAlgorithmA")
            .addEventListener("change", resetRace);

        document.getElementById("raceAlgorithmB")
            .addEventListener("change", resetRace);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initialize);
    } else {
        initialize();
    }
})();
