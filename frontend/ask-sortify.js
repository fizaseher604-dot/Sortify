
(function () {
    "use strict";

    function initializeAskSortify() {
        if (document.getElementById("askSortify")) return;

        const style = document.createElement("style");

        style.textContent = `
            #askSortify {
                position: fixed;
                right: 25px;
                bottom: 25px;
                z-index: 99990;
                font-family: inherit;
            }

            #askSortifyButton {
                width: 62px;
                height: 62px;
                border: 0;
                border-radius: 50%;
                background: linear-gradient(135deg,#927fff,#6250df);
                color: white;
                font-size: 27px;
                cursor: pointer;
                box-shadow: 0 8px 28px rgba(100,80,220,.4);
            }

            #askSortifyButton:hover {
                transform: translateY(-3px);
            }

            #askSortifyWindow {
                display: none;
                position: absolute;
                right: 0;
                bottom: 78px;
                width: 350px;
                max-width: calc(100vw - 35px);
                height: 490px;
                max-height: calc(100vh - 120px);
                flex-direction: column;
                overflow: hidden;
                border: 1px solid rgba(139,125,255,.3);
                border-radius: 18px;
                background: #111a30;
                color: #f4f5ff;
                box-shadow: 0 15px 50px rgba(0,0,0,.4);
            }

            #askSortifyWindow.open {
                display: flex;
            }

            .ask-sortify-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 17px;
                background: linear-gradient(135deg,#7967ff,#5142bd);
            }

            .ask-sortify-header h3 {
                margin: 0 0 4px;
                font-size: 16px;
            }

            .ask-sortify-header p {
                margin: 0;
                font-size: 11px;
                opacity: .85;
            }

            #closeAskSortify {
                border: 0;
                background: transparent;
                color: white;
                font-size: 23px;
                cursor: pointer;
            }

            #askSortifyMessages {
                flex: 1;
                overflow-y: auto;
                padding: 15px;
                display: flex;
                flex-direction: column;
                gap: 12px;
            }

            .ask-message {
                max-width: 90%;
                padding: 11px 13px;
                border-radius: 12px;
                font-size: 13px;
                line-height: 1.6;
                white-space: pre-wrap;
                overflow-wrap: anywhere;
            }

            .ask-bot {
                align-self: flex-start;
                background: #202d49;
                color: #e4e9ff;
                border-bottom-left-radius: 3px;
            }

            .ask-user {
                align-self: flex-end;
                background: #6655d9;
                color: white;
                border-bottom-right-radius: 3px;
            }

            .ask-suggestions {
                display: flex;
                flex-wrap: wrap;
                gap: 7px;
                padding: 0 13px 12px;
            }

            .ask-suggestions button {
                border: 1px solid #485477;
                border-radius: 20px;
                padding: 7px 10px;
                background: #202d49;
                color: #d9d5ff;
                font-size: 11px;
                cursor: pointer;
            }

            .ask-suggestions button:hover {
                background: #5142bd;
                color: white;
            }

            .ask-sortify-input-area {
                display: flex;
                gap: 8px;
                padding: 12px;
                border-top: 1px solid #2b3957;
            }

            #askSortifyInput {
                flex: 1;
                min-width: 0;
                padding: 11px;
                border: 1px solid #354263;
                border-radius: 9px;
                outline: none;
                background: #1b2943;
                color: white;
            }

            #sendAskSortify {
                width: 43px;
                border: 0;
                border-radius: 9px;
                background: #7967ff;
                color: white;
                font-size: 19px;
                cursor: pointer;
            }

            .ask-sortify-footer {
                padding: 0 12px 10px;
                text-align: center;
                color: #8492b2;
                font-size: 10px;
            }

            @media(max-width:480px) {
                #askSortify {
                    right: 14px;
                    bottom: 15px;
                }

                #askSortifyWindow {
                    right: -5px;
                    width: calc(100vw - 28px);
                }
            }
        `;

        document.head.appendChild(style);

        const widget = document.createElement("div");
        widget.id = "askSortify";

        widget.innerHTML = `
            <div id="askSortifyWindow">

                <div class="ask-sortify-header">
                    <div>
                        <h3>✦ Ask Sortify</h3>
                        <p>Your Sorting Learning Assistant</p>
                    </div>
                    <button id="closeAskSortify">×</button>
                </div>

                <div id="askSortifyMessages">
                    <div class="ask-message ask-bot">
                        Hello! 👋 Welcome to Ask Sortify.

                        I can help you understand sorting algorithms, Big O notation and complexity.

                        What would you like to learn?
                    </div>
                </div>

                <div class="ask-suggestions">
                    <button data-question="What is Bubble Sort?">Bubble Sort</button>
                    <button data-question="What is Big O notation?">Big O</button>
                    <button data-question="Explain Merge Sort">Merge Sort</button>
                    <button data-question="Which sorting algorithm is fastest?">Fastest Algorithm</button>
                </div>

                <div class="ask-sortify-input-area">
                    <input
                        id="askSortifyInput"
                        type="text"
                        placeholder="Ask your question..."
                        autocomplete="off"
                    >
                    <button id="sendAskSortify">➤</button>
                </div>

                <div class="ask-sortify-footer">
                    Sortify Educational Assistant
                </div>

            </div>

            <button id="askSortifyButton" title="Ask Sortify">
                ✦
            </button>
        `;

        document.body.appendChild(widget);

        const chatWindow = document.getElementById("askSortifyWindow");
        const messages = document.getElementById("askSortifyMessages");
        const input = document.getElementById("askSortifyInput");

        const knowledge = [
            {
                keys: ["bubble", "bubble sort"],
                answer: "Bubble Sort repeatedly compares adjacent elements and swaps them if they are in the wrong order.\\n\\nBest, Average and Worst Time: O(n²) for the basic version used in this project.\\nSpace Complexity: O(1)."
            },
            {
                keys: ["selection", "selection sort"],
                answer: "Selection Sort finds the smallest element from the unsorted part and places it in the correct position.\\n\\nBest, Average and Worst Time: O(n²).\\nSpace Complexity: O(1)."
            },
            {
                keys: ["insertion", "insertion sort"],
                answer: "Insertion Sort builds a sorted section one element at a time by inserting each new element into its correct position.\\n\\nBest Time: O(n).\\nAverage and Worst Time: O(n²).\\nSpace Complexity: O(1)."
            },
            {
                keys: ["merge", "merge sort"],
                answer: "Merge Sort divides the array into smaller parts, sorts those parts and merges them back together.\\n\\nBest, Average and Worst Time: O(n log n).\\nSpace Complexity: O(n)."
            },
            {
                keys: ["quick", "quick sort"],
                answer: "Quick Sort selects a pivot and partitions the array around it. It then sorts the smaller sections recursively.\\n\\nBest and Average Time: O(n log n).\\nWorst Time: O(n²).\\nAverage Space Complexity: O(log n)."
            },
            {
                keys: ["big o", "notation", "complexity"],
                answer: "Big O notation describes how an algorithm's time or memory requirements grow as the input size increases.\\n\\nO(1): Constant growth.\\nO(log n): Logarithmic growth.\\nO(n): Linear growth.\\nO(n log n): Linearithmic growth.\\nO(n²): Quadratic growth."
            },
            {
                keys: ["fastest", "best algorithm"],
                answer: "There is no single fastest sorting algorithm for every situation. Merge Sort guarantees O(n log n) time, while Quick Sort has O(n log n) average time. Actual speed also depends on the input and implementation."
            },
            {
                keys: ["comparison", "comparisons"],
                answer: "A comparison happens when an algorithm checks two values to decide their order. For example, checking whether 5 is greater than 3 counts as one comparison."
            },
            {
                keys: ["swap", "swaps", "operation"],
                answer: "A swap exchanges the positions of two elements. Some algorithms also perform writing operations, such as Insertion Sort and Merge Sort."
            },
            {
                keys: ["space", "memory"],
                answer: "Space Complexity describes the extra memory an algorithm needs while sorting. For example, Merge Sort usually needs O(n) extra memory, while Bubble Sort uses O(1)."
            },
            {
                keys: ["race", "race mode"],
                answer: "Algorithm Race Mode lets you choose two different sorting algorithms and watch them sort the same starting array side by side. The project displays their comparisons, operations and animation results."
            },
            {
                keys: ["hello", "hi", "hey"],
                answer: "Hello! 👋 Welcome to Sortify. Ask me about Bubble Sort, Selection Sort, Insertion Sort, Merge Sort, Quick Sort or Big O Complexity."
            }
        ];

        function addMessage(text, sender) {
            const message = document.createElement("div");
            message.className = "ask-message " +
                (sender === "user" ? "ask-user" : "ask-bot");

            message.textContent = text;
            messages.appendChild(message);
            messages.scrollTop = messages.scrollHeight;
        }

        function getAnswer(question) {
            const normalized = question.toLowerCase();

            for (const item of knowledge) {
                if (item.keys.some(key => normalized.includes(key))) {
                    return item.answer;
                }
            }

            return "I can currently answer questions about the five sorting algorithms, comparisons, swaps, Big O notation, time complexity, space complexity and Race Mode.\\n\\nTry asking: What is Quick Sort?";
        }

        function sendMessage(question) {
            const text = question.trim();

            if (!text) return;

            addMessage(text, "user");
            addMessage(getAnswer(text), "bot");
            input.value = "";
            input.focus();
        }

        document.getElementById("askSortifyButton")
            .addEventListener("click", function () {
                chatWindow.classList.toggle("open");

                if (chatWindow.classList.contains("open")) {
                    input.focus();
                }
            });

        document.getElementById("closeAskSortify")
            .addEventListener("click", function () {
                chatWindow.classList.remove("open");
            });

        document.getElementById("sendAskSortify")
            .addEventListener("click", function () {
                sendMessage(input.value);
            });

        input.addEventListener("keydown", function (event) {
            if (event.key === "Enter") {
                sendMessage(input.value);
            }
        });

        document.querySelectorAll(".ask-suggestions button")
            .forEach(function (button) {
                button.addEventListener("click", function () {
                    sendMessage(button.dataset.question);
                });
            });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initializeAskSortify);
    } else {
        initializeAskSortify();
    }
})();
