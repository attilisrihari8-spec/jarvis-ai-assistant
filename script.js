
/* =========================================
   J.I.M.M.Y. — ADVANCED VOICE SYSTEM
   ========================================= */

const micBtn = document.getElementById("micBtn");
const sendBtn = document.getElementById("sendBtn");
const userInput = document.getElementById("userInput");
const messages = document.getElementById("messages");
const statusText = document.getElementById("status");
const core = document.getElementById("core");

let language = "en-IN";
let recognition = null;
let listening = false;

const SpeechRecognition =
  window.SpeechRecognition ||
  window.webkitSpeechRecognition;

/* STATUS */

function setStatus(text) {
  statusText.textContent = text;
}

/* MESSAGE SYSTEM */

function addMessage(sender, text) {
  const p = document.createElement("p");
  p.textContent = sender + ": " + text;
  messages.appendChild(p);
  messages.scrollTop = messages.scrollHeight;
}

/* VOICE RESPONSE */

function speak(text) {
  if (!("speechSynthesis" in window)) return;

  speechSynthesis.cancel();

  const voice = new SpeechSynthesisUtterance(text);

  voice.lang = language;
  voice.rate = 0.95;
  voice.pitch = 1;
  voice.volume = 1;

  voice.onstart = () => {
    document.body.classList.add("jimmy-speaking");
  };

  voice.onend = () => {
    document.body.classList.remove("jimmy-speaking");
  };

  speechSynthesis.speak(voice);
}

/* JIMMY RESPONSE */

function reply(text) {
  addMessage("JIMMY", text);
  speak(text);
}

/* COMMAND PROCESSING */

function processMessage(text) {
  text = text.trim();

  if (!text) return;

  addMessage("YOU", text);

  const msg = text.toLowerCase();

  if (
    msg.includes("hello") ||
    msg.includes("hi") ||
    msg.includes("hey")
  ) {
    reply("Hello sir! JIMMY systems are online. How can I help you?");
  }

  else if (
    msg.includes("your name") ||
    msg.includes("who are you")
  ) {
    reply("I am JIMMY, your personal voice assistant.");
  }

  else if (
    msg.includes("time") ||
    msg.includes("what time")
  ) {
    reply("The current time is " +
      new Date().toLocaleTimeString("en-IN"));
  }

  else if (
    msg.includes("date") ||
    msg.includes("today")
  ) {
    reply("Today's date is " +
      new Date().toLocaleDateString("en-IN"));
  }

  else if (
    msg.includes("how are you")
  ) {
    reply("All systems are running normally, sir.");
  }

  else if (
    msg.includes("help")
  ) {
    reply("You can ask my name, the date, the time, or use my voice and messaging controls.");
  }

  else if (
    msg.includes("thank you") ||
    msg.includes("thanks")
  ) {
    reply("You're welcome, sir. Always ready to assist.");
  }

  else if (
    msg.includes("open youtube")
  ) {
    reply("Opening YouTube.");
    window.open("https://www.youtube.com", "_blank");
  }

  else if (
    msg.includes("open google")
  ) {
    reply("Opening Google.");
    window.open("https://www.google.com", "_blank");
  }

  else if (
    msg.includes("నమస్కారం")
  ) {
    reply("నమస్కారం సర్! నేను మీ JIMMY సహాయకుడిని.");
  }

  else if (
    msg.includes("నీ పేరు")
  ) {
    reply("నా పేరు జిమ్మీ. నేను మీ వ్యక్తిగత AI సహాయకుడిని.");
  }

  else if (
    msg.includes("సమయం")
  ) {
    reply("ప్రస్తుత సమయం " +
      new Date().toLocaleTimeString("te-IN"));
  }

  else {
    reply(
      "I received your message, sir. This version supports basic built-in commands. Connect an AI backend to enable intelligent open-ended conversations."
    );
  }
}

/* SEND MESSAGE */

sendBtn.addEventListener("click", () => {
  processMessage(userInput.value);
  userInput.value = "";
  userInput.focus();
});

userInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    sendBtn.click();
  }
});

/* SPEECH RECOGNITION */

if (SpeechRecognition) {
  recognition = new SpeechRecognition();

  recognition.continuous = false;
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.onstart = () => {
    listening = true;
    micBtn.textContent = "🔵 LISTENING...";
    setStatus("LISTENING...");
    document.body.classList.add("jimmy-listening");
  };

  recognition.onresult = (event) => {
    const transcript =
      event.results[0][0].transcript;

    userInput.value = transcript;

    setStatus("PROCESSING...");

    processMessage(transcript);

    userInput.value = "";
  };

  recognition.onerror = (event) => {
    setStatus("VOICE ERROR: " + event.error);
  };

  recognition.onend = () => {
    listening = false;

    micBtn.textContent = "🎙️ SPEAK TO JIMMY";

    document.body.classList.remove("jimmy-listening");

    if (!statusText.textContent.startsWith("VOICE ERROR")) {
      setStatus("SYSTEM ONLINE");
    }
  };

  micBtn.addEventListener("click", () => {
    if (listening) {
      recognition.stop();
      return;
    }

    try {
      recognition.lang = language;
      recognition.start();
    } catch (error) {
      setStatus("MICROPHONE BUSY");
    }
  });

} else {
  micBtn.disabled = true;
  setStatus("VOICE NOT SUPPORTED - USE CHROME");
}

/* LANGUAGE SWITCH */

const langBtn = document.createElement("button");

langBtn.id = "langBtn";
langBtn.textContent = "🌐 English";
langBtn.style.width = "100%";
langBtn.style.marginTop = "12px";

micBtn.insertAdjacentElement("afterend", langBtn);

langBtn.addEventListener("click", () => {
  language = language === "en-IN" ? "te-IN" : "en-IN";

  langBtn.textContent =
    language === "en-IN" ? "🌐 English" : "🌐 తెలుగు";

  if (recognition && listening) {
    recognition.stop();
  }

  if ("speechSynthesis" in window) {
    speechSynthesis.cancel();
  }

  addMessage(
    "SYSTEM",
    language === "en-IN"
      ? "English selected"
      : "తెలుగు భాష ఎంపిక చేయబడింది"
  );
});

/* JIMMY CORE */

core.addEventListener("click", () => {
  reply(
    language === "en-IN"
      ? "Hello sir. JIMMY systems are online. I am ready."
      : "నమస్కారం సర్! జిమ్మీ సిస్టమ్స్ సిద్ధంగా ఉన్నాయి."
  );
});

/* INITIALIZATION */

setStatus("SYSTEM ONLINE");

addMessage(
  "SYSTEM",
  "JIMMY Advanced Voice System initialized successfully."
);
