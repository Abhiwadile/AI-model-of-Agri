const $=id=>document.getElementById(id);

// Whole-website language support: English, Hindi and Marathi.
const siteTranslations = {
 en: {},
 hi: {
  "navAssistant":"AI सहायक","navHow":"यह कैसे काम करता है","eyebrow":"AI-संचालित खेती सहायक",
  "heroTitle":"स्वस्थ फसलें।<br><em>बेहतर पैदावार।</em>",
  "heroDesc":"आपका खेती सहायक, जो आपकी समस्याएँ सुनता है और आवाज़ व तस्वीरों से फसल की सेहत समझने में मदद करता है।",
  "pointVoice":"✓ आवाज़ सहायता","pointCrops":"✓ कई फसलें","pointFriendly":"✓ किसानों के लिए आसान",
  "cta":"AI सहायक आज़माएँ →","artTitle":"फसल की देखभाल यहीं से शुरू","artSub":"सुनें · देखें · मार्गदर्शन पाएँ",
  "sectionEyebrow":"आपका खेती सहायक","sectionTitle":"हम आपकी फसल की कैसे मदद करें?","sectionDesc":"शुरू करने के लिए आवाज़ से सवाल पूछें या पत्ती की तस्वीर अपलोड करें।",
  "voiceTab":"🎙 आवाज़ से सवाल","photoTab":"📷 पत्ती की तस्वीर","chooseLang":"अपनी भाषा चुनें",
  "voiceStatus":"बोलने के लिए माइक्रोफ़ोन दबाएँ","voiceHelp":"अपनी फसल में दिख रही समस्या बताएँ। उदाहरण: “मेरे टमाटर के पत्तों पर पीले धब्बे हैं।”",
  "transcript":"आपका बोला हुआ सवाल यहाँ दिखाई देगा।","clear":"साफ़ करें","getGuidance":"मार्गदर्शन पाएँ →",
  "browserNote":"आवाज़ की सुविधा आपके ब्राउज़र के स्पीच रिकग्निशन पर निर्भर करती है। माइक्रोफ़ोन की अनुमति आवश्यक है।",
  "selectCrop":"फसल चुनें","uploadLabel":"पत्ती की तस्वीर अपलोड करें","drop":"पत्ती की तस्वीर यहाँ डालें","browse":"या फ़ाइल चुनें",
  "imageNote":"JPG, PNG या WEBP · साफ़ नज़दीकी तस्वीर","remove":"तस्वीर हटाएँ","photoTip":"ⓘ प्रभावित हिस्से पर फ़ोकस करके प्राकृतिक रोशनी में एक पत्ती की तस्वीर लें।",
  "reviewPhoto":"फसल की तस्वीर जाँचें →","demoNote":"तस्वीर का विश्लेषण अभी डेमो है। AI मॉडल बाद में जोड़ा जाएगा।",
  "sideTitle":"आपका सहायक इन कामों में मदद कर सकता है","tip1":"फसल की समस्या बताएँ","tip1p":"अंग्रेज़ी, हिंदी या मराठी में स्वाभाविक रूप से बोलें।",
  "tip2":"पत्ती की तस्वीर साझा करें","tip2p":"भविष्य में AI विश्लेषण के लिए साफ़ तस्वीर अपलोड करें।",
  "tip3":"अगले कदम समझें","tip3p":"आसान सुझाव पाएँ और ज़रूरत पड़ने पर विशेषज्ञ से संपर्क करें।",
  "helpTitle":"किसानों की वास्तविक बातचीत के लिए बनाया गया","helpDesc":"आवाज़ से सहायता मिलने पर फसल संबंधी डिजिटल जानकारी पाना आसान हो सकता है।",
  "privacy":"🔒 जहाँ सुविधा उपलब्ध है, आपकी आवाज़ ब्राउज़र में ही टेक्स्ट में बदली जाती है। यह प्रोटोटाइप ऑडियो सर्वर पर अपलोड नहीं करता।",
  "resultEyebrow":"सहायक का जवाब","resultTitle":"आपके सवाल के लिए मार्गदर्शन","resultDesc":"इन सामान्य सुझावों को देखें और स्थानीय विशेषज्ञ से पुष्टि करें।",
  "status":"प्रोटोटाइप सुझाव · पक्की बीमारी की पहचान नहीं","checks":"क्या देखें","actions":"सुरक्षित अगले कदम",
  "warning":"महत्वपूर्ण: यह प्रोटोटाइप कृषि विशेषज्ञ की जाँच का विकल्प नहीं है। केवल इस सुझाव के आधार पर कीटनाशक या उपचार न करें। उपचार से पहले योग्य स्थानीय कृषि विशेषज्ञ से कारण की पुष्टि करें।",
  "askAgain":"एक और सवाल पूछें","howEyebrow":"सरल तरीके से बनाया गया","howTitle":"एक सहायक। सवाल पूछने के दो तरीके।",
  "how1":"बोलें","how1p":"माइक्रोफ़ोन से अपनी समर्थित भाषा में फसल संबंधी सवाल पूछें।",
  "how2":"दिखाएँ","how2p":"भविष्य के AI विश्लेषण के लिए फसल या पत्ती की तस्वीर अपलोड करें।",
  "how3":"समझें","how3p":"अगले कदम समझें और ज़रूरत पड़ने पर विशेषज्ञ से जुड़ें।",
  "footer":"प्रोटोटाइप · बेहतर फसल देखभाल के लिए बनाया गया।","footerNote":"AI सुझावों की पुष्टि कृषि विशेषज्ञ से करें।",
  "consultEyebrow":"विशेषज्ञ की मानवीय सहायता","consultTitle":"क्या आपको विशेषज्ञ की राय चाहिए?","consultDesc":"जब फसल की समस्या को और ध्यान से समझने की ज़रूरत हो, तो कृषि विशेषज्ञ से सलाह का अनुरोध करें। विशेषज्ञों की जानकारी बाद में यहाँ जोड़ी जा सकती है।","consultP1":"✓ ज़रूरत पड़ने पर मानवीय सहायता","consultP2":"✓ फसल की समस्या पर चर्चा","consultP3":"✓ विशेषज्ञों की जानकारी जल्द आएगी","consultRole":"कृषि सलाहकार","consultSub":"विशेषज्ञ नेटवर्क · प्रोफ़ाइल जल्द आएँगी","coming":"जल्द आ रहा है","yourName":"आपका नाम","phone":"फ़ोन नंबर","crop":"फसल","problem":"अपनी समस्या संक्षेप में बताएँ","namePlaceholder":"अपना नाम दर्ज करें","phonePlaceholder":"अपना फ़ोन नंबर दर्ज करें","problemPlaceholder":"फसल के लक्षण या सवाल बताएँ","request":"सलाह का अनुरोध तैयार करें →","consultNote":"यह केवल फ्रंटएंड का नमूना है। अभी कोई अनुरोध भेजा नहीं जाता और किसी सलाहकार को नियुक्त नहीं किया जाता। आपकी जानकारी कहीं जमा नहीं होगी।"
 },
 mr: {
  "navAssistant":"AI सहाय्यक","navHow":"हे कसे कार्य करते","eyebrow":"AI-आधारित शेती सहाय्यक",
  "heroTitle":"निरोगी पिके.<br><em>चांगले उत्पादन.</em>",
  "heroDesc":"तुमचा शेती सहाय्यक, जो तुमच्या समस्या ऐकतो आणि आवाज व फोटोंद्वारे पिकांचे आरोग्य समजून घेण्यास मदत करतो.",
  "pointVoice":"✓ आवाजाद्वारे मदत","pointCrops":"✓ विविध पिके","pointFriendly":"✓ शेतकऱ्यांसाठी सोपे",
  "cta":"AI सहाय्यक वापरून पाहा →","artTitle":"पिकांची काळजी इथून सुरू","artSub":"ऐका · पाहा · मार्गदर्शन घ्या",
  "sectionEyebrow":"तुमचा शेती सहाय्यक","sectionTitle":"तुमच्या पिकासाठी आम्ही कशी मदत करू?","sectionDesc":"सुरुवात करण्यासाठी आवाजाद्वारे प्रश्न विचारा किंवा पानाचा फोटो अपलोड करा.",
  "voiceTab":"🎙 आवाजाद्वारे प्रश्न","photoTab":"📷 पानाचा फोटो","chooseLang":"तुमची भाषा निवडा",
  "voiceStatus":"बोलण्यासाठी मायक्रोफोन दाबा","voiceHelp":"पिकामध्ये दिसणारी समस्या सांगा. उदाहरण: “माझ्या टोमॅटोच्या पानांवर पिवळे डाग आहेत.”",
  "transcript":"तुम्ही बोललेला प्रश्न येथे दिसेल.","clear":"पुसून टाका","getGuidance":"मार्गदर्शन मिळवा →",
  "browserNote":"आवाजाची सुविधा तुमच्या ब्राउझरमधील स्पीच रिकग्निशनवर अवलंबून आहे. मायक्रोफोनची परवानगी आवश्यक आहे.",
  "selectCrop":"पीक निवडा","uploadLabel":"पानाचा फोटो अपलोड करा","drop":"पानाचा फोटो येथे टाका","browse":"किंवा फाइल निवडा",
  "imageNote":"JPG, PNG किंवा WEBP · स्पष्ट जवळचा फोटो","remove":"फोटो काढून टाका","photoTip":"ⓘ प्रभावित भाग स्पष्ट दिसेल असा एका पानाचा फोटो नैसर्गिक प्रकाशात घ्या.",
  "reviewPhoto":"पिकाचा फोटो तपासा →","demoNote":"फोटो विश्लेषण सध्या डेमो स्वरूपात आहे. AI मॉडेल नंतर जोडले जाईल.",
  "sideTitle":"तुमचा सहाय्यक या गोष्टींमध्ये मदत करू शकतो","tip1":"पिकाची समस्या सांगा","tip1p":"इंग्रजी, हिंदी किंवा मराठीत सहज बोला.",
  "tip2":"पानाचा फोटो शेअर करा","tip2p":"भविष्यातील AI विश्लेषणासाठी स्पष्ट फोटो अपलोड करा.",
  "tip3":"पुढील पावले समजून घ्या","tip3p":"सोपे मार्गदर्शन मिळवा आणि गरज असल्यास तज्ज्ञांशी संपर्क साधा.",
  "helpTitle":"शेतकऱ्यांच्या प्रत्यक्ष संवादासाठी तयार","helpDesc":"आवाजाद्वारे मदत मिळाल्याने शेतीविषयक डिजिटल माहिती मिळवणे सोपे होऊ शकते.",
  "privacy":"🔒 सुविधा उपलब्ध असल्यास तुमचा आवाज ब्राउझरमध्येच मजकुरात बदलला जातो. हा प्रोटोटाइप ऑडिओ सर्व्हरवर अपलोड करत नाही.",
  "resultEyebrow":"सहाय्यकाचे उत्तर","resultTitle":"तुमच्या प्रश्नासाठी मार्गदर्शन","resultDesc":"या सर्वसाधारण सूचना पाहा आणि स्थानिक तज्ज्ञांकडून खात्री करा.",
  "status":"प्रोटोटाइप सूचना · निश्चित निदान नाही","checks":"काय निरीक्षण करावे","actions":"सुरक्षित पुढील पावले",
  "warning":"महत्त्वाचे: हा प्रोटोटाइप कृषी तज्ज्ञांच्या तपासणीचा पर्याय नाही. केवळ या सूचनेवरून कीटकनाशके किंवा उपचार वापरू नका. उपचारापूर्वी पात्र स्थानिक कृषी तज्ज्ञांकडून कारणाची खात्री करा.",
  "askAgain":"आणखी एक प्रश्न विचारा","howEyebrow":"साधेपणासाठी तयार","howTitle":"एक सहाय्यक. प्रश्न विचारण्याचे दोन मार्ग.",
  "how1":"बोला","how1p":"मायक्रोफोन वापरून समर्थित भाषेत पिकांविषयी प्रश्न विचारा.",
  "how2":"दाखवा","how2p":"भविष्यातील AI विश्लेषणासाठी पिकाचा किंवा पानाचा फोटो अपलोड करा.",
  "how3":"समजून घ्या","how3p":"पुढील पावले समजून घ्या आणि गरज असल्यास तज्ज्ञांशी संपर्क साधा.",
  "footer":"प्रोटोटाइप · पिकांची उत्तम काळजी घेण्यासाठी तयार.","footerNote":"AI सूचनांची कृषी तज्ज्ञांकडून खात्री करा.",
  "consultEyebrow":"तज्ज्ञांची मानवी मदत","consultTitle":"तज्ज्ञांचे मत हवे आहे?","consultDesc":"पिकाच्या समस्येची अधिक तपासणी आवश्यक असल्यास कृषी तज्ज्ञांचा सल्ला मागवा. तज्ज्ञांची माहिती नंतर येथे जोडता येईल.","consultP1":"✓ गरजेनुसार मानवी मदत","consultP2":"✓ पिकाच्या समस्येवर चर्चा","consultP3":"✓ तज्ज्ञांची माहिती लवकरच","consultRole":"कृषी सल्लागार","consultSub":"तज्ज्ञ नेटवर्क · प्रोफाइल लवकरच","coming":"लवकरच उपलब्ध","yourName":"तुमचे नाव","phone":"फोन नंबर","crop":"पीक","problem":"तुमची समस्या थोडक्यात सांगा","namePlaceholder":"तुमचे नाव लिहा","phonePlaceholder":"तुमचा फोन नंबर लिहा","problemPlaceholder":"पिकाची लक्षणे किंवा प्रश्न सांगा","request":"सल्ला विनंती तयार करा →","consultNote":"हा केवळ फ्रंटएंड नमुना आहे. सध्या कोणतीही विनंती पाठवली जात नाही आणि सल्लागार नेमला जात नाही. तुमची माहिती कुठेही पाठवली जाणार नाही."
 }
};
const translationTargets = {
 navAssistant:'.topbar nav a[href="#assistant"]', navHow:'.topbar nav a[href="#how"]',
 eyebrow:'.hero-copy .eyebrow', heroTitle:'.hero h1', heroDesc:'.hero-copy>p',
 pointVoice:'.hero-points span:nth-child(1)',pointCrops:'.hero-points span:nth-child(2)',pointFriendly:'.hero-points span:nth-child(3)',
 cta:'.hero-cta',artTitle:'.art-card b',artSub:'.art-card small',
 sectionEyebrow:'.section-heading .eyebrow',sectionTitle:'.section-heading h2',sectionDesc:'.section-heading p',
 voiceTab:'.mode-tab[data-mode="voice"]',photoTab:'.mode-tab[data-mode="photo"]',chooseLang:'#voiceMode>.field-label',
 voiceStatus:'#voiceStatus',voiceHelp:'#voiceHelp',transcript:'#transcript',clear:'#clearVoice',getGuidance:'#voiceSubmit',
 browserNote:'.browser-note',selectCrop:'label[for="cropSelect"]',uploadLabel:'#photoMode>.field-label:nth-of-type(2)',
 drop:'#uploadPrompt b',browse:'#uploadPrompt span',imageNote:'#uploadPrompt small',remove:'#removeImage',
 photoTip:'.photo-tip',reviewPhoto:'#analyzeBtn',demoNote:'.demo-note',
 sideTitle:'.side-title',tip1:'.tip-row:nth-of-type(2) strong',tip1p:'.tip-row:nth-of-type(2) p',
 tip2:'.tip-row:nth-of-type(3) strong',tip2p:'.tip-row:nth-of-type(3) p',
 tip3:'.tip-row:nth-of-type(4) strong',tip3p:'.tip-row:nth-of-type(4) p',
 helpTitle:'.help-card b',helpDesc:'.help-card p',privacy:'.privacy-note',
 resultEyebrow:'.result-section .eyebrow',resultTitle:'.result-section h2',resultDesc:'.result-section .section-heading p',
 status:'.status-label',checks:'.guidance-grid>div:nth-child(1) h4',actions:'.guidance-grid>div:nth-child(2) h4',
 warning:'.warning',askAgain:'#askAgain',howEyebrow:'.how-section>.eyebrow',howTitle:'.how-section h2',
 how1:'.how-grid article:nth-child(1) h3',how1p:'.how-grid article:nth-child(1) p',
 how2:'.how-grid article:nth-child(2) h3',how2p:'.how-grid article:nth-child(2) p',
 how3:'.how-grid article:nth-child(3) h3',how3p:'.how-grid article:nth-child(3) p',
 footer:'footer>p',footerNote:'footer>small',
 consultEyebrow:'.consult-intro .eyebrow',consultTitle:'.consult-intro h2',consultDesc:'.consult-intro>p',
 consultP1:'.consult-points span:nth-child(1)',consultP2:'.consult-points span:nth-child(2)',consultP3:'.consult-points span:nth-child(3)',
 consultRole:'.consult-card-head b',consultSub:'.consult-card-head small',coming:'.coming-soon',
 yourName:'label[for="consultName"]',phone:'label[for="consultPhone"]',crop:'label[for="consultCrop"]',problem:'label[for="consultProblem"]',
 request:'#consultRequest',consultNote:'.consult-note'
};
const originalSiteText={};
Object.entries(translationTargets).forEach(([key,selector])=>{const el=document.querySelector(selector);if(el)originalSiteText[key]=el.innerHTML;});
function setSiteLanguage(lang){
 const pack=siteTranslations[lang]||{};
 Object.entries(translationTargets).forEach(([key,selector])=>{
  const el=document.querySelector(selector);
  if(el)el.innerHTML=lang==='en'?(originalSiteText[key]||el.innerHTML):(pack[key]||originalSiteText[key]||el.innerHTML);
 });
 const otherCrop=$('cropSelect').querySelector('option[value="Other"]');
 if(otherCrop)otherCrop.textContent=lang==='hi'?'अन्य / पता नहीं':lang==='mr'?'इतर / खात्री नाही':'Other / Not sure';
 $('consultName').placeholder=lang==='hi'?'अपना नाम दर्ज करें':lang==='mr'?'तुमचे नाव लिहा':'Enter your name';
 $('consultPhone').placeholder=lang==='hi'?'अपना फ़ोन नंबर दर्ज करें':lang==='mr'?'तुमचा फोन नंबर लिहा':'Enter your phone number';
 $('consultProblem').placeholder=lang==='hi'?'फसल के लक्षण या सवाल बताएँ':lang==='mr'?'पिकाची लक्षणे किंवा प्रश्न सांगा':'Describe the crop symptoms or question';
 document.documentElement.lang=lang;
 $('siteLanguage').value=lang;
 $('languageSelect').value=lang==='hi'?'hi-IN':lang==='mr'?'mr-IN':'en-IN';
}
$('siteLanguage').addEventListener('change',e=>setSiteLanguage(e.target.value));

const toast=$('toast');let imageUrl=null,recognition=null,spokenText='';
function showToast(t){toast.textContent=t;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2600)}
document.querySelectorAll('.mode-tab').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.mode-tab').forEach(b=>b.classList.remove('active'));btn.classList.add('active');$('voiceMode').hidden=btn.dataset.mode!=='voice';$('photoMode').hidden=btn.dataset.mode!=='photo'}));

const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
$('micBtn').addEventListener('click',()=>{
 if(!SpeechRecognition){showToast('Speech recognition is not supported in this browser. Try Chrome.');return;}
 if(recognition){recognition.stop();return;}
 recognition=new SpeechRecognition();recognition.lang=$('languageSelect').value;recognition.interimResults=true;recognition.continuous=false;
 $('voiceStatus').textContent='Listening… speak now';$('micBtn').classList.add('listening');$('micBtn').textContent='■';
 recognition.onresult=e=>{spokenText=Array.from(e.results).map(r=>r[0].transcript).join('');$('transcript').textContent=spokenText;$('voiceSubmit').disabled=!spokenText.trim()};
 recognition.onerror=e=>showToast('Microphone issue: '+e.error);
 recognition.onend=()=>{$('voiceStatus').textContent='Tap the microphone to speak';$('micBtn').classList.remove('listening');$('micBtn').textContent='🎙';recognition=null;};
 recognition.start();
});
$('clearVoice').addEventListener('click',()=>{spokenText='';$('transcript').textContent='Your spoken question will appear here.';$('voiceSubmit').disabled=true;});
function showGuidance(title,summary,checks,actions){$('resultTitle').textContent=title;$('resultSummary').textContent=summary;$('checkList').innerHTML=checks.map(x=>`<li>${x}</li>`).join('');$('actionList').innerHTML=actions.map(x=>`<li>${x}</li>`).join('');$('resultSection').hidden=false;$('resultSection').scrollIntoView({behavior:'smooth'});}
$('voiceSubmit').addEventListener('click',()=>{
 const q=spokenText.trim();if(!q)return;
 showGuidance('Your question has been captured',`You asked: “${q}”. The voice-to-text input is working. A language model backend will be connected in a later phase to understand the question and generate crop-specific guidance.`,['Confirm the crop name and plant age.','Describe when the symptoms started.','Mention whether nearby plants are also affected.'],['Take a clear photo of the affected plant or leaf.','Avoid applying a treatment until the cause is confirmed.','Share the symptoms with a qualified local agriculture expert.']);
});
$('languageSelect').addEventListener('change',()=>{if(recognition)recognition.stop();});
const imageInput=$('imageInput'),preview=$('preview'),promptBox=$('uploadPrompt'),analyzeBtn=$('analyzeBtn'),removeBtn=$('removeImage'),dropzone=$('dropzone');
function loadImage(file){if(!file)return;if(!file.type.startsWith('image/')){showToast('Please select an image file.');return;}if(imageUrl)URL.revokeObjectURL(imageUrl);imageUrl=URL.createObjectURL(file);preview.src=imageUrl;preview.hidden=false;promptBox.hidden=true;removeBtn.hidden=false;analyzeBtn.disabled=false;}
imageInput.addEventListener('change',e=>loadImage(e.target.files[0]));
removeBtn.addEventListener('click',e=>{e.preventDefault();if(imageUrl)URL.revokeObjectURL(imageUrl);imageUrl=null;imageInput.value='';preview.hidden=true;preview.removeAttribute('src');promptBox.hidden=false;removeBtn.hidden=true;analyzeBtn.disabled=true;});
['dragenter','dragover'].forEach(evt=>dropzone.addEventListener(evt,e=>{e.preventDefault();dropzone.style.borderColor='#6f963c'}));
['dragleave','drop'].forEach(evt=>dropzone.addEventListener(evt,e=>{e.preventDefault();dropzone.style.borderColor=''}));
dropzone.addEventListener('drop',e=>loadImage(e.dataTransfer.files[0]));
analyzeBtn.addEventListener('click',()=>{if(!imageUrl)return;const crop=$('cropSelect').value;showGuidance('Photo ready for AI analysis',`You selected ${crop} and uploaded a photo. The image upload and preview work, but a trained vision model has not yet been connected.`,['Check both sides of the leaf for visible marks.','Photograph the whole plant as well as a close-up.','Note the field location and when symptoms began.'],['Keep the original photo for expert review.','Do not infer a disease from this demo screen.','Ask a local agriculture expert to verify the cause before treatment.']);});
$('askAgain').addEventListener('click',()=>{$('resultSection').hidden=true;$('assistant').scrollIntoView({behavior:'smooth'});});
// Consultation request preview only. No data is transmitted.
$('consultRequest').addEventListener('click',()=>{
 const name=$('consultName').value.trim();
 const phone=$('consultPhone').value.trim();
 const crop=$('consultCrop').value;
 const problem=$('consultProblem').value.trim();
 if(!name||!phone||!problem){showToast('Please enter your name, phone number and crop problem.');return;}
 $('consultPreview').hidden=false;
 $('consultPreview').textContent='Consultation request preview\nName: '+name+'\nPhone: '+phone+'\nCrop: '+crop+'\nProblem: '+problem+'\n\nThis request has not been sent. Consultant booking will be enabled after expert details and backend are added.';
 $('consultPreview').scrollIntoView({behavior:'smooth',block:'nearest'});
});
