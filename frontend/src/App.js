import { useState, useRef } from "react";

function App() {
  const [text, setText] = useState("");
  const [reply, setReply] = useState("");
  const [listening, setListening] = useState(false);

  const recognitionRef = useRef(
    new (window.SpeechRecognition ||
      window.webkitSpeechRecognition)()
  );

  const recognition = recognitionRef.current;
  recognition.lang = "en-US";

  const speak = (msg) => {
    const speech = new SpeechSynthesisUtterance(msg);
    window.speechSynthesis.speak(speech);
  };

  const handleCommand = (cmd) => {
    let response = "I didn't understand";

    if (cmd.includes("open youtube")) {
      window.open("https://youtube.com", "_blank");
      response = "Opening YouTube";
    }

    else if (cmd.includes("open google")) {
      window.open("https://google.com", "_blank");
      response = "Opening Google";
    }

    else if (cmd.includes("time")) {
      response = new Date().toLocaleTimeString();
    }

    setReply(response);
    speak(response);
  };

  const startListening = () => {
    if (listening) return;
    recognition.start();
    setListening(true);
  };

  recognition.onresult = (e) => {
    const voiceText = e.results[0][0].transcript.toLowerCase();
    setText(voiceText);

    handleCommand(voiceText);
  };

  recognition.onend = () => {
    setListening(false);
  };

  return (
    <div style={{ textAlign: "center", marginTop: 50 }}>
      <h1>🤖 Jarvis AI</h1>

      <button
        onClick={startListening}
        style={{
          padding: 15,
          fontSize: 18,
          cursor: "pointer",
          background: listening ? "red" : "green",
          color: "white",
          border: "none",
          borderRadius: 10
        }}
      >
        {listening ? "Listening..." : "🎤 Speak"}
      </button>

      <h3>You said: {text}</h3>
      <h2>Jarvis: {reply}</h2>
    </div>
  );
}

export default App;
