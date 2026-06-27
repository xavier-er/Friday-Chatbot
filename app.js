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
        speak("Good Afernoon Master...");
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

// Command Handling 
function takeCommand(message) {
    if (message.includes('hey') || message.includes('hello')) {
        speak("Hello Sir, How May I Help You?");
    } else if (message.includes("open google")) {
        window.open("https://google.com","_blank");
        speak("Opening Google...");
    } else if (message.includes("open youtube")) {
        window.open("https://youtube.com","_blank");
        speak("Opening Youtube...");
    } else if (message.includes("open instagram")) {
        window.open("https://instagram.com","_blank");
        speak("Opening Instagram...");
    } else if (message.includes('what is') || message.includes('who is') || message.includes('what are')) {
        window.open(`https://www.google.com/search?q=${message.replace(/ /g,"+")}`,"_blank");
        const finalText = "This is what i found on the internet regarding " + message;
        speak(finalText);
    } else if (message.includes('wikipedia')) {
        window.open(`https://en.wikipedia.org/wiki/${message.replace("wikipedia","").trim()}`);
        const finalText = "This is what I found on wikipedia regarding " + message;
        speak(finalText);
    } else if (message.includes('time')) {
        const time = new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
        const finalText = "The current time is " + time;
        speak(finalText);
    } else if (message.includes('date')) {
        const date = new Date().toLocaleString(undefined, {month: "short", day: "numeric" });
        const finalText = "Today's date is " + date;
        speak(finalText);
    } else if  (message.includes('calculator')) {
        window.open('calculator:///');
        const finalText = "Opening Calculator";
        speak(finalText);
    } else {
        window.open(`https://www.google.com/search?q=${message.replace(/ /g,"+")}`,"_blank");
        const finalText = "I found some information for "+ message + "on Google";
        speak(finalText);
    }
}