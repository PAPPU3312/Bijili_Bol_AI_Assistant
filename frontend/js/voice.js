(function () {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  function getLanguage() {
    const selected = document.getElementById("language").value;
    return selected === "bhojpuri" ? "hi-IN" : selected;
  }

  function start(onResult, onStatus, onError) {
    if (!SpeechRecognition) {
      onError("Speech recognition is not supported in this browser. Please use a recent version of Chrome or enter the number manually.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = getLanguage();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 3;

    recognition.onstart = () => onStatus("Listening… Speak your account number clearly.");
    recognition.onresult = (event) => {
      let transcript = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript + " ";
      }
      onResult(transcript.trim(), event.results[event.results.length - 1].isFinal);
    };
    recognition.onerror = (event) => {
      const messages = {
        "not-allowed": "Microphone permission was denied. Allow microphone access or type your number.",
        "no-speech": "No speech was detected. Please try again.",
        "network": "Speech recognition network error. Please try again or type your number."
      };
      onError(messages[event.error] || `Speech recognition error: ${event.error}`);
    };
    recognition.onend = () => onStatus("Microphone is ready when you are.");

    try {
      recognition.start();
    } catch (error) {
      onError("The microphone could not start. Please try again or type your account number.");
    }
  }

  function speak(message) {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(message);
    utterance.lang = getLanguage();

    // Select a matching installed voice when the browser provides one.
    const voices = window.speechSynthesis.getVoices();
    const prefix = utterance.lang.toLowerCase();
    const matchingVoice = voices.find((voice) => voice.lang.toLowerCase() === prefix)
      || voices.find((voice) => voice.lang.toLowerCase().startsWith(prefix.split("-")[0]));
    if (matchingVoice) utterance.voice = matchingVoice;

    window.speechSynthesis.speak(utterance);
  }

  window.BijliBolVoice = { start, speak };
})();
