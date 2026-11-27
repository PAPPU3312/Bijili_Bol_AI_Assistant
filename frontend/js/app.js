(() => {
  const $ = (id) => document.getElementById(id);
  let currentBill = null;
  let reminderTimer = null;

  const translations = {
    "hi-IN": {
      eyebrow:"सरल। आवाज़ से चलने वाला। सबके लिए।", headline:"बोलकर अपना बिजली बिल भरने की प्रक्रिया शुरू करें।",
      subheadline:"लंबा खाता नंबर टाइप करने की ज़रूरत नहीं। बोलिए, जाँचिए और आगे बढ़िए।",
      languageLabel:"भाषा चुनें", stepOne:"चरण 1", voiceTitle:"अपना खाता नंबर बताइए",
      voiceHelp:"माइक दबाएँ और अपना 10–12 अंकों का बिजली खाता नंबर बोलें।", startSpeaking:"बोलना शुरू करें",
      micReady:"माइक्रोफ़ोन तैयार है।", or:"या", accountLabel:"खाता नंबर लिखें", findBill:"बिल खोजें",
      privacy:"इस प्रोटोटाइप में आवाज़ आपके ब्राउज़र में प्रोसेस होती है; सर्वर पर अपलोड नहीं होती।",
      stepTwo:"चरण 2", billTitle:"आपका बिजली बिल", consumer:"उपभोक्ता", account:"खाता नंबर",
      dueDate:"अंतिम तारीख", amountDue:"देय राशि", confirmHelp:"आगे बढ़ने से पहले खाता नंबर और राशि ध्यान से जाँचें।",
      continuePayment:"डेमो भुगतान जारी रखें", stepThree:"चरण 3", paymentTitle:"डेमो भुगतान की पुष्टि करें",
      pinHelp:"भुगतान का डेमो चलाने के लिए 4 अंकों का डेमो PIN डालें।", pinLabel:"डेमो PIN",
      payNow:"भुगतान का डेमो चलाएँ", receiptTitle:"डेमो भुगतान सफल", startAgain:"फिर से शुरू करें",
      footer:"सुलभ नागरिक सेवाओं के लिए हैकाथॉन प्रोटोटाइप।",
      disclaimer:"केवल डेमो: नकली बिल और सिम्युलेटेड भुगतान। कोई वास्तविक बिल नहीं भरा जाता और पैसे ट्रांसफर नहीं होते。",
      invalidAccount:"कृपया 10–12 अंकों का खाता नंबर दर्ज करें। हर अंक जाँच लें。",
      heard:"सुना गया", noDigits:"कोई अंक नहीं", retry:"कृपया नंबर जाँचें और फिर बोलें या इसे टाइप करें。",
      readback:"कृपया पुष्टि करें: खाता नंबर {account}, राशि {amount} रुपये, अंतिम तारीख {date}।",
      billSpoken:"आपके बिल की राशि {amount} रुपये है। अंतिम तारीख {date} है। स्क्रीन पर विवरण जाँचें。",
      reminder:"याद दिलाना: कृपया डेमो भुगतान पूरा करें या रद्द करें。",
      success:"आपका डेमो भुगतान सफल रहा। कोई पैसा ट्रांसफर नहीं हुआ。",
      receiptLabels:["रसीद आईडी","खाता नंबर","उपभोक्ता","डेमो राशि","समय","स्थिति"],
      startingMic:"माइक्रोफ़ोन शुरू हो रहा है…", listening:"सुन रहा है… अपना खाता नंबर साफ़ बोलें。"
    },
    "en-IN": {
      eyebrow:"SIMPLE. VOICE-FIRST. ACCESSIBLE.", headline:"Pay your electricity bill by speaking.",
      subheadline:"No need to type a long account number. Just speak, verify and continue.",
      languageLabel:"Choose language", stepOne:"STEP 1", voiceTitle:"Tell us your account number",
      voiceHelp:"Tap the microphone and say your 10–12 digit electricity account number.", startSpeaking:"Start speaking",
      micReady:"Microphone is ready when you are.", or:"OR", accountLabel:"Enter account number", findBill:"Find bill",
      privacy:"Your microphone audio is processed by your browser in this prototype; it is not uploaded to our server.",
      stepTwo:"STEP 2", billTitle:"Your electricity bill", consumer:"Consumer", account:"Account number",
      dueDate:"Due date", amountDue:"Amount due", confirmHelp:"Check the account number and amount carefully before continuing.",
      continuePayment:"Continue to demo payment", stepThree:"STEP 3", paymentTitle:"Confirm demo payment",
      pinHelp:"Enter the 4-digit demo PIN to simulate payment.", pinLabel:"Demo PIN", payNow:"Simulate payment",
      receiptTitle:"Demo payment successful", startAgain:"Start again", footer:"A hackathon prototype for accessible civic services.",
      disclaimer:"Demo only: mock bills and simulated payments. No real electricity bill is paid and no money is transferred.",
      invalidAccount:"Please provide a 10–12 digit account number. Check every digit before searching.",
      heard:"Heard", noDigits:"no digits", retry:"Please check the number and try again, or type it manually.",
      readback:"Please confirm: account {account}, amount ₹{amount}, due {date}.",
      billSpoken:"Your bill amount is {amount} rupees. The due date is {date}. Please check the details on screen.",
      reminder:"Reminder: please complete or cancel your demo payment.",
      success:"Your demo payment was successful. No money was transferred.",
      receiptLabels:["Receipt ID","Account number","Consumer","Demo amount","Time","Status"],
      startingMic:"Starting microphone…", listening:"Listening… Speak your account number clearly."
    },
    "mr-IN": {
      eyebrow:"सोपे. आवाजाद्वारे वापरण्यायोग्य. सर्वांसाठी.", headline:"बोलून तुमचे वीज बिल भरण्याची प्रक्रिया सुरू करा.",
      subheadline:"मोठा खाते क्रमांक टाइप करण्याची गरज नाही. बोला, तपासा आणि पुढे जा.",
      languageLabel:"भाषा निवडा", stepOne:"टप्पा १", voiceTitle:"तुमचा खाते क्रमांक सांगा",
      voiceHelp:"माइक दाबा आणि तुमचा १०–१२ अंकी वीज खाते क्रमांक सांगा.", startSpeaking:"बोलायला सुरुवात करा",
      micReady:"मायक्रोफोन तयार आहे.", or:"किंवा", accountLabel:"खाते क्रमांक टाइप करा", findBill:"बिल शोधा",
      privacy:"या प्रोटोटाइपमध्ये आवाज तुमच्या ब्राउझरमध्ये प्रक्रिया केला जातो; सर्व्हरवर अपलोड केला जात नाही.",
      stepTwo:"टप्पा २", billTitle:"तुमचे वीज बिल", consumer:"ग्राहक", account:"खाते क्रमांक",
      dueDate:"अंतिम तारीख", amountDue:"देय रक्कम", confirmHelp:"पुढे जाण्यापूर्वी खाते क्रमांक आणि रक्कम काळजीपूर्वक तपासा.",
      continuePayment:"डेमो पेमेंटकडे जा", stepThree:"टप्पा ३", paymentTitle:"डेमो पेमेंटची पुष्टी करा",
      pinHelp:"पेमेंटचा डेमो करण्यासाठी ४ अंकी डेमो PIN टाका.", pinLabel:"डेमो PIN",
      payNow:"पेमेंटचा डेमो करा", receiptTitle:"डेमो पेमेंट यशस्वी", startAgain:"पुन्हा सुरू करा",
      footer:"सुलभ नागरी सेवांसाठी हॅकाथॉन प्रोटोटाइप.",
      disclaimer:"फक्त डेमो: बनावट बिल आणि सिम्युलेटेड पेमेंट. खरे वीज बिल भरले जात नाही आणि पैसे हस्तांतरित होत नाहीत.",
      invalidAccount:"कृपया १०–१२ अंकी खाते क्रमांक द्या. शोधण्यापूर्वी प्रत्येक अंक तपासा.",
      heard:"ऐकले", noDigits:"अंक ऐकू आले नाहीत", retry:"क्रमांक तपासून पुन्हा बोला किंवा तो टाइप करा.",
      readback:"कृपया खात्री करा: खाते क्रमांक {account}, रक्कम {amount} रुपये, अंतिम तारीख {date}.",
      billSpoken:"तुमच्या बिलाची रक्कम {amount} रुपये आहे. अंतिम तारीख {date} आहे. स्क्रीनवरील तपशील तपासा.",
      reminder:"आठवण: कृपया डेमो पेमेंट पूर्ण करा किंवा रद्द करा.",
      success:"तुमचे डेमो पेमेंट यशस्वी झाले. कोणतेही पैसे हस्तांतरित झाले नाहीत.",
      receiptLabels:["पावती क्रमांक","खाते क्रमांक","ग्राहक","डेमो रक्कम","वेळ","स्थिती"],
      startingMic:"मायक्रोफोन सुरू होत आहे…", listening:"ऐकत आहे… तुमचा खाते क्रमांक स्पष्ट सांगा."
    },
    "te-IN": {
      eyebrow:"సులభం. వాయిస్ ద్వారా. అందరికీ.", headline:"మాట్లాడి మీ విద్యుత్ బిల్లు చెల్లింపు ప్రారంభించండి.",
      subheadline:"పొడవైన ఖాతా నంబర్ టైప్ చేయాల్సిన అవసరం లేదు. చెప్పండి, తనిఖీ చేయండి, కొనసాగండి.",
      languageLabel:"భాషను ఎంచుకోండి", stepOne:"దశ 1", voiceTitle:"మీ ఖాతా నంబర్ చెప్పండి",
      voiceHelp:"మైక్ నొక్కి మీ 10–12 అంకెల విద్యుత్ ఖాతా నంబర్ చెప్పండి.", startSpeaking:"మాట్లాడటం ప్రారంభించండి",
      micReady:"మైక్రోఫోన్ సిద్ధంగా ఉంది.", or:"లేదా", accountLabel:"ఖాతా నంబర్ నమోదు చేయండి", findBill:"బిల్లును కనుగొనండి",
      privacy:"ఈ ప్రోటోటైప్‌లో మీ బ్రౌజర్‌లోనే వాయిస్ ప్రాసెస్ అవుతుంది; సర్వర్‌కు అప్‌లోడ్ చేయబడదు.",
      stepTwo:"దశ 2", billTitle:"మీ విద్యుత్ బిల్లు", consumer:"వినియోగదారు", account:"ఖాతా నంబర్",
      dueDate:"చివరి తేదీ", amountDue:"చెల్లించవలసిన మొత్తం", confirmHelp:"కొనసాగించే ముందు ఖాతా నంబర్ మరియు మొత్తాన్ని జాగ్రత్తగా తనిఖీ చేయండి.",
      continuePayment:"డెమో చెల్లింపుకు కొనసాగండి", stepThree:"దశ 3", paymentTitle:"డెమో చెల్లింపును నిర్ధారించండి",
      pinHelp:"చెల్లింపును అనుకరించడానికి 4 అంకెల డెమో PIN నమోదు చేయండి.", pinLabel:"డెమో PIN",
      payNow:"డెమో చెల్లింపు చేయండి", receiptTitle:"డెమో చెల్లింపు విజయవంతమైంది", startAgain:"మళ్లీ ప్రారంభించండి",
      footer:"అందుబాటులో ఉండే పౌర సేవల కోసం హ్యాకథాన్ ప్రోటోటైప్.",
      disclaimer:"డెమో మాత్రమే: నమూనా బిల్లులు, అనుకరణ చెల్లింపులు. నిజమైన విద్యుత్ బిల్లు చెల్లించబడదు; డబ్బు బదిలీ కాదు.",
      invalidAccount:"దయచేసి 10–12 అంకెల ఖాతా నంబర్ నమోదు చేయండి. ప్రతి అంకెను తనిఖీ చేయండి.",
      heard:"విన్నది", noDigits:"అంకెలు వినిపించలేదు", retry:"నంబర్ తనిఖీ చేసి మళ్లీ చెప్పండి లేదా టైప్ చేయండి.",
      readback:"దయచేసి నిర్ధారించండి: ఖాతా నంబర్ {account}, మొత్తం {amount} రూపాయలు, చివరి తేదీ {date}.",
      billSpoken:"మీ బిల్లు మొత్తం {amount} రూపాయలు. చివరి తేదీ {date}. స్క్రీన్‌పై వివరాలను తనిఖీ చేయండి.",
      reminder:"గుర్తుచేసుకోవడం: డెమో చెల్లింపును పూర్తి చేయండి లేదా రద్దు చేయండి.",
      success:"మీ డెమో చెల్లింపు విజయవంతమైంది. డబ్బు బదిలీ కాలేదు.",
      receiptLabels:["రసీదు ID","ఖాతా నంబర్","వినియోగదారు","డెమో మొత్తం","సమయం","స్థితి"],
      startingMic:"మైక్రోఫోన్ ప్రారంభమవుతోంది…", listening:"వింటున్నాను… మీ ఖాతా నంబర్ స్పష్టంగా చెప్పండి."
    },
    "ta-IN": {
      eyebrow:"எளிமை. குரல் வழி. அனைவருக்கும்.", headline:"பேசுவதன் மூலம் உங்கள் மின்சாரக் கட்டணத்தைச் செலுத்தத் தொடங்குங்கள்.",
      subheadline:"நீண்ட கணக்கு எண்ணைத் தட்டச்சு செய்ய வேண்டாம். பேசுங்கள், சரிபார்த்து தொடருங்கள்.",
      languageLabel:"மொழியைத் தேர்ந்தெடுக்கவும்", stepOne:"படி 1", voiceTitle:"உங்கள் கணக்கு எண்ணைக் கூறுங்கள்",
      voiceHelp:"மைக் பொத்தானை அழுத்தி உங்கள் 10–12 இலக்க மின்சாரக் கணக்கு எண்ணைக் கூறுங்கள்.", startSpeaking:"பேசத் தொடங்குங்கள்",
      micReady:"மைக்ரோஃபோன் தயாராக உள்ளது.", or:"அல்லது", accountLabel:"கணக்கு எண்ணை உள்ளிடவும்", findBill:"கட்டணத்தைத் தேடுங்கள்",
      privacy:"இந்த முன்மாதிரியில் குரல் உங்கள் உலாவியிலேயே செயலாக்கப்படுகிறது; சேவையகத்தில் பதிவேற்றப்படாது.",
      stepTwo:"படி 2", billTitle:"உங்கள் மின்சாரக் கட்டணம்", consumer:"வாடிக்கையாளர்", account:"கணக்கு எண்",
      dueDate:"கடைசி தேதி", amountDue:"செலுத்த வேண்டிய தொகை", confirmHelp:"தொடர்வதற்கு முன் கணக்கு எண்ணையும் தொகையையும் கவனமாகச் சரிபார்க்கவும்.",
      continuePayment:"செயல்முறை கட்டணத்திற்குத் தொடரவும்", stepThree:"படி 3", paymentTitle:"செயல்முறை கட்டணத்தை உறுதிப்படுத்தவும்",
      pinHelp:"கட்டணத்தைச் சோதிக்க 4 இலக்க டெமோ PIN-ஐ உள்ளிடவும்.", pinLabel:"டெமோ PIN",
      payNow:"டெமோ கட்டணத்தைச் செய்க", receiptTitle:"டெமோ கட்டணம் வெற்றிகரமாக முடிந்தது", startAgain:"மீண்டும் தொடங்கவும்",
      footer:"அணுகக்கூடிய குடிமக்கள் சேவைகளுக்கான ஹேக்கத்தான் முன்மாதிரி.",
      disclaimer:"டெமோ மட்டும்: மாதிரி பில்கள் மற்றும் உருவகப்படுத்தப்பட்ட கட்டணங்கள். உண்மையான மின்சாரக் கட்டணம் செலுத்தப்படாது; பணம் மாற்றப்படாது.",
      invalidAccount:"தயவுசெய்து 10–12 இலக்கக் கணக்கு எண்ணை உள்ளிடவும். ஒவ்வொரு இலக்கத்தையும் சரிபார்க்கவும்.",
      heard:"கேட்டது", noDigits:"எண்கள் கேட்கவில்லை", retry:"எண்ணைச் சரிபார்த்து மீண்டும் சொல்லவும் அல்லது தட்டச்சு செய்யவும்.",
      readback:"தயவுசெய்து உறுதிப்படுத்தவும்: கணக்கு எண் {account}, தொகை {amount} ரூபாய், கடைசி தேதி {date}.",
      billSpoken:"உங்கள் கட்டணத் தொகை {amount} ரூபாய். கடைசி தேதி {date}. திரையில் உள்ள விவரங்களைச் சரிபார்க்கவும்.",
      reminder:"நினைவூட்டல்: டெமோ கட்டணத்தை முடிக்கவும் அல்லது ரத்து செய்யவும்.",
      success:"உங்கள் டெமோ கட்டணம் வெற்றிகரமாக முடிந்தது. பணம் எதுவும் மாற்றப்படவில்லை.",
      receiptLabels:["ரசீது ID","கணக்கு எண்","வாடிக்கையாளர்","டெமோ தொகை","நேரம்","நிலை"],
      startingMic:"மைக்ரோஃபோன் தொடங்குகிறது…", listening:"கேட்கிறது… உங்கள் கணக்கு எண்ணைத் தெளிவாகச் சொல்லுங்கள்."
    }
  };

  function selectedLanguage() {
    const value = $("language").value;
    return value === "bhojpuri" ? "hi-IN" : value;
  }
  function currentText() {
    return translations[selectedLanguage()] || translations["en-IN"];
  }
  function format(template, values = {}) {
    return template.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? "");
  }
  function applyLanguage() {
    const lang = currentText();
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;
      if (lang[key]) element.textContent = lang[key];
    });
    document.documentElement.lang = selectedLanguage();
  }
  function showMessage(message) {
    $("appMessage").textContent = message || "";
  }

  function normalizeNativeDigits(text) {
    const digitRanges = [
      [0x0966, 0x096F], // Devanagari
      [0x09E6, 0x09EF], // Bengali
      [0x0A66, 0x0A6F], // Gurmukhi
      [0x0AE6, 0x0AEF], // Gujarati
      [0x0B66, 0x0B6F], // Odia
      [0x0BE6, 0x0BEF], // Tamil
      [0x0C66, 0x0C6F], // Telugu
      [0x0CE6, 0x0CEF], // Kannada
      [0x0D66, 0x0D6F]  // Malayalam
    ];
    return Array.from(text).map((char) => {
      const code = char.codePointAt(0);
      for (const [start, end] of digitRanges) {
        if (code >= start && code <= end) return String(code - start);
      }
      return char;
    }).join("");
  }

  function extractDigits(text) {
    const digitWords = {
      zero:"0", oh:"0", one:"1", two:"2", to:"2", too:"2", three:"3", four:"4",
      for:"4", five:"5", six:"6", seven:"7", eight:"8", ate:"8", nine:"9",
      शून्य:"0", एक:"1", दो:"2", तीन:"3", चार:"4", पांच:"5", पाँच:"5",
      छह:"6", छः:"6", सात:"7", आठ:"8", नौ:"9",
      शून्य:"0", शुन्य:"0", एक:"1", दोन:"2", तीन:"3", चार:"4", पाच:"5",
      सहा:"6", सात:"7", आठ:"8", नऊ:"9"
    };
    let normalized = normalizeNativeDigits(text).toLowerCase();
    Object.entries(digitWords).forEach(([word, digit]) => {
      normalized = normalized.replace(new RegExp(`(^|[^\\p{L}])${word}(?=$|[^\\p{L}])`, "giu"), `$1${digit}`);
    });
    return normalized.replace(/\D/g, "").slice(0, 12);
  }

  async function lookupBill(accountNumber) {
    showMessage("");
    const lang = currentText();
    if (!/^\d{10,12}$/.test(accountNumber)) {
      showMessage(lang.invalidAccount);
      return;
    }
    try {
      const result = await window.BijliBolAPI.getBill(accountNumber);
      currentBill = result.bill;
      $("consumerName").textContent = currentBill.consumer_name;
      $("billAccount").textContent = currentBill.account_number;
      $("billDue").textContent = currentBill.due_date;
      $("billAmount").textContent = `₹${Number(currentBill.amount).toLocaleString("en-IN")}`;
      $("readback").textContent = format(lang.readback, {
        account: currentBill.account_number, amount: currentBill.amount, date: currentBill.due_date
      });
      $("billSection").classList.remove("hidden");
      $("paymentSection").classList.add("hidden");
      $("receiptSection").classList.add("hidden");
      window.BijliBolVoice.speak(format(lang.billSpoken, {
        amount: currentBill.amount, date: currentBill.due_date
      }));
      $("billSection").scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (error) {
      currentBill = null;
      $("billSection").classList.add("hidden");
      showMessage(error.message);
    }
  }

  $("micButton").addEventListener("click", () => {
    showMessage("");
    const lang = currentText();
    $("micButton").classList.add("listening");
    $("voiceStatus").textContent = lang.startingMic;
    window.BijliBolVoice.start(
      (transcript, isFinal) => {
        $("voiceStatus").textContent = `${lang.heard}: ${transcript}`;
        const digits = extractDigits(transcript);
        if (digits.length >= 10 && isFinal) {
          $("accountInput").value = digits;
          lookupBill(digits);
        } else if (isFinal) {
          showMessage(`${lang.heard}: ${digits || lang.noDigits}. ${lang.retry}`);
        }
      },
      (status) => {
        $("voiceStatus").textContent = status;
        if (status.startsWith("Microphone is ready")) $("micButton").classList.remove("listening");
      },
      (error) => {
        $("micButton").classList.remove("listening");
        $("voiceStatus").textContent = error;
      }
    );
  });

  $("findBillButton").addEventListener("click", () => lookupBill($("accountInput").value.trim()));
  $("accountInput").addEventListener("keydown", (event) => {
    if (event.key === "Enter") lookupBill($("accountInput").value.trim());
  });

  $("continueButton").addEventListener("click", () => {
    if (!currentBill) return;
    $("paymentSection").classList.remove("hidden");
    $("pinInput").focus();
    $("paymentSection").scrollIntoView({ behavior: "smooth", block: "start" });
    if (reminderTimer) clearTimeout(reminderTimer);
    reminderTimer = setTimeout(() => {
      if (!$("paymentSection").classList.contains("hidden")) {
        window.BijliBolVoice.speak(currentText().reminder);
      }
    }, window.BIJLI_BOL_CONFIG.reminderDelayMs);
  });

  $("payButton").addEventListener("click", async () => {
    if (!currentBill) return;
    const pin = $("pinInput").value.trim();
    showMessage("");
    $("payButton").disabled = true;
    try {
      const result = await window.BijliBolAPI.pay(currentBill.account_number, pin);
      if (reminderTimer) clearTimeout(reminderTimer);
      const receipt = result.receipt;
      $("receiptMessage").textContent = currentText().success;
      $("receiptDetails").innerHTML = "";
      const labels = currentText().receiptLabels;
      [
        [labels[0], receipt.receipt_id], [labels[1], receipt.account_number],
        [labels[2], receipt.consumer_name], [labels[3], `₹${receipt.amount}`],
        [labels[4], receipt.paid_at], [labels[5], receipt.status]
      ].forEach(([label, value]) => {
        const row = document.createElement("div");
        const left = document.createElement("span");
        const right = document.createElement("strong");
        left.textContent = label;
        right.textContent = value;
        row.append(left, right);
        $("receiptDetails").appendChild(row);
      });
      $("receiptSection").classList.remove("hidden");
      $("receiptSection").scrollIntoView({ behavior: "smooth", block: "start" });
      window.BijliBolVoice.speak(currentText().success);
      $("paymentSection").classList.add("hidden");
    } catch (error) {
      showMessage(error.message);
    } finally {
      $("payButton").disabled = false;
    }
  });

  $("restartButton").addEventListener("click", () => {
    currentBill = null;
    $("accountInput").value = "";
    $("pinInput").value = "";
    $("billSection").classList.add("hidden");
    $("paymentSection").classList.add("hidden");
    $("receiptSection").classList.add("hidden");
    showMessage("");
    $("accountInput").focus();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  $("language").addEventListener("change", applyLanguage);
  applyLanguage();
})();
