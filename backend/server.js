
const express = require("express");
const cors = require("cors");
const { spawn } = require("child_process");

const app = express();
const PORT = 3001;

const allowedOrigins = [
    "http://localhost:5500",
    "http://127.0.0.1:5500",
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:5501",
    "http://127.0.0.1:5501",
];


app.use(cors({
    origin: (origin, callback) => {

        // Allow direct local browser navigation
        if (!origin) {
            return callback(null, false);
        }

        // Allow only approved FRIDAY frontend origins
        if (allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        // Reject other website origins without throwing an error
        return callback(null, false);
    }
}));


app.use(express.json());

// Only predefined applications are allowed.
const applications = {
    excel: ["cmd.exe", ["/c", "start", "", "excel"]],
    word: ["cmd.exe", ["/c", "start", "", "winword"]],
    powerpoint: ["cmd.exe", ["/c", "start", "", "powerpnt"]],

    notepad: {
    command: "powershell.exe",
    args: [
        "-NoProfile",
        "-Command",
        "Start-Process notepad.exe"
    ]
},
    explorer: ["explorer.exe", []],
    calculator: ["calc.exe", []],
    paint: ["mspaint.exe", []],

    vscode: ["cmd.exe", ["/c", "start", "", "code"]]
};

// FRIDAY Backend Health Check
app.get("/api/status", (req, res) => {
    res.json({
        success: true,
        assistant: "FRIDAY",
        desktopControl: "Online"
    });
});

app.post("/api/open-app", (req, res) => {
    const origin = req.get("origin");

    if (!allowedOrigins.includes(origin)) {
        return res.status(403).json({
            success: false,
            message: "Unauthorized origin"
        });
    }

    const { appName } = req.body;
    const application = applications[appName];

    if (!application) {
        return res.status(400).json({
            success: false,
            message: "Application not allowed"
        });
    }

    try {
        const process = spawn(
            application[0],
            application[1],
            {
                detached: true,
                stdio: "ignore",
                windowsHide: true
            }
        );

        process.on("error", (error) => {
            console.error("Launch failed:", error);
        });

        process.unref();

        res.json({
            success: true,
            message: `Opening ${appName}`
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to launch application"
        });
    }
});

app.listen(PORT, "127.0.0.1", () => {
    console.log(`FRIDAY Desktop Service running on port ${PORT}`);
});
