
/* =========================================
   SORTIFY - STEP BY STEP + LIVE PSEUDOCODE
========================================= */

(function () {
    "use strict";

    let stepEvents = [];
    let currentStep = 0;
    let isPlaying = false;
    let playTimer = null;

    const startButton = document.getElementById("startBtn");
    const pauseButton = document.getElementById("pauseBtn");
    const resetButton = document.getElementById("resetBtn");
    const bars = document.getElementById("barsContainer");
    const algorithmSelect = document.getElementById("algorithmSelect");

    if (!startButton || !bars) return;

    // =====================================
    // PSEUDOCODE FOR ALL ALGORITHMS
    // =====================================

    const pseudocode = {
        bubble: [
            "function bubbleSort(array)",
            "  for i = 0 to n - 1",
            "    for j = 0 to n - i - 2",
            "      if array[j] > array[j + 1]",
            "        swap(array[j], array[j + 1])",
            "  return array"
        ],

        selection: [
            "function selectionSort(array)",
            "  for i = 0 to n - 1",
            "    minIndex = i",
            "    for j = i + 1 to n",
            "      if array[j] < array[minIndex]",
            "        minIndex = j",
            "    swap(array[i], array[minIndex])",
            "  return array"
        ],

        insertion: [
            "function insertionSort(array)",
            "  for i = 1 to n - 1",
            "    key = array[i]",
            "    j = i - 1",
            "    while j >= 0 and array[j] > key",
            "      array[j + 1] = array[j]",
            "      j = j - 1",
            "    array[j + 1] = key",
            "  return array"
        ],

        merge: [
            "function mergeSort(array)",
            "  if array.length <= 1: return",
            "  divide array into two halves",
            "  mergeSort(left)",
            "  mergeSort(right)",
            "  compare elements of both halves",
            "  copy smaller element into result",
            "  copy remaining elements",
            "  return merged array"
        ],

        quick: [
            "function quickSort(array, low, high)",
            "  if low < high",
            "    choose a pivot",
            "    set partition index",
            "    compare elements with pivot",
            "    move smaller elements left",
            "    place pivot in correct position",
            "    quickSort(left partition)",
            "    quickSort(right partition)"
        ]
    };

    // =====================================
    // CREATE STEP CONTROL PANEL
    // =====================================

    const panel = document.createElement("div");
    panel.id = "stepControlPanel";

    panel.innerHTML = `
        <div class="step-panel-heading">
            <div>
                <span class="step-eyebrow">LEARNING MODE</span>
                <h3>Step-by-Step Sorting</h3>
                <p>Understand every operation performed by the algorithm.</p>
            </div>
            <span class="step-status" id="stepStatus">READY</span>
        </div>

        <div class="step-progress-track">
            <div class="step-progress-fill" id="stepProgressFill"></div>
        </div>

        <div class="step-counter">
            <span id="currentStepText">Step 0</span>
            <span id="totalStepText">Total: 0</span>
        </div>

        <div class="step-action-box">
            <span class="step-action-icon" id="stepActionIcon">✦</span>
            <div>
                <strong id="stepActionTitle">Ready to explore</strong>
                <p id="stepActionDescription">
                    Click Start Sorting to generate the steps.
                </p>
            </div>
        </div>

        <div class="step-buttons">
            <button type="button" id="previousStepBtn" disabled>
                ← Previous
            </button>

            <button type="button" id="nextStepBtn" disabled>
                Next Step →
            </button>

            <button type="button" id="playAllStepsBtn" disabled>
                ▶ Play All
            </button>
        </div>

        <p class="step-hint">
            Use Previous and Next to explore sorting one step at a time.
        </p>
    `;

    bars.insertAdjacentElement("afterend", panel);

    // =====================================
    // CREATE PSEUDOCODE PANEL
    // =====================================

    const pseudoPanel = document.createElement("div");
    pseudoPanel.id = "pseudoCodePanel";

    pseudoPanel.innerHTML = `
        <div class="pseudo-heading">
            <div>
                <span class="step-eyebrow">CODE EXPLANATION</span>
                <h3>Live Pseudocode</h3>
                <p>Follow the algorithm's current operation.</p>
            </div>
            <span class="pseudo-language">PSEUDOCODE</span>
        </div>

        <div class="pseudo-code-list" id="pseudoCodeList"></div>

        <div class="pseudo-legend">
            <span class="pseudo-dot"></span>
            Highlighted line = Current operation
        </div>
    `;

    panel.insertAdjacentElement("afterend", pseudoPanel);

    const currentStepText = document.getElementById("currentStepText");
    const totalStepText = document.getElementById("totalStepText");
    const progressFill = document.getElementById("stepProgressFill");

    const actionIcon = document.getElementById("stepActionIcon");
    const actionTitle = document.getElementById("stepActionTitle");
    const actionDescription = document.getElementById("stepActionDescription");

    const previousButton = document.getElementById("previousStepBtn");
    const nextButton = document.getElementById("nextStepBtn");
    const playButton = document.getElementById("playAllStepsBtn");
    const statusLabel = document.getElementById("stepStatus");

    const pseudoCodeList = document.getElementById("pseudoCodeList");

    // =====================================
    // ADD STYLES
    // =====================================

    const style = document.createElement("style");

    style.textContent = `
        #stepControlPanel,
        #pseudoCodePanel {
            margin-top: 24px;
            padding: 25px;
            background: var(--card, #151f35);
            border: 1px solid var(--border, rgba(150,150,255,.15));
            border-radius: 17px;
            color: var(--text, #fff);
        }

        .step-panel-heading,
        .pseudo-heading {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            gap: 15px;
            margin-bottom: 22px;
        }

        .step-eyebrow {
            color: #9d8bff;
            font-size: 10px;
            font-weight: 800;
            letter-spacing: 1.5px;
        }

        .step-panel-heading h3,
        .pseudo-heading h3 {
            font-size: 18px;
            margin: 7px 0;
        }

        .step-panel-heading p,
        .pseudo-heading p,
        .step-hint {
            color: var(--muted, #a0a8bd);
            font-size: 12px;
            line-height: 1.7;
        }

        .step-status {
            padding: 7px 11px;
            border-radius: 20px;
            background: rgba(53,214,160,.12);
            color: #48dca9;
            font-size: 10px;
            font-weight: 800;
        }

        .step-progress-track {
            width: 100%;
            height: 7px;
            background: rgba(130,130,160,.17);
            border-radius: 20px;
            overflow: hidden;
        }

        .step-progress-fill {
            width: 0%;
            height: 100%;
            background: linear-gradient(90deg,#7967ff,#4c9bff);
            border-radius: 20px;
            transition: width .25s ease;
        }

        .step-counter {
            display: flex;
            justify-content: space-between;
            margin: 12px 0 20px;
            color: var(--muted, #a0a8bd);
            font-size: 12px;
            font-weight: 600;
        }

        .step-action-box {
            display: flex;
            align-items: center;
            gap: 14px;
            padding: 17px;
            border-radius: 12px;
            background: rgba(121,103,255,.09);
            border: 1px solid rgba(121,103,255,.18);
            min-height: 75px;
        }

        .step-action-icon {
            display: grid;
            place-items: center;
            flex-shrink: 0;
            width: 42px;
            height: 42px;
            border-radius: 11px;
            background: rgba(121,103,255,.2);
            color: #b8adff;
            font-size: 20px;
        }

        .step-action-box strong {
            font-size: 13px;
        }

        .step-action-box p {
            margin-top: 5px;
            color: var(--muted, #a0a8bd);
            font-size: 11px;
            line-height: 1.7;
        }

        .step-buttons {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            margin-top: 19px;
        }

        .step-buttons button {
            padding: 11px 17px;
            border: 1px solid var(--border, rgba(150,150,255,.15));
            border-radius: 9px;
            background: var(--card-light, #1b2943);
            color: var(--text, #fff);
            font-size: 12px;
            font-weight: 700;
            cursor: pointer;
            transition: .2s ease;
        }

        .step-buttons button:not(:disabled):hover {
            transform: translateY(-2px);
            border-color: #7967ff;
        }

        .step-buttons button:disabled {
            opacity: .4;
            cursor: not-allowed;
        }

        .step-buttons #playAllStepsBtn {
            background: linear-gradient(135deg,#7967ff,#5b77ed);
            border: none;
            color: white;
        }

        .step-hint {
            margin-top: 15px;
        }

        .pseudo-language {
            padding: 7px 11px;
            border-radius: 8px;
            background: rgba(121,103,255,.13);
            color: #b8adff;
            font-size: 10px;
            font-weight: 800;
        }

        .pseudo-code-list {
            display: flex;
            flex-direction: column;
            gap: 5px;
            padding: 15px;
            background: rgba(5,10,25,.35);
            border: 1px solid rgba(150,150,255,.12);
            border-radius: 12px;
            overflow-x: auto;
        }

        .pseudo-line {
            display: flex;
            align-items: center;
            gap: 14px;
            min-width: max-content;
            padding: 9px 12px;
            border-radius: 7px;
            color: var(--muted, #a0a8bd);
            font-family: Consolas, monospace;
            font-size: 12px;
            transition: background .2s ease, color .2s ease;
        }

        .pseudo-line-number {
            width: 20px;
            flex-shrink: 0;
            color: #727d9b;
            text-align: right;
            font-size: 11px;
        }

        .pseudo-line.active {
            background: rgba(121,103,255,.2);
            color: #d4ccff;
            border-left: 3px solid #927dff;
        }

        .pseudo-line.active .pseudo-line-number {
            color: #b8adff;
        }

        .pseudo-legend {
            display: flex;
            align-items: center;
            gap: 8px;
            margin-top: 15px;
            color: var(--muted, #a0a8bd);
            font-size: 11px;
        }

        .pseudo-dot {
            width: 9px;
            height: 9px;
            border-radius: 50%;
            background: #927dff;
        }

        body.light-mode #stepControlPanel,
        body.light-mode #pseudoCodePanel {
            background: #fff;
            border-color: rgba(24,38,75,.1);
        }

        body.light-mode .step-buttons button {
            background: #f2f3fc;
            color: #293452;
        }

        body.light-mode .step-action-box {
            background: #f4f1ff;
        }

        body.light-mode .pseudo-code-list {
            background: #f5f6fc;
        }

        body.light-mode .pseudo-line {
            color: #59627b;
        }

        body.light-mode .pseudo-line.active {
            background: #ebe6ff;
            color: #5945b7;
        }

        @media(max-width: 520px) {
            #stepControlPanel,
            #pseudoCodePanel {
                padding: 17px;
            }

            .step-panel-heading,
            .pseudo-heading {
                flex-direction: column;
            }

            .step-buttons button {
                flex: 1;
                padding: 10px 8px;
                font-size: 11px;
            }

            .pseudo-line {
                font-size: 11px;
            }
        }
    `;

    document.head.appendChild(style);

    // =====================================
    // RENDER PSEUDOCODE
    // =====================================

    function renderPseudocode(activeLine = -1) {
        const algorithm = algorithmSelect.value;
        const lines = pseudocode[algorithm] || [];

        pseudoCodeList.innerHTML = "";

        lines.forEach((line, index) => {
            const row = document.createElement("div");
            row.className = "pseudo-line";

            if (index === activeLine) {
                row.classList.add("active");
            }

            const number = document.createElement("span");
            number.className = "pseudo-line-number";
            number.textContent = index + 1;

            const code = document.createElement("span");
            code.textContent = line;

            row.appendChild(number);
            row.appendChild(code);

            pseudoCodeList.appendChild(row);
        });
    }

    // =====================================
    // GET SORTING FUNCTION
    // =====================================

    function getSortingFunction(algorithm) {
        switch (algorithm) {
            case "bubble":
                return bubbleSort;

            case "selection":
                return selectionSort;

            case "insertion":
                return insertionSort;

            case "merge":
                return mergeSort;

            case "quick":
                return quickSort;

            default:
                throw new Error("Invalid sorting algorithm.");
        }
    }

    // =====================================
    // GENERATE SORTING STEPS
    // =====================================

    function generateSteps() {
        const input = [...originalInputArray];

        if (!input.length) {
            alert("Please generate an array first.");
            return false;
        }

        stopPlayback();

        const oldEvents = events;
        const oldComparisons = comparisons;
        const oldSwaps = swaps;

        try {
            events = [];
            comparisons = 0;
            swaps = 0;

            const sortingFunction =
                getSortingFunction(algorithmSelect.value);

            sortingFunction(input);

            stepEvents = [...events];

            if (!stepEvents.length) {
                alert("No sorting steps were generated.");
                return false;
            }

            currentStep = 0;
            renderPseudocode();

            return true;

        } catch (error) {
            console.error("Step generation error:", error);
            alert("Could not generate sorting steps: " + error.message);
            return false;

        } finally {
            events = oldEvents;
            comparisons = oldComparisons;
            swaps = oldSwaps;
        }
    }

    // =====================================
    // DETECT CURRENT ACTION
    // =====================================

    function getAction(index) {
        const current = stepEvents[index];

        const previous = index > 0
            ? stepEvents[index - 1]
            : null;

        if (!current) {
            return {
                icon: "✦",
                title: "Ready",
                description: "Waiting for the next sorting step."
            };
        }

        const active = current.active || [];
        const oldValues = previous
            ? previous.values
            : originalInputArray;

        const newValues = current.values;

        const changed = oldValues.some(
            (value, i) => value !== newValues[i]
        );

        if (!active.length && current.sorted.length === newValues.length) {
            return {
                icon: "✓",
                title: "Sorting Completed",
                description: "All elements are now in their correct sorted positions."
            };
        }

        if (changed) {
            const changedIndexes = [];

            newValues.forEach((value, i) => {
                if (oldValues[i] !== value) {
                    changedIndexes.push(i);
                }
            });

            const oldValuesText = changedIndexes
                .map(i => oldValues[i])
                .join(", ");

            const newValuesText = changedIndexes
                .map(i => newValues[i])
                .join(", ");

            return {
                icon: "⇄",
                title: "Swap / Update Operation",
                description:
                    `Values changed from ${oldValuesText} to ${newValuesText}. The algorithm updated the array.`
            };
        }

        if (active.length === 2) {
            const first = newValues[active[0]];
            const second = newValues[active[1]];

            return {
                icon: "↔",
                title: "Comparing Elements",
                description:
                    `Comparing ${first} and ${second} to determine their correct order.`
            };
        }

        if (active.length === 1) {
            return {
                icon: "•",
                title: "Checking / Inserting Element",
                description:
                    `Working with value ${newValues[active[0]]} at position ${active[0] + 1}.`
            };
        }

        return {
            icon: "✓",
            title: "Progress Updated",
            description: "The algorithm has completed another operation."
        };
    }

    // =====================================
    // FIND PSEUDOCODE LINE FOR CURRENT STEP
    // =====================================

    function getPseudoLine(index) {
        const event = stepEvents[index];

        if (!event) return -1;

        const previous = index > 0
            ? stepEvents[index - 1]
            : null;

        const algorithm = algorithmSelect.value;
        const active = event.active || [];

        const oldValues = previous
            ? previous.values
            : originalInputArray;

        const changed = event.values.some(
            (value, i) => value !== oldValues[i]
        );

        const completed =
            !active.length &&
            event.sorted.length === event.values.length;

        if (completed) {
            return pseudocode[algorithm].length - 1;
        }

        // These line mappings are inferred from the
        // recorded array changes and active indexes.

        if (algorithm === "bubble") {
            return changed ? 4 : 3;
        }

        if (algorithm === "selection") {
            return changed ? 6 : (active.length === 2 ? 4 : 2);
        }

        if (algorithm === "insertion") {
            return changed ? 5 : (active.length ? 4 : 2);
        }

        if (algorithm === "merge") {
            return changed ? 6 : (active.length ? 5 : 2);
        }

        if (algorithm === "quick") {
            return changed ? 5 : (active.length ? 4 : 2);
        }

        return 0;
    }

    // =====================================
    // SHOW CURRENT STEP
    // =====================================

    function showStep(index) {
        if (!stepEvents.length) return;

        currentStep = Math.max(
            0,
            Math.min(index, stepEvents.length - 1)
        );

        const event = stepEvents[currentStep];

        array = [...event.values];

        comparisons = event.comparisons;
        swaps = event.swaps;

        renderBars(event.active, event.sorted);
        updateStatistics();

        currentStepText.textContent =
            `Step ${currentStep + 1}`;

        totalStepText.textContent =
            `Total: ${stepEvents.length}`;

        const progress =
            ((currentStep + 1) / stepEvents.length) * 100;

        progressFill.style.width = `${progress}%`;

        const action = getAction(currentStep);

        actionIcon.textContent = action.icon;
        actionTitle.textContent = action.title;
        actionDescription.textContent = action.description;

        // Highlight current pseudocode operation.
        renderPseudocode(getPseudoLine(currentStep));

        previousButton.disabled = currentStep === 0;

        nextButton.disabled =
            currentStep === stepEvents.length - 1;

        playButton.disabled = isPlaying;

        if (currentStep === stepEvents.length - 1) {
            statusLabel.textContent = "COMPLETED";
            statusLabel.style.color = "#48dca9";

            if (sortedNumbers) {
                sortedNumbers.textContent = array.join(", ");
            }

            updateExecutionTime(0);

        } else {
            statusLabel.textContent = "IN PROGRESS";
            statusLabel.style.color = "#b8adff";

            if (sortedNumbers) {
                sortedNumbers.textContent =
                    "Continue to the final step to see sorted numbers.";
            }
        }
    }

    // =====================================
    // STOP AUTOMATIC PLAYBACK
    // =====================================

    function stopPlayback() {
        isPlaying = false;

        if (playTimer) {
            clearTimeout(playTimer);
            playTimer = null;
        }

        if (playButton) {
            playButton.textContent = "▶ Play All";
            playButton.disabled = stepEvents.length === 0;
        }
    }

    // =====================================
    // PREVIOUS STEP
    // =====================================

    previousButton.addEventListener("click", () => {
        stopPlayback();

        if (currentStep > 0) {
            showStep(currentStep - 1);
        }
    });

    // =====================================
    // NEXT STEP
    // =====================================

    nextButton.addEventListener("click", () => {
        stopPlayback();

        if (currentStep < stepEvents.length - 1) {
            showStep(currentStep + 1);
        }
    });

    // =====================================
    // PLAY ALL STEPS
    // =====================================

    function playNextStep() {
        if (!isPlaying) return;

        if (currentStep >= stepEvents.length - 1) {
            stopPlayback();
            return;
        }

        showStep(currentStep + 1);

        if (currentStep >= stepEvents.length - 1) {
            stopPlayback();
            return;
        }

        playTimer = setTimeout(
            playNextStep,
            getSpeed()
        );
    }

    playButton.addEventListener("click", () => {
        if (!stepEvents.length) return;

        if (isPlaying) {
            stopPlayback();
            return;
        }

        if (currentStep === stepEvents.length - 1) {
            showStep(0);
        }

        isPlaying = true;
        playButton.textContent = "Ⅱ Playing";
        playButton.disabled = true;

        playNextStep();
    });

    // =====================================
    // INTERCEPT ORIGINAL START BUTTON
    // =====================================

    startButton.addEventListener("click", event => {
        event.preventDefault();
        event.stopImmediatePropagation();

        stopPlayback();

        if (isSorting) {
            stopSorting();
        }

        if (!originalInputArray.length) {
            alert("Please generate an array first.");
            return;
        }

        if (!generateSteps()) return;

        isSorting = false;
        isPaused = false;

        startButton.disabled = false;

        if (pauseButton) {
            pauseButton.textContent = "Ⅱ Pause";
        }

        if (sortedNumbers) {
            sortedNumbers.textContent =
                "Explore each step to complete the sorting.";
        }

        statusLabel.textContent = "READY";
        statusLabel.style.color = "#b8adff";

        showStep(0);
    }, true);

    // =====================================
    // RESET STEP MODE
    // =====================================

    function clearStepMode() {
        stopPlayback();

        stepEvents = [];
        currentStep = 0;

        progressFill.style.width = "0%";

        currentStepText.textContent = "Step 0";
        totalStepText.textContent = "Total: 0";

        actionIcon.textContent = "✦";
        actionTitle.textContent = "Ready to explore";

        actionDescription.textContent =
            "Click Start Sorting to generate the steps.";

        statusLabel.textContent = "READY";
        statusLabel.style.color = "#48dca9";

        previousButton.disabled = true;
        nextButton.disabled = true;
        playButton.disabled = true;

        renderPseudocode();
    }

    // =====================================
    // RESET BUTTON
    // =====================================

    resetButton?.addEventListener("click", () => {
        clearStepMode();
    }, true);

    // =====================================
    // GENERATE ARRAY BUTTON
    // =====================================

    document.getElementById("generateBtn")?.addEventListener(
        "click",
        clearStepMode,
        true
    );

    // =====================================
    // MANUAL INPUT BUTTON
    // =====================================

    document.getElementById("useArrayBtn")?.addEventListener(
        "click",
        clearStepMode,
        true
    );

    // =====================================
    // ARRAY SIZE CHANGE
    // =====================================

    document.getElementById("arraySize")?.addEventListener(
        "input",
        clearStepMode,
        true
    );

    // =====================================
    // ALGORITHM CHANGE
    // =====================================

    algorithmSelect?.addEventListener(
        "change",
        clearStepMode
    );

    // =====================================
    // INITIAL STATE
    // =====================================

    clearStepMode();

    console.log("Sortify Step-by-Step + Live Pseudocode loaded!");

})();
