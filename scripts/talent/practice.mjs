// Each group supplies related distractors, a prompt and a teaching point.
const science = {
  6: [
    "Roots/Leaves/Stem/Flowers|Absorb water from soil/Use sunlight to make food/Support leaves and carry water/Contain the reproductive organs",
    "Sieving/Filtration/Evaporation/Handpicking|Separate bran from flour by particle size/Remove sand from water with porous paper/Recover salt by letting the water escape as vapour/Remove a few visible pebbles from rice by fingers",
    "Melting/Freezing/Condensation/Evaporation|Ice turning to liquid water/Liquid water forming ice/Water vapour forming drops on a cold glass/A wet towel drying in the open",
    "Carbohydrates/Proteins/Calcium/Vitamin C|Starch and sugars belong to this energy-giving group/Body growth and tissue repair require the amino acids supplied by this nutrient group/A mineral that gives bones and teeth strength/A vitamin abundant in citrus fruits that helps form collagen",
    "Magnet/Compass/Thermometer/Metre rule|An object with two poles that attracts iron filings/A direction finder with a freely turning magnetic needle/Measures how hot or cold an object is/Measures the length of a desk directly using marked divisions",
  ],
  7: [
    "Xylem/Phloem/Stomata/Root hairs|Carries water from roots to leaves inside the stem/Transports sugars from leaves to other plant parts/Tiny pores that regulate gas exchange at the leaf surface/Thin extensions that increase the absorbing surface of roots",
    "Incisors/Canines/Premolars/Molars|Flat front teeth that cut food/Pointed teeth suited to tearing food/Adult teeth immediately behind the canines and before the molars/Broad grinding teeth at the back behind the premolars",
    "Conduction/Convection/Radiation/Insulation|Energy travels along a metal rod without bulk motion/Warm water rises and cool water sinks in a circulating current/Solar energy travels across empty space/A trapped air layer in wool slows heat transfer",
    "Neutralisation/Rusting/Crystallisation/Freezing|An acid reacts with a base to give salt and water/Iron reacts with oxygen in the presence of moisture/A dissolved solid forms regular solid shapes as a solution cools/Liquid water becomes solid ice without forming a new substance",
    "Arteries/Veins/Capillaries/Platelets|Blood vessels carrying blood away from the heart/Blood vessels returning blood to the heart/Thin vessels where materials pass between blood and tissues/Cell fragments that help blood clot",
  ],
  8: [
    "Pressure/Friction/Gravity/Magnetism|Normal force divided by contact area/Contact force opposing relative sliding/Attraction that pulls a dropped ball towards Earth/Interaction between the poles of two bar magnets",
    "Amplitude/Frequency/Time period/Wavelength|Maximum displacement from the mean position/Number of oscillations completed per second/Time needed for one complete oscillation/Distance between two successive compressions in a sound wave",
    "Coal/Petroleum/Natural gas/Biogas|Solid fossil fuel formed mainly from buried vegetation/Crude liquid refined into petrol and diesel/Fossil fuel supplied in compressed form as CNG/Renewable fuel produced when organic waste decomposes without oxygen",
    "Reflection/Dispersion/Refraction/Scattering|Light returns to the same medium from a mirror/A prism splits white light into a spectrum/A pencil looks bent at the water surface because light changes speed/Small particles redirect sunlight in many directions",
    "Nucleus/Cell membrane/Chloroplast/Vacuole|Stores most of the genetic material of a plant cell/Selectively controls movement into and out of the cell/Contains chlorophyll and captures light for photosynthesis/Large fluid-filled compartment that helps maintain plant cell firmness",
  ],
};
const social = {
  6: [
    "Equator/Prime meridian/Tropic of Cancer/Arctic Circle|Zero degrees latitude separates the northern and southern hemispheres/Zero degrees longitude passes through Greenwich/The parallel near 23.5 degrees north crosses India/The parallel near 66.5 degrees north marks the Arctic region",
    "History/Geography/Archaeology/Numismatics|Study of past societies using written records and other evidence/Study of places and interactions between people and environments/Study of past societies through material remains such as tools and pottery/Specialised study of coins and currency",
    "Harappa/Mohenjo-daro/Dholavira/Lothal|The settlement on the Ravi that gave the civilisation its name/The Great Bath was found at this Indus city/The Harappan city in Kutch known for its large water reservoirs/The Gujarat site near the Gulf of Khambhat associated with a dockyard",
    "Gram Sabha/Gram Panchayat/Sarpanch/Ward|Assembly of registered voters in a village panchayat area/Elected local council responsible for village services/Elected head of a village panchayat in many Indian states/Smaller electoral area that chooses a local representative",
    "Rotation/Revolution/Orbit/Axis|Spinning of Earth that causes day and night/Earth completing its yearly journey around the Sun/The path followed by Earth around the Sun/Imaginary line through the poles about which Earth spins",
  ],
  7: [
    "Akbar/Babur/Shah Jahan/Aurangzeb|The Mughal ruler associated with Fatehpur Sikri and religious debates/The victor over Ibrahim Lodi at Panipat in 1526/The emperor who commissioned the Taj Mahal/The Mughal emperor who ruled from 1658 to 1707",
    "Crust/Mantle/Outer core/Inner core|The thin rocky outermost layer of Earth/The thick layer between the crust and core/The liquid metallic layer surrounding the solid centre/The solid metallic region at the very centre of Earth",
    "Weathering/Erosion/Deposition/Condensation|Rock breaks down at its original location/Flowing water carries loosened soil away/A slowing river drops sediment near its mouth/Water vapour cools and forms liquid droplets",
    "Legislature/Executive/Judiciary/Election Commission of India|Branch that debates and passes laws/Branch that implements laws and runs administration/Branch that interprets laws and resolves disputes/Constitutional body that supervises parliamentary elections in India",
    "Producer/Wholesaler/Retailer/Consumer|Makes goods for sale/Buys large quantities for resale to shops/Sells small quantities directly to buyers/Uses the finished goods to meet a need",
  ],
  8: [
    "1757/1764/1857/1947|The Battle of Plassey helped the East India Company expand in Bengal/The Battle of Buxar followed Plassey and preceded the grant of Diwani/The uprising at Meerut spread to Delhi during this year/India became independent from British rule in August of this year",
    "Judicial review/Universal adult franchise/Federalism/Secularism|Courts examine whether laws conform to the Constitution/All adult citizens have a vote subject to legal eligibility/Government powers are divided between national and regional levels/The state treats people of different religions equally and protects religious freedom",
    "Primary sector/Secondary sector/Tertiary sector/Household consumption|Growing cotton in a field/Converting cotton into cloth in a factory/Transporting finished cloth to shops for payment/A family uses purchased cloth to make clothes for itself",
    "Alluvial soil/Black soil/Laterite soil/Arid soil|River deposits build this soil across the northern plains/This moisture-retaining soil of the Deccan is associated with cotton/Intense leaching under high rainfall helps form this soil/Dry desert regions often have this sandy soil with little humus",
    "Raja Ram Mohan Roy/Ishwar Chandra Vidyasagar/Savitribai Phule/B R Ambedkar|The Brahmo Sabha founder who campaigned against sati/The educationist who championed the Hindu Widows Remarriage Act of 1856/The pioneer who taught girls in Pune alongside Jyotirao Phule/The anti-caste leader who chaired the Constitution Drafting Committee",
  ],
};
const english = [
  "bright:shining tiny:small rapid:fast silent:quiet clever:smart begin:start glad:happy finish:end gift:present jump:leap",
  "ancient:old brave:courageous loyal:faithful reply:respond select:choose permit:allow assist:help polite:courteous error:mistake wealthy:rich",
  "brief:short calm:peaceful eager:keen fragile:delicate honest:truthful purchase:buy vacant:empty enormous:huge difficult:hard accurate:correct",
  "abundant:plentiful reluctant:unwilling concise:brief genuine:authentic diligent:hardworking timid:shy essential:necessary expand:enlarge apparent:obvious obstacle:barrier",
  "resilient:tough impartial:unbiased immense:vast obsolete:outdated meticulous:careful inevitable:unavoidable diminish:decrease tranquil:peaceful persuade:convince hostile:unfriendly",
  "ambiguous:unclear benevolent:kind candid:frank coherent:logical diligent:industrious emulate:imitate frugal:thrifty hostile:antagonistic lucid:clear plausible:believable",
  "alleviate:relieve corroborate:confirm ephemeral:fleeting pragmatic:practical tenacious:persistent arduous:difficult eloquent:expressive prudent:wise ubiquitous:omnipresent mitigate:lessen",
];
const hindi = [
  "दिन:रात ऊपर:नीचे सुख:दुख नया:पुराना पास:दूर अच्छा:बुरा आगे:पीछे छोटा:बड़ा उजाला:अँधेरा सरल:कठिन",
  "लाभ:हानि सत्य:असत्य जन्म:मृत्यु आशा:निराशा जय:पराजय मित्र:शत्रु उचित:अनुचित आरंभ:अंत मान:अपमान प्रश्न:उत्तर",
  "आय:व्यय उन्नति:अवनति प्रकाश:अंधकार स्वतंत्र:परतंत्र स्थिर:गतिशील सफल:असफल उपस्थित:अनुपस्थित साहस:भय स्वदेश:विदेश आदर:अनादर",
  "आस्तिक:नास्तिक अनुकूल:प्रतिकूल आकर्षण:विकर्षण उत्थान:पतन एकता:अनेकता कृत्रिम:प्राकृतिक मौखिक:लिखित सजीव:निर्जीव निंदा:स्तुति निर्माण:विनाश",
  "अल्प:अधिक आस्तिकता:नास्तिकता आश्रित:स्वतंत्र उदार:कृपण उत्कृष्ट:निकृष्ट गुप्त:प्रकट जटिल:सरल निर्यात:आयात साकार:निराकार विस्तार:संक्षेप",
  "अनिवार्य:ऐच्छिक अवनति:उन्नति उदय:अस्त कृतज्ञ:कृतघ्न प्रत्यक्ष:परोक्ष भौतिक:आध्यात्मिक यश:अपयश शाश्वत:क्षणिक संयोग:वियोग समष्टि:व्यष्टि",
  "अमृत:विष आगमन:प्रस्थान आर्द्र:शुष्क उर्वर:बंजर उन्मुख:विमुख ग्राह्य:त्याज्य नश्वर:अविनाशी पराधीन:स्वाधीन समृद्धि:विपन्नता सुलभ:दुर्लभ",
];
const geography = [
  "भारत:नई-दिल्ली नेपाल:काठमांडू भूटान:थिम्फू बांग्लादेश:ढाका चीन:बीजिंग जापान:टोक्यो फ्रांस:पेरिस जर्मनी:बर्लिन इटली:रोम रूस:मॉस्को",
  "Australia:Canberra Canada:Ottawa Brazil:Brasília Egypt:Cairo Greece:Athens Spain:Madrid Portugal:Lisbon Thailand:Bangkok Kenya:Nairobi Mexico:Mexico-City",
  "Argentina:Buenos-Aires Chile:Santiago Peru:Lima Colombia:Bogotá Sweden:Stockholm Norway:Oslo Finland:Helsinki Denmark:Copenhagen Austria:Vienna Hungary:Budapest",
  "Vietnam:Hanoi Mongolia:Ulaanbaatar Afghanistan:Kabul Pakistan:Islamabad Iran:Tehran Iraq:Baghdad Qatar:Doha Oman:Muscat Jordan:Amman Bahrain:Manama",
  "Poland:Warsaw Romania:Bucharest Bulgaria:Sofia Serbia:Belgrade Croatia:Zagreb Slovakia:Bratislava Slovenia:Ljubljana Ireland:Dublin Iceland:Reykjavík Belgium:Brussels",
  "Ghana:Accra Nigeria:Abuja Ethiopia:Addis-Ababa Uganda:Kampala Rwanda:Kigali Zambia:Lusaka Zimbabwe:Harare Morocco:Rabat Tunisia:Tunis Senegal:Dakar",
  "Estonia:Tallinn Lithuania:Vilnius Latvia:Riga Armenia:Yerevan Georgia:Tbilisi Azerbaijan:Baku Uzbekistan:Tashkent Kazakhstan:Astana Kyrgyzstan:Bishkek Tajikistan:Dushanbe",
];
const opposites = [
  "early:late wide:narrow loud:quiet empty:full light:heavy weak:strong clean:dirty wet:dry open:closed tall:short",
  "arrive:depart accept:reject borrow:lend victory:defeat shallow:deep rough:smooth ascend:descend include:exclude major:minor public:private",
  "increase:decrease modern:ancient generous:selfish expand:contract temporary:permanent innocent:guilty visible:invisible exterior:interior patient:impatient scarce:abundant",
  "optimistic:pessimistic flexible:rigid artificial:natural conceal:reveal voluntary:compulsory frequent:rare accurate:inaccurate humble:arrogant definite:uncertain reward:punishment",
  "transparent:opaque superior:inferior deliberate:accidental rural:urban unite:divide fertile:barren admit:deny advance:retreat bold:timid cautious:reckless",
  "abstract:concrete extravagant:frugal scarce:plentiful impartial:biased hostile:friendly superficial:profound triumph:failure trivial:significant authentic:fake deliberate:unintentional",
  "ambiguous:explicit benign:harmful transient:lasting meticulous:careless apathetic:enthusiastic mitigate:aggravate eloquent:inarticulate obsolete:current docile:defiant endorse:oppose",
];
const similar = [
  "जल:पानी घर:मकान फूल:पुष्प आँख:नेत्र पेड़:वृक्ष सूरज:सूर्य चाँद:चंद्रमा हवा:वायु धरती:पृथ्वी आग:अग्नि",
  "आकाश:गगन नदी:सरिता पहाड़:पर्वत मित्र:सखा वन:जंगल समुद्र:सागर बादल:मेघ रात:रात्रि दिन:दिवस रास्ता:मार्ग",
  "हाथ:कर राजा:नरेश शेर:सिंह दूध:दुग्ध घोड़ा:अश्व हाथी:गज साँप:सर्प वर्षा:वृष्टि कमल:पंकज पक्षी:खग",
  "सूर्य:रवि चंद्रमा:शशि धरती:धरा सागर:सिंधु पवन:समीर जल:नीर अग्नि:अनल आकाश:नभ जंगल:कानन आँख:नयन",
  "हृदय:उर मेघ:जलद रात्रि:निशा बिजली:दामिनी मोर:मयूर सोना:स्वर्ण शरीर:देह किरण:रश्मि बुद्धि:मति दुःख:शोक",
  "अमृत:सुधा विष:गरल ईश्वर:प्रभु देवता:सुर दानव:असुर सूर्य:भास्कर कमल:सरोज समुद्र:रत्नाकर आकाश:व्योम चंद्रमा:इंदु",
  "बादल:वारिद धरती:वसुंधरा पक्षी:विहग आग:पावक वायु:मारुत नदी:तटिनी रात:यामिनी सूर्य:दिनकर वन:अरण्य घोड़ा:तुरंग",
];
const facts = [
  [
    "Which sport uses",
    "The sport that uses",
    "a-shuttlecock:Badminton a-wicket:Cricket a-pommel-horse:Gymnastics a-scrum:Rugby a-hole-in-one:Golf a-slam-dunk:Basketball a-knockout-in-the-ring:Boxing a-foil-on-a-piste:Fencing a-checkmate:Chess a-butterfly-stroke:Swimming",
  ],
  [
    "Which instrument measures",
    "The instrument that measures",
    "temperature:Thermometer atmospheric-pressure:Barometer wind-speed:Anemometer rainfall:Rain-gauge electric-current:Ammeter potential-difference:Voltmeter humidity:Hygrometer vehicle-speed:Speedometer distance-travelled-by-a-car:Odometer liquid-density:Hydrometer",
  ],
  [
    "Which Indian city is home to",
    "The Indian city that is home to",
    "the-Taj-Mahal:Agra the-Hawa-Mahal:Jaipur the-Gateway-of-India:Mumbai the-Charminar:Hyderabad the-Qutub-Minar:Delhi the-Victoria-Memorial:Kolkata the-Golden-Temple:Amritsar the-Bara-Imambara:Lucknow the-Rock-Garden-of-Nek-Chand:Chandigarh the-Sabarmati-Ashram:Ahmedabad",
  ],
  [
    "What is the SI unit of",
    "The SI unit of",
    "force:newton energy:joule power:watt pressure:pascal electric-charge:coulomb frequency:hertz resistance:ohm electric-current:ampere magnetic-flux:weber capacitance:farad",
  ],
  [
    "Which element has the symbol",
    "The element that has the symbol",
    "Na:Sodium K:Potassium Ag:Silver Au:Gold Fe:Iron W:Tungsten Cu:Copper Pb:Lead Sn:Tin Hg:Mercury",
  ],
  [
    "Who wrote",
    "The author of",
    "Gitanjali:Rabindranath-Tagore Godaan:Premchand Malgudi-Days:R.K.-Narayan The-Discovery-of-India:Jawaharlal-Nehru Pride-and-Prejudice:Jane-Austen Hamlet:William-Shakespeare Animal-Farm:George-Orwell Great-Expectations:Charles-Dickens The-Jungle-Book:Rudyard-Kipling The-Time-Machine:H.G.-Wells",
  ],
  [
    "Which field studies",
    "The field that studies",
    "insects:Entomology birds:Ornithology fungi:Mycology fossils:Palaeontology earthquakes:Seismology coins:Numismatics inscriptions:Epigraphy algae:Phycology inland-waters:Limnology human-populations:Demography",
  ],
];
const B = (en, hi) => ({ en, hi });
export function practice(grade) {
  const bank = [];
  function add(subject, question, choices, correct, why, family) {
    bank.push({
      subject,
      question,
      options: choices.map((text) => ({ text })),
      correct,
      why,
      family,
    });
  }
  for (const [subject, groups] of [
    ["Science", science[grade]],
    ["Social Science", social[grade]],
  ]) {
    for (const row of groups || []) {
      const [terms, clues] = row.split("|").map((s) => s.split("/"));
      clues.forEach((clue, i) => {
        const other = (i + 1) % 4;
        add(
          subject,
          "Which matches this description? " + clue + ".",
          terms,
          i,
          terms[i] +
            " — " +
            clue +
            ". Compare with " +
            terms[other] +
            " — " +
            clues[other].toLowerCase() +
            ".",
          terms[0],
        );
      });
    }
  }
  for (const [subject, set] of [
    ["English", english],
    ["Hindi", hindi],
    ["GK", geography],
  ]) {
    const pairs = set[grade - 6]
      .split(" ")
      .map((x) => x.replaceAll("-", " ").split(":"));
    pairs.forEach(([a, b], i) => {
      const choices = (index) =>
        [0, 1, 3, 6].map((n) => pairs[(n + i) % pairs.length][index]);
      const [c, d] = pairs[(i + 1) % pairs.length];
      const isHindi = subject === "Hindi" || (subject === "GK" && grade === 6);
      const why =
        subject === "English"
          ? `“${a}” and “${b}” have similar meanings. “${d}” is closer to “${c}”.`
          : subject === "Hindi"
            ? `“${a}” और “${b}” विपरीत अर्थ देते हैं। “${d}” का जोड़ा “${c}” से बनता है।`
            : isHindi
              ? `${a} की राजधानी ${b} है। ${d}, ${c} की राजधानी है।`
              : `${b} is the capital of ${a}. ${d} is the capital of ${c}.`;
      const reverse = i % 2 === 1;
      const x = reverse ? b : a;
      const prompt =
        subject === "English"
          ? `Which word is closest in meaning to “${x}”?`
          : subject === "Hindi"
            ? `“${x}” का विपरीतार्थक शब्द चुनें।`
            : isHindi
              ? reverse
                ? `${x} किस देश की राजधानी है?`
                : `${x} की राजधानी क्या है?`
              : reverse
                ? `${x} is the capital of which country?`
                : `What is the capital of ${x}?`;
      add(subject, prompt, choices(reverse ? 0 : 1), 0, why, a);
    });
  }
  const [stem, explanation, data] = facts[grade - 6];
  for (const [subject, row] of [
    ["English", opposites[grade - 6]],
    ["Hindi", similar[grade - 6]],
    ["GK", data],
  ]) {
    const pairs = row.split(" ").map((x) => x.replaceAll("-", " ").split(":"));
    pairs.forEach(([a, b], i) => {
      const [c, d] = pairs[(i + 1) % pairs.length];
      const prompt =
        subject === "Hindi"
          ? `“${a}” का पर्यायवाची शब्द चुनें।`
          : subject === "English"
            ? `Which word is opposite in meaning to “${a}”?`
            : `${stem} ${a}?`;
      const why =
        subject === "Hindi"
          ? `“${a}” और “${b}” एक ही अर्थ में प्रयुक्त होते हैं। “${d}” का अर्थ “${c}” है।`
          : subject === "English"
            ? `“${a}” means the opposite of “${b}”. “${d}” is the opposite of “${c}”.`
            : `${explanation} ${a} is ${b}. Compare the other pair — ${c} → ${d}.`;
      add(
        subject,
        prompt,
        [0, 1, 4, 7].map((n) => pairs[(i + n) % pairs.length][1]),
        0,
        why,
        a + "-extra",
      );
    });
  }
  function numeric(subject, family, q, v, why, step = 1) {
    const rank = Math.min(
      (bank.length + Math.floor(bank.length / 4)) % 4,
      Math.floor(v / step),
    );
    add(
      subject,
      q,
      [0, 1, 2, 3].map((i) => String(v + (i - rank) * step)),
      rank,
      why,
      family,
    );
  }
  for (let i = 0; i < 10; i++) {
    const a = grade + i,
      b = 2 + (i % 5),
      k = grade - 3 + i;
    const reason = (family, q, v, why) =>
      numeric("Reasoning", family, q, v, why);
    reason(
      "gaps",
      B(
        `Find the next term: ${a}, ${a + b}, ${a + 2 * b + 1}, ${a + 3 * b + 3}, …`,
        `अगला पद चुनें: ${a}, ${a + b}, ${a + 2 * b + 1}, ${a + 3 * b + 3}, …`,
      ),
      a + 4 * b + 6,
      B(
        `The gaps increase by one: ${b}, ${b + 1}, ${b + 2}. Add ${b + 3} to ${a + 3 * b + 3}.`,
        `अंतर क्रमशः ${b}, ${b + 1}, ${b + 2} हैं। अब ${a + 3 * b + 3} में ${b + 3} जोड़ें।`,
      ),
    );
    reason(
      "rank",
      B(
        `Asha ranks ${a} from the front and ${k} from the back. How many students are in line?`,
        `आशा का आगे से स्थान ${a} और पीछे से ${k} है। पंक्ति में कितने विद्यार्थी हैं?`,
      ),
      a + k - 1,
      B(
        `Both counts include Asha. Subtract one: ${a} + ${k} − 1 = ${a + k - 1}.`,
        `आशा दोनों गिनतियों में है। इसलिए ${a} + ${k} − 1 = ${a + k - 1}।`,
      ),
    );
    reason(
      "turn",
      B(
        `Walk ${a} m east, ${b} m north and ${a} m west. How far are you from the start in metres?`,
        `${a} मीटर पूर्व, ${b} मीटर उत्तर और ${a} मीटर पश्चिम चलने पर आरंभ से दूरी कितने मीटर है?`,
      ),
      b,
      B(
        `The east and west distances cancel. Only the ${b} m northward movement remains.`,
        `पूर्व और पश्चिम की दूरियाँ बराबर हैं। उत्तर की दिशा में ${b} मीटर का अंतर बचता है।`,
      ),
    );
    reason(
      "code",
      B(
        `If the rule is multiply by ${b} then add ${k}, what is the code for ${a}?`,
        `नियम है ${b} से गुणा करके ${k} जोड़ना। ${a} का कूट क्या होगा?`,
      ),
      a * b + k,
      `${a} × ${b} + ${k} = ${a * b + k}`,
    );
    reason(
      "pairs",
      B(
        `Each of ${a} friends shakes hands once with every other friend. How many handshakes?`,
        `${a} दोस्त आपस में हर दूसरे दोस्त से एक बार हाथ मिलाते हैं। कुल कितनी बार हाथ मिलेंगे?`,
      ),
      (a * (a - 1)) / 2,
      B(
        `Each pair is counted twice. ${a} × ${a - 1} ÷ 2 = ${(a * (a - 1)) / 2}.`,
        `हर जोड़ी दो बार गिनी जाती है। ${a} × ${a - 1} ÷ 2 = ${(a * (a - 1)) / 2}।`,
      ),
    );
    if (grade <= 8) {
      const math = (family, q, v, why) => numeric("Maths", family, q, v, why);
      math(
        "area",
        B(
          `Area in cm² of a rectangle ${a} cm by ${b} cm?`,
          `${a} सेमी और ${b} सेमी भुजाओं वाले आयत का क्षेत्रफल कितने वर्ग सेमी है?`,
        ),
        a * b,
        B(
          `Length × breadth = ${a} × ${b} = ${a * b} cm².`,
          `लंबाई × चौड़ाई = ${a} × ${b} = ${a * b} वर्ग सेमी।`,
        ),
      );
      math(
        "perimeter",
        B(
          `A square has perimeter ${4 * a} m. Find one side in metres.`,
          `वर्ग का परिमाप ${4 * a} मीटर है। भुजा कितने मीटर है?`,
        ),
        a,
        B(
          `Four equal sides give ${4 * a} ÷ 4 = ${a} m.`,
          `चार बराबर भुजाएँ हैं। ${4 * a} ÷ 4 = ${a} मीटर।`,
        ),
      );
      math(
        "ratio",
        B(
          `If ${b} pens cost ₹${a * b}, what do ${b + 3} pens cost in rupees at the same rate?`,
          `${b} पेन का मूल्य ₹${a * b} है। उसी दर से ${b + 3} पेन का मूल्य कितने रुपये है?`,
        ),
        a * (b + 3),
        `${a * b} ÷ ${b} = ${a},  ${a} × ${b + 3} = ${a * (b + 3)}`,
      );
      math(
        "fraction",
        `${a} × (${b}/${a}) + ${k} = ?`,
        b + k,
        `(${a} ÷ ${a}) × ${b} + ${k} = ${b} + ${k} = ${b + k}`,
      );
      math(
        "equation",
        `${b}x + ${k} = ${b * a + k}.  x = ?`,
        a,
        `x = (${b * a + k} − ${k}) ÷ ${b} = ${a}`,
      );
      math(
        "mean",
        B(
          `Find the mean of ${a - b}, ${a}, ${a + b}.`,
          `${a - b}, ${a}, ${a + b} का औसत निकालें।`,
        ),
        a,
        `(${a - b} + ${a} + ${a + b}) ÷ 3 = ${a * 3} ÷ 3 = ${a}`,
      );
      math(
        "percent",
        `${b * 5}% × ${a * 20} = ?`,
        a * b,
        `(${b * 5} ÷ 100) × ${a * 20} = ${a * b}`,
      );
      if (grade >= 7)
        math(
          "triangle",
          B(
            `Two angles of a triangle are ${a * 3}° and ${b * 9}°. Find the third in degrees.`,
            `त्रिभुज के दो कोण ${a * 3}° और ${b * 9}° हैं। तीसरा कोण कितने अंश का है?`,
          ),
          180 - a * 3 - b * 9,
          `180° − ${a * 3}° − ${b * 9}° = ${180 - a * 3 - b * 9}°`,
        );
      if (grade === 8)
        math(
          "power",
          `(${a}² − ${b}²) ÷ (${a} − ${b}) = ?`,
          a + b,
          `(a² − b²) = (a − b)(a + b).  ${a} + ${b} = ${a + b}`,
        );
    }
  }
  return bank;
}
