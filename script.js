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
        speak("Good Morning Boss HOW MAY I HELP YOU...");
    } else if (hour >= 12 && hour < 17) {
        speak("Good Afternoon Master HOW MAY I HELP YOU...");
    } else {
        speak("Good Evening  how may i help you");
    }
}

window.addEventListener('load', () => {
    speak("HI IAM KUUVA YOUR VIRTUAL ASSISTANT...");
    wishMe();
});

// SpeechRecognition support check
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (!SpeechRecognition) {
    content.textContent = "Speech Recognition not supported in this browser.";
    btn.disabled = true;
} else {
    const recognition = new SpeechRecognition();

    recognition.onresult = (event) => {
        const currentIndex = event.resultIndex;
        const transcript = event.results[currentIndex][0].transcript;
        content.textContent = transcript;
        takeCommand(transcript.toLowerCase());
    };

    btn.addEventListener('click', () => {
        content.textContent = "Listening...";
        recognition.start();
    });

    function takeCommand(message) {
        if (message.includes('hey kuuva') || message.includes('hello kuuva')) {
            speak("Hello Sir, How May I Help You?");
        } 
        else if (message.includes("open google")) {
            window.open("https://google.com", "_blank");
            speak("Opening Google...");
        }
        else if (message.includes("open youtube")) {
            window.open("https://youtube.com", "_blank");
            speak("Opening Youtube...");
        } 
        else if (message.includes("open facebook")) {
            window.open("https://facebook.com", "_blank");
            speak("Opening Facebook...");
        } 
        else if (message.includes('what is') || message.includes('who is') || message.includes('what are')) {
            window.open(`https://www.google.com/search?q=${message.replace(" ", "+")}`, "_blank");
            const finalText = "This is what I found on the internet regarding " + message;
            speak(finalText);
        } 
        else if (message.includes('wikipedia')) {
            window.open(`https://en.wikipedia.org/wiki/${message.replace("wikipedia", "").trim()}`, "_blank");
            const finalText = "This is what I found on Wikipedia regarding " + message;
            speak(finalText);
        }
        else if (message.includes('time')) {
            const time = new Date().toLocaleString(undefined, { hour: "numeric", minute: "numeric" });
            const finalText = "The current time is " + time;
            speak(finalText);
        } 
        else if (message.includes('date')) {
            const date = new Date().toLocaleString(undefined, { month: "short", day: "numeric" });
            const finalText = "Today's date is " + date;
            speak(finalText);
        } 
        else if (message.includes('calculator')) {
            window.open('https://www.online-calculator.com/', '_blank');
            const finalText = "Opening Calculator";
            speak(finalText);
        }
        else if (message.includes('spotify')) {
            window.open('https://open.spotify.com/', '_blank');
            const finalText = "Opening Spotify";
            speak(finalText);
        }else if (message.includes('microsoft edge')) {
            window.open("https://www.microsoft.com/en-us/windows/microsoft-edge","_blank");
            const finalText = "Opening microsoftedge";
            speak(finalText);
        }else if (message.includes('score')||message.includes('cricket score')||message.includes('football score')) {
            window.open("https://www.cricbuzz.com","_blank");
            const finalText = "Opening cricbuzz";
            speak(finalText);
        }else  {
            window.open(`https://www.google.com/search?q=${message.replace(" ", "+")}`, "_blank");
            const finalText = "I found some information for " + message + " on Google";
            speak(finalText);
        }
    }
}




