const btn = document.querySelector('.talk');
const content = document.querySelector('.content');
function speak(text) {
    const text_speak = new SpeechSynthesisUtterance(text);

    text_speak.rate = 1;
    text_speak.volume = 1;
    text_speak.pitch = 1;

    window.speechSynthesis.speak(text_speak);
}
function wishMe() {
    var day = new Date();
    var hour = day.getHours();

    if (hour >= 0 && hour < 12) {
        speak("Good Morning Boss...");
    } else if (hour >= 12 && hour < 17) {
        speak("Good Afternoon Master...");
    } else if (hour<21) {
        speak("Good EveningSir...");
    } else  {
        speak("Good Night Sir...");
    } 
    }


window.addEventListener('load',()=> {
    speak("Initializing FRIDAY...");
    wishMe();
});
const SpeechRecognition =
window.SpeechRecognition || window.webkitSpeechRecognition;

const recognition = new SpeechRecognition();

recognition.continuous = false;
recognition.interimResults = false;
recognition.lang = "en-US";

recognition.onerror=(event)=>{
console.log(event.error);
content.textContent="Microphone Error";
}

recognition.onresult = (event) => {
    const CurrentIndex = event.resultIndex;
    const transcript = event.results[CurrentIndex][0].transcript;
    content.textContent = transcript;
    takeCommand(transcript.toLowerCase());
};

btn.addEventListener("click", () => {
    content.textContent = "Listening...";
    recognition.start();
});


async function openDesktopApp(appName) {
    try {
        const response = await fetch(
            "http://127.0.0.1:3001/api/open-app",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ appName })
            }
        );

        const result = await response.json();

        if (response.ok && result.success) {
    speak(`Opening ${appName}`);
    content.textContent = `Opening ${appName}...`;
} else {
    throw new Error(result.message || "Application launch failed");
}

    } catch (error) {
        console.error(error);
        content.textContent = "Desktop service error";
        speak("Desktop service is not running.");
    }
}


// Command Handling 

function takeCommand(message) {

    // GREETING
    if (message.includes("hey") || message.includes("hello")) {
        speak("Hello Sir, How May I Help You?");

    // WEBSITE COMMANDS
    } else if (message.includes("open google")) {
        window.open("https://google.com", "_blank");
        speak("Opening Google");

    } else if (message.includes("open microsoft edge")) {
        window.open("https://edge.microsoft.com", "_blank");
        speak("Opening Microsoft Edge");

    } else if (message.includes("open gmail")) {
        window.open("https://mail.google.com", "_blank");
        speak("Opening Gmail");

    } else if (message.includes("open youtube")) {
        window.open("https://youtube.com", "_blank");
        speak("Opening YouTube");

    } else if (message.includes("open whatsapp web")) {
        window.open("https://web.whatsapp.com", "_blank");
        speak("Opening WhatsApp Web");

    } else if (message.includes("open aadhar")) {
        window.open("https://uidai.gov.in/", "_blank");
        speak("Opening Aadhar Website");

    } else if (message.includes("open instagram")) {
        window.open("https://instagram.com", "_blank");
        speak("Opening Instagram");

    } else if (message.includes("open linkedin")) {
        window.open("https://linkedin.com", "_blank");
        speak("Opening LinkedIn");

    } else if (message.includes("open wikipedia")) {
        const search = message.replace("open wikipedia", "").trim();

        window.open(
            `https://en.wikipedia.org/wiki/${encodeURIComponent(search)}`,
            "_blank"
        );

        speak("Opening Wikipedia");

    // WINDOWS DESKTOP APPLICATION COMMANDS
    } else if (message.includes("open excel")) {
        openDesktopApp("excel");

    } else if (message.includes("open word")) {
        openDesktopApp("word");

    } else if (message.includes("open powerpoint")) {
        openDesktopApp("powerpoint");

    } else if (message.includes("open notepad")) {
        openDesktopApp("notepad");

    } else if (
        message.includes("open file explorer") ||
        message.includes("open explorer")
    ) {
        openDesktopApp("explorer");

    } else if (message.includes("open calculator")) {
        openDesktopApp("calculator");

    } else if (message.includes("open paint")) {
        openDesktopApp("paint");

    } else if (
        message.includes("open visual studio code") ||
        message.includes("open vscode")
    ) {
        openDesktopApp("vscode");

    // SYSTEM INFORMATION
    } else if (message.includes("time")) {
        const time = new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        });

        speak("The current time is " + time);

    } else if (message.includes("date")) {
        const date = new Date().toLocaleDateString([], {
            month: "short",
            day: "numeric",
            year: "numeric"
        });

        speak("Today's date is " + date);

    // GOOGLE SEARCH
    } else if (
        message.includes("what is") ||
        message.includes("who is") ||
        message.includes("what are")
    ) {
        window.open(
            `https://www.google.com/search?q=${encodeURIComponent(message)}`,
            "_blank"
        );

        speak("This is what I found on the internet regarding " + message);

    // DEFAULT COMMAND
    } else {
        window.open(
            `https://www.google.com/search?q=${encodeURIComponent(message)}`,
            "_blank"
        );

        speak("I found some information on Google regarding " + message);
    }
}
