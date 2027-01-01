// Each row is a comparison criterion followed by two contrasting cases.
const b = (en: string, hi: string) => ({ en, hi });
type Text = ReturnType<typeof b>;
export type Guide = {
  focus: Text;
  path: Text[];
  compare: [Text, Text];
  rows: [Text, Text, Text][];
  question: Text;
  solution: Text[];
};
export const guides: Record<string, Guide> = {
  reactions: {
    focus: b(
      "Why does iron change the colour of copper sulphate solution?",
      "लोहे से कॉपर सल्फेट विलयन का रंग क्यों बदलता है?",
    ),
    path: [
      b("Fe in blue CuSO₄", "नीले CuSO₄ में Fe"),
      b("Fe transfers 2e⁻ to Cu²⁺", "Fe से Cu²⁺ को 2e⁻ मिलते हैं"),
      b(
        "Pale green FeSO₄ and a copper coating",
        "हल्का हरा FeSO₄ और ताँबे की परत",
      ),
    ],
    compare: [
      b("Displacement", "विस्थापन"),
      b("Double displacement", "द्विविस्थापन"),
    ],
    rows: [
      [
        b("Pattern", "रूप"),
        b("A + BC → AC + B", "A + BC → AC + B"),
        b("AB + CD → AD + CB", "AB + CD → AD + CB"),
      ],
      [
        b("What changes?", "परिवर्तन"),
        b(
          "An element replaces another in a compound.",
          "एक तत्व यौगिक में दूसरे तत्व की जगह लेता है।",
        ),
        b("Two compounds exchange ions.", "दो यौगिकों के आयन आपस में बदलते हैं।"),
      ],
      [
        b("Evidence", "प्रमाण"),
        b(
          "Fe in CuSO₄ gives reddish-brown Cu.",
          "CuSO₄ में Fe से लाल-भूरा Cu जमता है।",
        ),
        b(
          "BaCl₂ and Na₂SO₄ give a white BaSO₄ precipitate.",
          "BaCl₂ और Na₂SO₄ से सफेद BaSO₄ अवक्षेप बनता है।",
        ),
      ],
    ],
    question: b(
      "A nail develops a reddish coating in a blue solution of CuSO₄. Is the coating rust? Justify with an equation.",
      "CuSO₄ के नीले विलयन में कील पर लाल-भूरी परत बनती है। क्या यह जंग है? समीकरण से समझाएँ।",
    ),
    solution: [
      b(
        "Iron is more reactive than copper. Each iron atom that dissolves gives up two electrons.",
        "लोहा ताँबे से अधिक क्रियाशील है। घुलने वाला हर लौह परमाणु दो इलेक्ट्रॉन देता है।",
      ),
      b(
        "Fe(s) + CuSO₄(aq) → FeSO₄(aq) + Cu(s). The sulphate ion stays in solution.",
        "Fe(s) + CuSO₄(aq) → FeSO₄(aq) + Cu(s)। सल्फेट आयन विलयन में ही रहता है।",
      ),
      b(
        "The coating is copper, not rust. Cu²⁺ ions gain electrons to form copper metal. The blue fades as Cu²⁺ is consumed. Fe²⁺ gives a pale green tint. Rust would contain iron oxides.",
        "यह ताँबे की परत है, जंग नहीं। Cu²⁺ आयन इलेक्ट्रॉन पाकर ताँबा बनाते हैं। Cu²⁺ घटने से नीला रंग फीका पड़ता है और Fe²⁺ हल्का हरा रंग देता है। जंग में लोहे के ऑक्साइड होते हैं।",
      ),
    ],
  },
  acids: {
    focus: b(
      "What does a two-unit fall in pH mean?",
      "pH दो इकाई घटने का क्या अर्थ है?",
    ),
    path: [
      b("More H₃O⁺", "अधिक H₃O⁺"),
      b("Lower pH", "कम pH"),
      b("More acidic solution", "अधिक अम्लीय विलयन"),
    ],
    compare: [b("Strong acid", "प्रबल अम्ल"), b("Concentrated acid", "सांद्र अम्ल")],
    rows: [
      [
        b("Describes", "क्या बताता है"),
        b("Extent of ionisation", "आयनन की मात्रा"),
        b("Amount of acid per volume", "प्रति आयतन अम्ल की मात्रा"),
      ],
      [
        b("Example", "उदाहरण"),
        b(
          "Dilute HCl still ionises almost fully.",
          "तनु HCl का भी लगभग पूरा आयनन होता है।",
        ),
        b(
          "Concentrated ethanoic acid is a weak acid.",
          "सांद्र एथेनोइक अम्ल भी दुर्बल अम्ल है।",
        ),
      ],
      [
        b("Dilution", "तनुकरण"),
        b("The acid retains its identity.", "अम्ल की पहचान बनी रहती है।"),
        b("Concentration falls.", "सांद्रता घटती है।"),
      ],
    ],
    question: b(
      "Solution A has pH 3 and B has pH 5. A student calls A twice as acidic. Correct the comparison.",
      "विलयन A का pH 3 और B का 5 है। एक छात्र A को दोगुना अम्लीय बताता है। सही तुलना करें।",
    ),
    solution: [
      b(
        "A has lower pH, so its hydronium concentration is higher.",
        "A का pH कम है, इसलिए उसमें हाइड्रोनियम की सांद्रता अधिक है।",
      ),
      b(
        "For dilute solutions, one pH step represents a factor of ten. The gap is 5 − 3 = 2 steps.",
        "तनु विलयनों में pH की एक इकाई लगभग दस गुना अंतर बताती है। यहाँ अंतर 5 − 3 = 2 है।",
      ),
      b(
        "The ratio is approximately 10² = 100. pH alone cannot identify which acid is stronger without knowing concentrations.",
        "अनुपात लगभग 10² = 100 है। सांद्रताएँ जाने बिना केवल pH से अम्ल की प्रबलता तय नहीं होती।",
      ),
    ],
  },
  metals: {
    focus: b(
      "Why can molten salt conduct electricity?",
      "पिघला नमक विद्युत का चालन क्यों करता है?",
    ),
    path: [
      b("Na transfers an electron", "Na एक इलेक्ट्रॉन देता है"),
      b("Na⁺ and Cl⁻ form", "Na⁺ और Cl⁻ बनते हैं"),
      b("Ions attract", "आयन आकर्षित होते हैं"),
      b("Crystal lattice", "क्रिस्टल जालक"),
    ],
    compare: [b("Ionic solid", "आयनिक ठोस"), b("Metal", "धातु")],
    rows: [
      [
        b("Charge carriers", "आवेश वाहक"),
        b("Ions", "आयन"),
        b("Mobile electrons", "गतिशील इलेक्ट्रॉन"),
      ],
      [
        b("Solid state", "ठोस अवस्था"),
        b("Ions held in a lattice", "आयन जालक में बँधे हैं"),
        b("Electrons can move", "इलेक्ट्रॉन चल सकते हैं"),
      ],
      [
        b("When molten", "पिघलने पर"),
        b("Ions move and conduct", "आयन चलकर चालन करते हैं"),
        b("Electrons still conduct", "इलेक्ट्रॉन चालन करते हैं"),
      ],
    ],
    question: b(
      "Why can carbon reduce zinc oxide but is unsuitable for extracting sodium from its oxide?",
      "कार्बन जिंक ऑक्साइड का अपचयन कर सकता है, लेकिन सोडियम के ऑक्साइड से सोडियम क्यों नहीं निकाल सकता?",
    ),
    solution: [
      b(
        "Compare the metals’ affinity for oxygen. Sodium binds oxygen much more strongly than zinc does.",
        "ऑक्सीजन से जुड़ने की प्रवृत्ति देखें। सोडियम का ऑक्सीजन से बंध जिंक की तुलना में अधिक स्थिर है।",
      ),
      b(
        "At high temperature ZnO + C → Zn + CO. Carbon removes oxygen from ZnO.",
        "ऊँचे ताप पर ZnO + C → Zn + CO। कार्बन ZnO से ऑक्सीजन हटाता है।",
      ),
      b(
        "Carbon can remove oxygen from ZnO but cannot reduce sodium oxide under these conditions. For sodium, use electrolysis of molten NaCl. At the cathode Na⁺ + e⁻ → Na.",
        "कार्बन ZnO से ऑक्सीजन हटा सकता है, पर इन परिस्थितियों में सोडियम ऑक्साइड से नहीं। सोडियम के लिए गलित NaCl का विद्युत अपघटन किया जाता है। कैथोड पर Na⁺ + e⁻ → Na।",
      ),
    ],
  },
  carbon: {
    focus: b(
      "How can the same molecular formula describe two compounds?",
      "एक अणुसूत्र दो अलग यौगिकों का कैसे हो सकता है?",
    ),
    path: [
      b("C₄H₁₀", "C₄H₁₀"),
      b("Change carbon connectivity", "कार्बन का जुड़ाव बदलें"),
      b("Straight or branched chain", "सीधी या शाखित शृंखला"),
      b("Two isomers", "दो समावयवी"),
    ],
    compare: [
      b("Homologues", "समजात"),
      b("Structural isomers", "संरचनात्मक समावयवी"),
    ],
    rows: [
      [
        b("Formula", "सूत्र"),
        b("Neighbours differ by CH₂", "पड़ोसी सदस्यों में CH₂ का अंतर"),
        b("Same molecular formula", "समान अणुसूत्र"),
      ],
      [
        b("Mass difference", "द्रव्यमान अंतर"),
        b("14 u for neighbours", "पड़ोसी सदस्यों में 14 u"),
        b("0 u", "0 u"),
      ],
      [
        b("Example", "उदाहरण"),
        b("Ethane and propane", "एथेन और प्रोपेन"),
        b("Butane and 2-methylpropane", "ब्यूटेन और 2-मेथिलप्रोपेन"),
      ],
    ],
    question: b(
      "Are CH₃–CH₂–CH₂–CH₃ and CH₃–CH(CH₃)–CH₃ successive members of a series?",
      "क्या CH₃–CH₂–CH₂–CH₃ और CH₃–CH(CH₃)–CH₃ किसी श्रेणी के क्रमागत सदस्य हैं?",
    ),
    solution: [
      b(
        "Count atoms, including the branch in parentheses. Both have four carbons and ten hydrogens.",
        "कोष्ठक की शाखा समेत परमाणु गिनें। दोनों में चार कार्बन और दस हाइड्रोजन हैं।",
      ),
      b(
        "The first chain is unbranched. In the second, one carbon bonds to three other carbons.",
        "पहली शृंखला सीधी है। दूसरी में एक कार्बन तीन अन्य कार्बनों से जुड़ा है।",
      ),
      b(
        "They are structural isomers. The next alkane by molecular formula is C₅H₁₂.",
        "ये संरचनात्मक समावयवी हैं। अणुसूत्र के अनुसार अगला ऐल्केन C₅H₁₂ है।",
      ),
    ],
  },
  life: {
    focus: b(
      "Why does blood pass through the heart twice in one complete circuit?",
      "एक पूरे चक्र में रक्त हृदय से दो बार क्यों गुजरता है?",
    ),
    path: [
      b("Right ventricle", "दायाँ निलय"),
      b("Lungs", "फेफड़े"),
      b("Left heart", "हृदय का बायाँ भाग"),
      b("Body tissues", "शरीर के ऊतक"),
      b("Right atrium", "दायाँ आलिंद"),
    ],
    compare: [
      b("Pulmonary circuit", "फुफ्फुसीय परिसंचरण"),
      b("Systemic circuit", "दैहिक परिसंचरण"),
    ],
    rows: [
      [
        b("Starts at", "आरंभ"),
        b("Right ventricle", "दायाँ निलय"),
        b("Left ventricle", "बायाँ निलय"),
      ],
      [
        b("Exchange", "विनिमय"),
        b("Blood gains O₂ in lungs", "फेफड़ों में रक्त O₂ लेता है"),
        b("Blood delivers O₂ to tissues", "रक्त ऊतकों को O₂ देता है"),
      ],
      [
        b("Returns to", "वापसी"),
        b("Left atrium", "बायाँ आलिंद"),
        b("Right atrium", "दायाँ आलिंद"),
      ],
    ],
    question: b(
      "A red blood cell has just left the lungs. Trace its route to a leg muscle and explain why the left ventricle has a thick wall.",
      "एक लाल रक्त कोशिका अभी फेफड़ों से निकली है। पैर की मांसपेशी तक उसका रास्ता और बाएँ निलय की मोटी भित्ति का कारण बताएँ।",
    ),
    solution: [
      b(
        "Pulmonary veins bring oxygen-rich blood to the left atrium. It enters the left ventricle through a valve.",
        "फुफ्फुसीय शिराएँ ऑक्सीजनयुक्त रक्त बाएँ आलिंद तक लाती हैं। रक्त कपाट से बाएँ निलय में जाता है।",
      ),
      b(
        "The left ventricle pumps into the aorta. Arteries branch into capillaries near muscle cells.",
        "बायाँ निलय रक्त महाधमनी में भेजता है। धमनियाँ शाखाओं में बँटकर मांसपेशियों के पास केशिकाएँ बनाती हैं।",
      ),
      b(
        "The thicker muscle generates the higher pressure needed to supply the whole body. The right side pumps only to the lungs.",
        "मोटी पेशीय भित्ति पूरे शरीर में रक्त भेजने के लिए अधिक दबाव बनाती है। दायाँ भाग केवल फेफड़ों तक रक्त भेजता है।",
      ),
    ],
  },
  control: {
    focus: b(
      "How can a hand move before pain is consciously felt?",
      "दर्द का एहसास होने से पहले हाथ कैसे हट जाता है?",
    ),
    path: [
      b("Receptor", "ग्राही"),
      b("Sensory neuron", "संवेदी न्यूरॉन"),
      b("Spinal cord", "मेरुरज्जु"),
      b("Motor neuron", "प्रेरक न्यूरॉन"),
      b("Muscle", "पेशी"),
    ],
    compare: [
      b("Nervous signal", "तंत्रिका संकेत"),
      b("Hormonal signal", "हार्मोन संकेत"),
    ],
    rows: [
      [
        b("Route", "मार्ग"),
        b("Neurons and synapses", "न्यूरॉन और सिनेप्स"),
        b("Bloodstream in animals", "जंतुओं में रक्तधारा"),
      ],
      [
        b("Target", "लक्ष्य"),
        b("Connected effector", "जुड़ा हुआ कार्यकर अंग"),
        b("Cells with the right receptor", "विशिष्ट ग्राही वाली कोशिकाएँ"),
      ],
      [
        b("Typical timing", "सामान्य समय"),
        b("Rapid, often brief", "तेज, प्रायः अल्पकालिक"),
        b("Often slower, longer lasting", "अक्सर धीमा, लंबे समय तक"),
      ],
    ],
    question: b(
      "A shoot bends towards a window. Which side grows faster and how does that cause bending?",
      "एक प्ररोह खिड़की की ओर मुड़ता है। कौन सा भाग तेजी से बढ़ता है और इससे मोड़ कैसे आता है?",
    ),
    solution: [
      b(
        "Light arrives from one side. More auxin accumulates on the shaded side of the shoot.",
        "प्रकाश एक ओर से आता है। प्ररोह के छायादार भाग में अधिक ऑक्सिन जमा होता है।",
      ),
      b(
        "Auxin promotes elongation in shoot cells. The shaded side becomes longer.",
        "ऑक्सिन प्ररोह की कोशिकाओं को लंबा करता है। छायादार भाग अधिक बढ़ता है।",
      ),
      b(
        "The longer side forms the outer curve, bending the tip towards light. This is positive phototropism.",
        "लंबा भाग वक्र की बाहरी ओर आता है और सिरा प्रकाश की ओर मुड़ता है। यह धनात्मक प्रकाशानुवर्तन है।",
      ),
    ],
  },
  reproduction: {
    focus: b(
      "How does a flower form seeds and fruit?",
      "फूल से बीज और फल कैसे बनते हैं?",
    ),
    path: [
      b("Pollen on stigma", "वर्तिकाग्र पर पराग"),
      b("Pollen tube grows", "पराग नलिका बढ़ती है"),
      b("Gametes fuse", "युग्मक मिलते हैं"),
      b("Zygote", "युग्मनज"),
      b("Embryo", "भ्रूण"),
    ],
    compare: [b("Pollination", "परागण"), b("Fertilisation", "निषेचन")],
    rows: [
      [
        b("Event", "घटना"),
        b("Transfer of pollen", "पराग का स्थानांतरण"),
        b("Fusion of gametes", "युग्मकों का संलयन"),
      ],
      [
        b("Site", "स्थान"),
        b("Stigma receives pollen", "वर्तिकाग्र पर पराग पहुँचता है"),
        b("Inside the ovule", "बीजांड के भीतर"),
      ],
      [
        b("Outcome", "परिणाम"),
        b("Compatible pollen may germinate", "अनुकूल पराग अंकुरित हो सकता है"),
        b("A zygote forms", "युग्मनज बनता है"),
      ],
    ],
    question: b(
      "A flower receives pollen but the pollen tube fails to reach the ovule. Which event occurred and what is prevented?",
      "फूल पर पराग पहुँचा लेकिन पराग नलिका बीजांड तक नहीं पहुँची। कौन सी घटना हुई और कौन सी रुक गई?",
    ),
    solution: [
      b(
        "Pollen arrived at the stigma, so pollination occurred.",
        "पराग वर्तिकाग्र तक पहुँचा, इसलिए परागण हुआ।",
      ),
      b(
        "The male gamete cannot reach the egg by this route. Fertilisation fails and no zygote forms from this pollen.",
        "नर युग्मक इस मार्ग से अंड कोशिका तक नहीं पहुँचता। निषेचन रुक जाता है और इस पराग से युग्मनज नहीं बनता।",
      ),
      b(
        "Normally the zygote develops into an embryo, the ovule into a seed and the ovary into a fruit.",
        "सामान्यतः युग्मनज से भ्रूण, बीजांड से बीज और अंडाशय से फल बनता है।",
      ),
    ],
  },
  heredity: {
    focus: b(
      "How can two tall pea plants produce a short offspring?",
      "दो लंबे मटर के पौधों से बौना पौधा कैसे बन सकता है?",
    ),
    path: [
      b("Parents Tt × Tt", "जनक Tt × Tt"),
      b("Each gives T or t", "दोनों से T या t"),
      b("TT, Tt, tT, tt", "TT, Tt, tT, tt"),
      b("3 tall : 1 short", "3 लंबे : 1 बौना"),
    ],
    compare: [b("Genotype", "जीनोटाइप"), b("Phenotype", "फीनोटाइप")],
    rows: [
      [
        b("Meaning", "अर्थ"),
        b("Allele combination", "एलील का संयोजन"),
        b("Observable trait", "दिखने वाला लक्षण"),
      ],
      [
        b("Tt × Tt", "Tt × Tt"),
        b("1 TT : 2 Tt : 1 tt", "1 TT : 2 Tt : 1 tt"),
        b("3 tall : 1 short", "3 लंबे : 1 बौना"),
      ],
      [
        b("Tall plant", "लंबा पौधा"),
        b("TT or Tt", "TT या Tt"),
        b("Both appear tall", "दोनों लंबे दिखते हैं"),
      ],
    ],
    question: b(
      "In a Tt × Tt cross, a seedling is known to be tall. What is the probability that it carries t? Assume complete dominance.",
      "Tt × Tt संकरण से मिला एक पौधा लंबा है। उसमें t होने की संभावना क्या है? पूर्ण प्रभाविता मानें।",
    ),
    solution: [
      b(
        "The four equally likely combinations are TT, Tt, tT and tt.",
        "चार समान संभावना वाले संयोजन TT, Tt, tT और tt हैं।",
      ),
      b(
        "The seedling is tall, so exclude tt. Three equally likely outcomes remain.",
        "पौधा लंबा है, इसलिए tt हटाएँ। अब तीन समान संभावना वाले परिणाम बचे।",
      ),
      b(
        "Tt and tT both carry t. The answer is 2/3 among tall seedlings, compared with 1/2 among all seedlings.",
        "Tt और tT दोनों में t है। लंबे पौधों में संभावना 2/3 है, जबकि सभी पौधों में 1/2 है।",
      ),
    ],
  },
  light: {
    focus: b(
      "How do you check a lens calculation with a ray diagram?",
      "किरण आरेख से लेंस की गणना कैसे जाँचें?",
    ),
    path: [
      b("Mark F and 2F", "F और 2F अंकित करें"),
      b("Place the object", "वस्तु रखें"),
      b("Draw two rays", "दो किरणें खींचें"),
      b("Check image size and side", "प्रतिबिंब का आकार और दिशा जाँचें"),
    ],
    compare: [
      b("Concave mirror", "अवतल दर्पण"),
      b("Convex lens in air", "वायु में उत्तल लेंस"),
    ],
    rows: [
      [b("Focal length", "फोकस दूरी"), b("f < 0", "f < 0"), b("f > 0", "f > 0")],
      [
        b("Equation", "समीकरण"),
        b("1/f = 1/v + 1/u", "1/f = 1/v + 1/u"),
        b("1/f = 1/v − 1/u", "1/f = 1/v − 1/u"),
      ],
      [
        b("Magnification", "आवर्धन"),
        b("m = −v/u", "m = −v/u"),
        b("m = v/u", "m = v/u"),
      ],
    ],
    question: b(
      "An object is 15 cm to the left of a convex lens of focal length 10 cm. Can the image be caught on a screen?",
      "10 cm फोकस दूरी के उत्तल लेंस के बाईं ओर 15 cm पर वस्तु है। क्या इसका प्रतिबिंब पर्दे पर मिल सकता है?",
    ),
    solution: [
      b(
        "Light travels left to right. Use u = −15 cm and f = +10 cm. The object lies between F and 2F.",
        "प्रकाश बाएँ से दाएँ जाता है। u = −15 cm और f = +10 cm लें। वस्तु F और 2F के बीच है।",
      ),
      b(
        "1/v = 1/f + 1/u = 1/10 − 1/15 = 1/30. Thus v = +30 cm and m = 30/(−15) = −2.",
        "1/v = 1/f + 1/u = 1/10 − 1/15 = 1/30। अतः v = +30 cm और m = 30/(−15) = −2।",
      ),
      b(
        "Yes. Place the screen 30 cm to the right. The real, inverted image is twice as tall and beyond 2F, as the ray diagram predicts.",
        "हाँ। पर्दा दाईं ओर 30 cm पर रखें। वास्तविक, उल्टा प्रतिबिंब दोगुना बड़ा और 2F से परे है। यही किरण आरेख से भी मिलता है।",
      ),
    ],
  },
  eye: {
    focus: b(
      "Why can the eye focus on a book and then on the horizon?",
      "आँख पहले किताब और फिर क्षितिज पर फोकस कैसे करती है?",
    ),
    path: [
      b("Near object", "पास की वस्तु"),
      b("Ciliary muscles contract", "पक्ष्माभी पेशियाँ सिकुड़ती हैं"),
      b("Lens thickens", "लेंस मोटा होता है"),
      b("Focal length falls", "फोकस दूरी घटती है"),
    ],
    compare: [b("Myopia", "निकट दृष्टि दोष"), b("Hypermetropia", "दूर दृष्टि दोष")],
    rows: [
      [
        b("Blurred objects", "धुँधली वस्तुएँ"),
        b("Distant", "दूर की"),
        b("Nearby", "पास की"),
      ],
      [
        b("Uncorrected focus", "बिना सुधार फोकस"),
        b("Before retina", "रेटिना से पहले"),
        b("Behind retina", "रेटिना के पीछे"),
      ],
      [
        b("Correction", "सुधार"),
        b("Concave lens, P < 0", "अवतल लेंस, P < 0"),
        b("Convex lens, P > 0", "उत्तल लेंस, P > 0"),
      ],
    ],
    question: b(
      "A myopic eye has a far point of 80 cm. Find the lens power that lets it see a very distant tree. Ignore the eye–lens gap.",
      "निकट दृष्टि दोष वाली आँख का दूर बिंदु 80 cm है। बहुत दूर के पेड़ को देखने के लिए लेंस की क्षमता निकालें। आँख और लेंस का अंतर नगण्य मानें।",
    ),
    solution: [
      b(
        "The lens must make the parallel rays appear to come from the far point, 80 cm in front of the eye.",
        "लेंस से समानांतर किरणें ऐसी लगनी चाहिए जैसे वे आँख के सामने 80 cm दूर से आ रही हों।",
      ),
      b(
        "For a distant object, 1/u approaches zero. The image is virtual, so f = v = −0.80 m.",
        "दूर की वस्तु के लिए 1/u लगभग शून्य है। प्रतिबिंब आभासी है, अतः f = v = −0.80 m।",
      ),
      b(
        "P = 1/f = −1.25 D. The negative sign agrees with a diverging lens.",
        "P = 1/f = −1.25 D। ऋणात्मक चिह्न अपसारी लेंस को दर्शाता है।",
      ),
    ],
  },
  electricity: {
    focus: b(
      "Why does a parallel circuit draw more current at the same voltage?",
      "समान विभवांतर पर समानांतर संयोजन अधिक धारा क्यों लेता है?",
    ),
    path: [
      b("Add a branch", "शाखा जोड़ें"),
      b("More paths", "अधिक मार्ग"),
      b("Lower equivalent resistance", "कम तुल्य प्रतिरोध"),
      b("Higher total current", "अधिक कुल धारा"),
    ],
    compare: [b("Series", "श्रेणीक्रम"), b("Parallel", "समानांतर")],
    rows: [
      [
        b("Current", "धारा"),
        b("Same in each resistor", "हर प्रतिरोध में समान"),
        b("Branch currents add", "शाखाओं की धाराएँ जुड़ती हैं"),
      ],
      [
        b("Voltage", "विभवांतर"),
        b("Voltage drops add", "विभव पतन जुड़ते हैं"),
        b("Same across branches", "शाखाओं पर समान"),
      ],
      [
        b("Two resistors", "दो प्रतिरोध"),
        b("R = R₁ + R₂", "R = R₁ + R₂"),
        b("R = R₁R₂/(R₁ + R₂)", "R = R₁R₂/(R₁ + R₂)"),
      ],
    ],
    question: b(
      "A 4 Ω resistor and a 12 Ω resistor are connected in parallel across 6 V. Which releases more heat in 10 seconds?",
      "4 Ω और 12 Ω के प्रतिरोध 6 V पर समानांतर जुड़े हैं। 10 सेकंड में कौन अधिक ऊष्मा देगा?",
    ),
    solution: [
      b(
        "Voltage and time are equal for both branches. Use H = V²t/R, so lower resistance means greater heating.",
        "दोनों शाखाओं का विभवांतर और समय समान हैं। H = V²t/R में कम प्रतिरोध पर अधिक ऊष्मा मिलती है।",
      ),
      b(
        "4 Ω gives 36 × 10 / 4 = 90 J. The 12 Ω branch gives 36 × 10 / 12 = 30 J.",
        "4 Ω पर 36 × 10 / 4 = 90 J और 12 Ω पर 36 × 10 / 12 = 30 J मिलता है।",
      ),
      b(
        "The 4 Ω resistor releases 90 J, three times the 30 J released by the 12 Ω resistor. In series the same current passes through both and H = I²Rt reverses the comparison.",
        "4 Ω का प्रतिरोधक 90 J ऊष्मा देता है, जो 12 Ω के प्रतिरोधक की 30 J ऊष्मा की तीन गुनी है। श्रेणीक्रम में धारा समान होती है और H = I²Rt से तुलना उलट जाती है।",
      ),
    ],
  },
  magnetism: {
    focus: b(
      "Which rule gives the magnetic field and which gives the force?",
      "चुंबकीय क्षेत्र और बल की दिशा के लिए कौन सा नियम लगाएँ?",
    ),
    path: [
      b("Current in wire", "तार में धारा"),
      b("Circular field", "वृत्ताकार क्षेत्र"),
      b("Wire bent into loops", "तार के फेरे"),
      b("Fields reinforce inside", "भीतर क्षेत्र जुड़ते हैं"),
    ],
    compare: [
      b("Right-hand thumb rule", "दायाँ हाथ अंगूठा नियम"),
      b("Fleming’s left-hand rule", "फ्लेमिंग का बायाँ हाथ नियम"),
    ],
    rows: [
      [
        b("Find", "ज्ञात करें"),
        b("Field around a straight wire", "सीधे तार के चारों ओर क्षेत्र"),
        b("Force on a conductor", "चालक पर बल"),
      ],
      [
        b("Thumb", "अंगूठा"),
        b("Conventional current", "परंपरागत धारा"),
        b("Force", "बल"),
      ],
      [
        b("Other fingers", "अन्य उँगलियाँ"),
        b("Curl along field lines", "क्षेत्र की दिशा में मुड़ती हैं"),
        b("Index = field, middle = current", "तर्जनी = क्षेत्र, मध्यमा = धारा"),
      ],
    ],
    question: b(
      "Current flows to the right in a wire. A magnetic field points up the page. What happens to the force if both directions reverse?",
      "तार में धारा दाईं ओर और क्षेत्र कागज़ पर ऊपर की ओर है। दोनों दिशाएँ उलटने पर बल का क्या होगा?",
    ),
    solution: [
      b(
        "With the left index finger up and middle finger right, the thumb points out of the page.",
        "बाएँ हाथ की तर्जनी ऊपर और मध्यमा दाईं ओर रखने पर अंगूठा कागज़ से बाहर की ओर है।",
      ),
      b(
        "Reversing only the current sends the force into the page. Reversing the field as well flips the force again.",
        "केवल धारा उलटने पर बल कागज़ के भीतर होगा। क्षेत्र भी उलटने पर बल फिर उलट जाता है।",
      ),
      b(
        "The final force is out of the page. Its magnitude is unchanged if the current and field strengths stay the same.",
        "अंतिम बल कागज़ से बाहर है। धारा और क्षेत्र के परिमाण समान रहने पर बल का परिमाण भी समान रहेगा।",
      ),
    ],
  },
  environment: {
    focus: b(
      "Why does less energy reach each higher trophic level?",
      "हर अगले पोषी स्तर पर कम ऊर्जा क्यों पहुँचती है?",
    ),
    path: [
      b("Grass · 10,000 J", "घास · 10,000 J"),
      b("Grasshopper · 1,000 J", "टिड्डा · 1,000 J"),
      b("Frog · 100 J", "मेंढक · 100 J"),
      b("Snake · 10 J", "साँप · 10 J"),
    ],
    compare: [
      b("Energy transfer", "ऊर्जा स्थानांतरण"),
      b("Biomagnification", "जैव आवर्धन"),
    ],
    rows: [
      [
        b("Quantity", "राशि"),
        b("Energy in biomass", "जैवभार में ऊर्जा"),
        b("Concentration of persistent pollutants", "स्थायी प्रदूषक की सांद्रता"),
      ],
      [
        b("Up the chain", "अगले स्तर पर"),
        b("Generally decreases", "सामान्यतः घटती है"),
        b("Can increase", "बढ़ सकती है"),
      ],
      [
        b("Reason", "कारण"),
        b("Respiration, heat and uneaten material", "श्वसन, ऊष्मा और बचा पदार्थ"),
        b(
          "Predators consume many contaminated prey",
          "परभक्षी अनेक दूषित शिकार खाते हैं",
        ),
      ],
    ],
    question: b(
      "A hawk eats the snake in this chain. Estimate the energy at the hawk’s level. Is the same rule valid for pesticide concentration?",
      "इस शृंखला में बाज़ साँप को खाता है। बाज़ के स्तर पर ऊर्जा का अनुमान लगाएँ। क्या यही नियम कीटनाशक की सांद्रता पर लगेगा?",
    ),
    solution: [
      b(
        "Count transfers, not organisms. From grass to hawk there are four transfers.",
        "जीवों की जगह ऊर्जा स्थानांतरण गिनें। घास से बाज़ तक चार स्थानांतरण हैं।",
      ),
      b(
        "Using the approximate 10% rule, 10,000 × (0.1)⁴ = 1 J. Actual transfer efficiencies vary.",
        "लगभग 10% के नियम से 10,000 × (0.1)⁴ = 1 J। वास्तविक दक्षता बदल सकती है।",
      ),
      b(
        "About 1 J reaches the hawk. A persistent pesticide may accumulate in tissues and become more concentrated at higher levels. Its concentration cannot be calculated from the 10% energy rule.",
        "बाज़ तक लगभग 1 J ऊर्जा पहुँचती है। स्थायी कीटनाशक ऊतकों में जमा होकर ऊपरी स्तरों पर अधिक सांद्र हो सकता है। उसकी सांद्रता ऊर्जा के 10% नियम से नहीं निकलती।",
      ),
    ],
  },
};
