// Character Counter
const input = document.getElementById("inputText");
const counter = document.getElementById("charCount");

if (input && counter) {
    input.addEventListener("input", () => {
        counter.textContent = input.value.length + " Characters";
    });
}

// Copy Translation
const copyBtn = document.getElementById("copyBtn");

if (copyBtn) {
    copyBtn.addEventListener("click", () => {
        const output = document.getElementById("outputText");
        if (output) {
            navigator.clipboard.writeText(output.value);
            alert("Copied!");
        }
    });
}

// Clear Text
const clearBtn = document.getElementById("clearBtn");

if (clearBtn) {
    clearBtn.addEventListener("click", () => {
        input.value = "";
        counter.textContent = "0 Characters";
    });
}

// Speak Translation
const speakBtn = document.getElementById("speakBtn");

if (speakBtn) {
    speakBtn.addEventListener("click", () => {
        const output = document.getElementById("outputText");
        if (output && output.value.trim() !== "") {
            const speech = new SpeechSynthesisUtterance(output.value);
            window.speechSynthesis.speak(speech);
        }
    });
}
// Dark Mode
const darkBtn = document.getElementById("darkBtn");

if (darkBtn) {
    darkBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark");
    });
}
// Voice Input
const voiceBtn = document.getElementById("voiceBtn");

if (voiceBtn) {
    voiceBtn.addEventListener("click", () => {

        const SpeechRecognition =
            window.SpeechRecognition || window.webkitSpeechRecognition;

        if (!SpeechRecognition) {
            alert("Your browser does not support Voice Recognition.");
            return;
        }

        const recognition = new SpeechRecognition();

        recognition.lang = "en-US";

        recognition.start();

        recognition.onresult = (event) => {
            input.value = event.results[0][0].transcript;
            counter.textContent = input.value.length + " Characters";
        };

    });
}
// Swap Languages
const swapBtn = document.getElementById("swapBtn");

if (swapBtn) {
    swapBtn.addEventListener("click", () => {

        const source = document.getElementById("source");
        const target = document.getElementById("target");

        // Swap selected languages
        const tempLang = source.value;
        source.value = target.value;
        target.value = tempLang;

        // Swap text if translation exists
        const output = document.getElementById("outputText");

        if (output) {
            const tempText = input.value;
            input.value = output.value;
            output.value = tempText;
            counter.textContent = input.value.length + " Characters";
        }
    });
}