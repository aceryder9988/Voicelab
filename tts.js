const textInput = document.getElementById("textInput");
const voiceSelect = document.getElementById("voiceSelect");
const speakBtn = document.getElementById("speakBtn");
const rate = document.getElementById("rate");
const pitch = document.getElementById("pitch");

let voices = [];

function loadVoices(){
    voices = speechSynthesis.getVoices();
    voiceSelect.innerHTML = "";
    voices.forEach((voice, i) => {
        const option = document.createElement("option");
        option.value = i;
        option.textContent = voice.name + " (" + voice.lang + ")";
        voiceSelect.appendChild(option);
    });
}

speechSynthesis.onvoiceschanged = loadVoices;

speakBtn.addEventListener("click", () => {
    if(textInput.value === ""){
        alert("Text likho pehle!");
        return;
    }

    const utter = new SpeechSynthesisUtterance(textInput.value);
    utter.voice = voices[voiceSelect.value];
    utter.rate = rate.value;
    utter.pitch = pitch.value;

    speechSynthesis.speak(utter);
});
