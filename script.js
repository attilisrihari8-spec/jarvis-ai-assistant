
const micBtn = document.getElementById("micBtn");
const sendBtn = document.getElementById("sendBtn");
const userInput = document.getElementById("userInput");
const messages = document.getElementById("messages");
const statusText = document.getElementById("status");
const core = document.getElementById("core");

let language = "en-IN";

function speak(text) {
  speechSynthesis.cancel();

  const voice = new SpeechSynthesisUtterance(text);
  voice.lang = language;
  voice.rate = 0.95;
  voice.pitch = 1;

  speechSynthesis.speak(voice);
}

function addMessage(sender, text) {
  const p = document.createElement("p");
  p.textContent = sender + ": " + text;
  messages.appendChild(p);
}

function reply(text) {
  addMessage("JIMMY", text);
  speak(text);
}

function processMessage(text) {
  if (!text.trim()) return;

  addMessage("YOU", text);

  const msg = text.toLowerCase();

  if (msg.includes("hello") || msg.includes("hi")) {
    reply("Hello sir. Jimmy is ready to assist you.");
  } else if (msg.includes("your name")) {
    reply("My name is Jimmy, your personal AI assistant.");
  } else if (msg.includes("time")) {
    reply("The current time is " +
      new Date().toLocaleTimeString());
  } else if (msg.includes("నీ పేరు")) {
    reply("నా పేరు జిమ్మీ. నేను మీ వ్యక్తిగత సహాయకుడిని.");
  } else if (msg.includes("నమస్కారం")) {
    reply("నమస్కారం సర్! నేను మీకు ఎలా సహాయం చేయగలను?");
  } else {
    reply("I heard you, sir. My AI brain will be connected soon.");
  }
}

sendBtn.addEventListener("click", () => {
  processMessage(userInput.value);
  userInput.value = "";
});

userInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") sendBtn.click();
});

const SpeechRecognition =
  window.SpeechRecognition ||
  window.webkitSpeechRecognition;

if (SpeechRecognition) {
  const recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.interimResults = false;

  micBtn.addEventListener("click", () => {
    recognition.lang = language;
    recognition.start();
    statusText.textContent = "LISTENING...";
  });

  recognition.onresult = (event) => {
    const text = event.results[0][0].transcript;
    userInput.value = text;
    statusText.textContent = "SYSTEM ONLINE";
    processMessage(text);
    userInput.value = "";
  };

  recognition.onerror = () => {
    statusText.textContent = "MICROPHONE ERROR";
  };

  recognition.onend = () => {
    if (statusText.textContent === "LISTENING...") {
      statusText.textContent = "SYSTEM ONLINE";
    }
  };
} else {
  micBtn.disabled = true;
  statusText.textContent = "VOICE NOT SUPPORTED";
}

micBtn.insertAdjacentHTML(
  "afterend",
  '<button id="langBtn" style="margin-top:12px;width:100%">🌐 English</button>'
);

document.getElementById("langBtn").addEventListener("click", (e) => {
  language = language === "en-IN" ? "te-IN" : "en-IN";
  e.target.textContent =
    language === "en-IN" ? "🌐 English" : "🌐 తెలుగు";
  speechSynthesis.cancel();
});

core.addEventListener("click", () => {
  speak("Hello sir. Jimmy systems are online.");
});
