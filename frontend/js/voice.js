
(function () {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  function getLanguage() {
    const languageElement = document.getElementById("language");

    if (!languageElement) return "en-IN";

    const selected = languageElement.value;
    return selected === "bhojpuri" ? "hi-IN" : selected;
  }

  function start(onResult, onStatus, onError) {
    if (!SpeechRecognition) {
      onError(
        "Speech recognition is not supported in this browser. Please use Chrome or enter your number manually."
      );
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = getLanguage();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.maxAlternatives = 3;

    // Store all recognized speech segments.
    const segments = [];

    let silenceTimer = null;
    let latestTranscript = "";
    let hasError = false;

    function getCompleteTranscript() {
      return segments
        .filter(Boolean)
        .join(" ")
        .replace(/\s+/g, " ")
        .trim();
    }

    function clearSilenceTimer() {
      if (silenceTimer) {
        clearTimeout(silenceTimer);
        silenceTimer = null;
      }
    }

    function stopAfterSilence() {
      clearSilenceTimer();

      // Allow short pauses between spoken digits.
      silenceTimer = setTimeout(() => {
        try {
          recognition.stop();
        } catch (error) {
          // Recognition may already have stopped.
        }
      }, 2500);
    }

    recognition.onstart = () => {
      onStatus("Listening… Speak your complete account number.");
    };

    recognition.onresult = (event) => {
      for (
        let i = event.resultIndex;
        i < event.results.length;
        i++
      ) {
        const result = event.results[i];

        if (result && result[0]) {
          segments[i] = result[0].transcript.trim();
        }
      }

      latestTranscript = getCompleteTranscript();

      if (latestTranscript) {
        // Display the growing transcript.
        // Do not submit incomplete digits here.
        onResult(latestTranscript, false);

        // Stop after the user finishes speaking.
        stopAfterSilence();
      }
    };

    recognition.onerror = (event) => {
      hasError = true;
      clearSilenceTimer();

      const messages = {
        "not-allowed":
          "Microphone permission was denied. Allow microphone access or type your number.",

        "service-not-allowed":
          "Speech recognition service is not allowed. Check browser permissions.",

        "no-speech":
          "No speech was detected. Please try again.",

        "network":
          "Speech recognition network error. Check your internet connection and try again.",

        "audio-capture":
          "No working microphone was detected. Check your microphone connection.",

        "aborted":
          "Speech recognition was interrupted. Please try again."
      };

      onError(
        messages[event.error] ||
        `Speech recognition error: ${event.error}`
      );
    };

    recognition.onend = () => {
      clearSilenceTimer();

      if (!hasError) {
        const completeTranscript =
          getCompleteTranscript() || latestTranscript;

        // Submit the complete transcript only after recognition ends.
        if (completeTranscript) {
          onResult(completeTranscript, true);
        }

        onStatus("Microphone is ready when you are.");
      }
    };

    try {
      recognition.start();
    } catch (error) {
      clearSilenceTimer();

      onError(
        "The microphone could not start. Please try again or type your account number."
      );
    }
  }

  function speak(message) {
    if (!("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(message);
    utterance.lang = getLanguage();

    const voices = window.speechSynthesis.getVoices();
    const prefix = utterance.lang.toLowerCase();

    const matchingVoice =
      voices.find(
        (voice) => voice.lang.toLowerCase() === prefix
      ) ||
      voices.find(
        (voice) =>
          voice.lang.toLowerCase().startsWith(
            prefix.split("-")[0]
          )
      );

    if (matchingVoice) {
      utterance.voice = matchingVoice;
    }

    window.speechSynthesis.speak(utterance);
  }

  window.BijliBolVoice = {
    start,
    speak
  };
})();
