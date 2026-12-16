
const express = require("express");
const { spawn } = require("child_process");
const path = require("path");
const { performance } = require("perf_hooks");

const app = express();
const PORT = 3000;

// CORS Configuration
app.use((req, res, next) => {
    const origin = req.headers.origin;

    if (
        origin &&
        /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin)
    ) {
        res.setHeader("Access-Control-Allow-Origin", origin);
    }

    res.setHeader("Vary", "Origin");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    if (req.method === "OPTIONS") {
        return res.sendStatus(204);
    }

    next();
});

app.use(express.json());

const sortingExe = path.join(__dirname, "sorting.exe");

const algorithms = {
    bubble: 1,
    selection: 2,
    insertion: 3,
    merge: 4,
    quick: 5
};

// Backend status
app.get("/", (req, res) => {
    res.send("Sortify Backend is Running!");
});

// Sorting API
app.post("/api/sort", (req, res) => {
    const { array, algorithm } = req.body;

    // Validate array
    if (
        !Array.isArray(array) ||
        array.length === 0 ||
        array.length > 100 ||
        !array.every(
            value =>
                typeof value === "number" &&
                Number.isFinite(value) &&
                Number.isInteger(value) &&
                value >= -2147483648 &&
                value <= 2147483647
        )
    ) {
        return res.status(400).json({
            success: false,
            message: "Please provide a valid integer array."
        });
    }

    // Validate algorithm
    if (!Object.prototype.hasOwnProperty.call(algorithms, algorithm)) {
        return res.status(400).json({
            success: false,
            message: "Invalid sorting algorithm."
        });
    }

    const processStartTime = performance.now();

    const child = spawn(sortingExe);

    let output = "";
    let errorOutput = "";
    let responded = false;

    child.stdout.on("data", data => {
        output += data.toString();
    });

    child.stderr.on("data", data => {
        errorOutput += data.toString();
    });

    child.on("error", error => {
        if (responded) return;

        responded = true;

        res.status(500).json({
            success: false,
            message: error.message
        });
    });

    child.on("close", code => {
        if (responded) return;

        responded = true;

        const processTime = Number(
            (performance.now() - processStartTime).toFixed(3)
        );

        if (code !== 0) {
            return res.status(500).json({
                success: false,
                message: errorOutput || "C++ sorting failed."
            });
        }

        // Extract actual C++ sorting time
        const timeMatch = output.match(
            /Sorting Time:\s*([0-9]+(?:\.[0-9]+)?)\s*ms/i
        );

        if (!timeMatch) {
            return res.status(500).json({
                success: false,
                message: "Could not read sorting time from C++.",
                output
            });
        }

        const sortingTime = Number(timeMatch[1]);

        // Extract sorted array
        const arrayMatch = output.match(
            /Sorted Array:\s*([^\r\n]+)/i
        );

        if (!arrayMatch) {
            return res.status(500).json({
                success: false,
                message: "Could not read sorted array.",
                output
            });
        }

        const sortedArray = arrayMatch[1]
            .trim()
            .split(/\s+/)
            .map(Number);

        if (
            sortedArray.length !== array.length ||
            sortedArray.some(value => !Number.isFinite(value))
        ) {
            return res.status(500).json({
                success: false,
                message: "Invalid C++ sorting output."
            });
        }

        // Send response
        res.json({
            success: true,
            algorithm,
            originalArray: array,
            sortedArray,

            // Actual C++ sorting time
            sortingTime,

            // Compatibility with frontend
            executionTime: sortingTime,

            // Separate process time
            processTime
        });
    });

    child.stdin.write(
        `${array.length}\n${array.join(" ")}\n${algorithms[algorithm]}\n`
    );

    child.stdin.end();
});

// Start server
app.listen(PORT, () => {
    console.log(
        `Sortify backend running at http://localhost:${PORT}`
    );
});
