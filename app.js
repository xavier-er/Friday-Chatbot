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

// Command Handling 
function takeCommand(message) {
    if (message.includes('hey') || message.includes('hello')) {
        speak("Hello Sir, How May I Help You?");
    } else if (message.includes("open google")) {
        window.open("https://google.com","_blank");
        speak("Opening Google...");
    } else if (message.includes("open microsoft edge")) {
        window.open("https://edge.microsoft.com","_blank");
        speak("Opening Microsoft Edge...");
    }else if (message.includes("open gmail")) {
        window.open("https://mail.google.com/mail/u/0/?tab=rm&ogbl","_blank");
        speak("Opening gmail...");
    } else if (message.includes("open youtube")) {
        window.open("https://youtube.com","_blank");
        speak("Opening Youtube...");
    } else if (message.includes("open whatsapp web")) {
        window.open("https://web.whatsapp.com","_blank");
        speak("Opening WhatsAppweb...");
    } else if (message.includes("open Aadhar")) {
        window.open("https://uidai.gov.in/hi","_blank");
        speak("Opening Aadhar Website...");      
    } else if (message.includes("open Movie Website")) {
        window.open("https://www.1tamilmv.ceo/","_blank");
        speak("Opening Movie Website..."); 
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
    } else if  (message.includes('file explorer')) {
        window.open('file explorer:///');
        const finalText = "Opening file explorer";
        speak(finalText);
    } else if  (message.includes('Linkedin')) {
        window.open('linkedin:///');
        const finalText = "Opening Linkedin";
        speak(finalText);
    } else if  (message.includes('open whatsapp')) {
        window.open('whatsapp:///');
        const finalText = "Opening Whatsapp";
        speak(finalText);
    } else if  (message.includes('visual studio code')) {
        window.open('visual studio code:///');
        const finalText = "Opening Visual Studio Code";
        speak(finalText);
    } else if  (message.includes('MS Word')) {
        window.open('ms-word:///');
        const finalText = "Opening Word";
        speak(finalText);
    } else if  (message.includes('MS Excel')) {
        window.open('ms-excel:///');
        const finalText = "Opening Excel";
        speak(finalText);
    } else if  (message.includes('MS PowerPoint')) {
        window.open('ms-powerpoint:///');
        const finalText = "Opening PowerPoint";
        speak(finalText);
    } else if  (message.includes('notepad')) {
        window.open('notepad:///');
        const finalText = "Opening Notepad";
        speak(finalText);
    } else if  (message.includes('microsoft store')) {
        window.open('microsoft store system:///');
        const finalText = "Opening Microsoft Store";
        speak(finalText);
    } else if  (message.includes('Notes')) {
        window.open('sticky notes:///');
        const finalText = "Opening Notes";
        speak(finalText);
    } else if  (message.includes('outlook')) {
        window.open('outlook:///');
        const finalText = "Opening Outlook";
        speak(finalText);
    } else if  (message.includes('paint')) {
        window.open('paint:///');
        const finalText = "Opening Paint";
        speak(finalText);
    } else if  (message.includes('cmd')) {
        window.open('terminal:///');
        const finalText = "Opening terminal";
        speak(finalText);
    } else if  (message.includes('camera')) {
        window.open('camera:///');
        const finalText = "Opening Camera";
        speak(finalText);
    } else if  (message.includes('copilot')) {
        window.open('copilot:///');
        const finalText = "Opening Copilot";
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