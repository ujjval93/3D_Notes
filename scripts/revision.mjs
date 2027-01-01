// Worked applications for Class 9. Keep each translation beside its source.
const card = (en, hi, why, reason, rule, tip) => ({
  question: { en, hi },
  solution: { en: why, hi: reason },
  takeaway: { en: rule, hi: tip }
});

export const revision = {
  matter: card(
    "Two identical wet towels hang in the shade. Why does the one under a fan dry sooner?",
    "दो एक जैसे गीले तौलिए छाया में हैं। पंखे के नीचे वाला पहले क्यों सूखता है?",
    "Water molecules escape from both surfaces. The fan carries moist air away, so fewer molecules return to the cloth. More water escapes each second.",
    "दोनों सतहों से जल के अणु निकलते हैं। पंखा नम हवा हटा देता है, इसलिए कम अणु कपड़े पर लौटते हैं। हर सेकंड अधिक पानी निकल जाता है।",
    "Evaporation can occur below the boiling point. Moving air speeds it up even without heating.",
    "क्वथनांक से नीचे भी वाष्पीकरण होता है। बिना गर्म किए भी चलती हवा इसे तेज करती है।"
  ),
  mixtures: card(
    "How would you recover sand, salt and water separately from a mixture of all three?",
    "रेत, नमक और पानी के मिश्रण से तीनों को अलग कैसे प्राप्त करेंगे?",
    "Filter out the insoluble sand. Distil the filtrate, collecting condensed water in a second container. Salt remains behind as the water leaves.",
    "छानकर अघुलनशील रेत हटाएँ। छने हुए घोल का आसवन करें और भाप को ठंडा करके दूसरे बर्तन में पानी इकट्ठा करें। पानी निकलने पर नमक बचता है।",
    "Filter paper lets dissolved salt through. Evaporation alone loses the water vapour.",
    "घुला नमक फ़िल्टर से निकल जाता है। केवल वाष्पीकरण करने पर जलवाष्प इकट्ठी नहीं होती।"
  ),
  atoms: card(
    "Water contains hydrogen and oxygen in a mass ratio of 1 to 8. How much of each is in 27 g of water?",
    "जल में हाइड्रोजन और ऑक्सीजन का द्रव्यमान अनुपात 1 और 8 है। 27 g जल में दोनों कितने हैं?",
    "There are 9 equal mass parts. Each weighs 27 ÷ 9 = 3 g. Hydrogen accounts for 3 g and oxygen for 8 × 3 = 24 g.",
    "कुल 9 बराबर भाग हैं। हर भाग 27 ÷ 9 = 3 g है। हाइड्रोजन 3 g और ऑक्सीजन 8 × 3 = 24 g है।",
    "The formula H2O gives the atom count ratio of 2 to 1. Mass ratios also depend on atomic masses.",
    "H2O में परमाणुओं की संख्या का अनुपात 2 और 1 है। द्रव्यमान अनुपात के लिए परमाणु द्रव्यमान भी देखें।"
  ),
  structure: card(
    "A sodium atom has 11 protons and 12 neutrons. It loses one electron. What changes?",
    "सोडियम परमाणु में 11 प्रोटॉन और 12 न्यूट्रॉन हैं। एक इलेक्ट्रॉन खोने पर क्या बदलता है?",
    "The ion has 10 electrons. Its charge is +1 because 11 positive charges balance only 10 negative charges. Its mass number stays 11 + 12 = 23.",
    "आयन में 10 इलेक्ट्रॉन बचे। 11 धन आवेश और 10 ऋण आवेश होने से कुल आवेश +1 है। द्रव्यमान संख्या 11 + 12 = 23 ही रहती है।",
    "Changing electrons changes charge. Changing the proton count changes the element.",
    "इलेक्ट्रॉन बदलने से आवेश बदलता है। प्रोटॉन की संख्या बदलने से तत्व बदलता है।"
  ),
  cell: card(
    "A potato strip becomes limp in concentrated salt water. What happens when you transfer it to fresh water?",
    "गाढ़े नमक के घोल में आलू की पट्टी ढीली हो जाती है। उसे साफ पानी में रखने पर क्या होगा?",
    "In the salt solution, water leaves the cells by osmosis. In fresh water the net flow reverses. If the membranes are intact, pressure against the walls increases and the strip firms up.",
    "नमक के घोल में परासरण से पानी कोशिकाओं से बाहर जाता है। साफ पानी में प्रवाह उलट जाता है। झिल्लियाँ सही हों तो कोशिका भित्ति पर दबाव बढ़ता है और पट्टी फिर कड़ी होती है।",
    "Trace the movement of water across the selectively permeable membrane.",
    "चयनात्मक पारगम्य झिल्ली के आर-पार पानी के प्रवाह की दिशा देखें।"
  ),
  tissues: card(
    "Why can a young leaf stalk bend in wind while a coconut husk feels tough?",
    "हवा में पत्ती का कोमल डंठल मुड़ जाता है, जबकि नारियल का रेशा सख्त क्यों होता है?",
    "Living collenchyma cells have unevenly thickened corners and support bending. Coconut fibres contain sclerenchyma with thick, lignified walls that resist deformation.",
    "जीवित स्थूलकोण ऊतक की कोशिकाओं के कोने असमान रूप से मोटे होते हैं और लचीलापन देते हैं। नारियल के दृढ़ ऊतक की मोटी लिग्निनयुक्त भित्तियाँ आकार बदलने का विरोध करती हैं।",
    "Link wall structure to the kind of support the plant needs.",
    "भित्ति की बनावट को पौधे की सहारे की जरूरत से जोड़ें।"
  ),
  motion: card(
    "A runner completes one 400 m lap in 80 s. Find average speed and average velocity.",
    "धावक 400 m का एक चक्कर 80 s में पूरा करता है। औसत चाल और औसत वेग निकालें।",
    "The path length is 400 m, so average speed is 400 ÷ 80 = 5 m/s. The finish coincides with the start, so displacement and average velocity are zero.",
    "कुल दूरी 400 m है, इसलिए औसत चाल 400 ÷ 80 = 5 m/s है। शुरुआत और अंत एक स्थान पर हैं, इसलिए विस्थापन और औसत वेग शून्य हैं।",
    "For velocity, mark the start and end before doing arithmetic.",
    "वेग निकालने से पहले आरंभ और अंत के बिंदु पहचानें।"
  ),
  force: card(
    "A 0.2 kg ball moving at 10 m/s stops in 0.1 s. What if the stopping time doubles?",
    "10 m/s से चलती 0.2 kg की गेंद 0.1 s में रुकती है। रुकने का समय दोगुना हो तो क्या होगा?",
    "The momentum change has magnitude 0.2 × 10 = 2 kg·m/s. The average force falls from 2 ÷ 0.1 = 20 N to 2 ÷ 0.2 = 10 N, opposite the original motion.",
    "संवेग परिवर्तन का परिमाण 0.2 × 10 = 2 kg·m/s है। औसत बल 2 ÷ 0.1 = 20 N से घटकर 2 ÷ 0.2 = 10 N होता है। दिशा आरंभिक गति के विपरीत है।",
    "A catcher moves their hands back to spread the same impulse over more time.",
    "कैच लेते समय हाथ पीछे खींचने से वही आवेग अधिक समय में मिलता है।"
  ),
  gravity: card(
    "A 60 kg astronaut visits the Moon. Take Earth gravity as 9.8 m/s² and lunar gravity as one sixth of that. Find both weights.",
    "60 kg का अंतरिक्ष यात्री चंद्रमा पर जाता है। पृथ्वी पर g = 9.8 m/s² और चंद्रमा पर इसका छठा भाग लें। दोनों जगह भार निकालें।",
    "Weight is mg. On Earth it is 60 × 9.8 = 588 N. On the Moon it is 588 ÷ 6 = 98 N. The mass remains 60 kg.",
    "भार mg है। पृथ्वी पर 60 × 9.8 = 588 N और चंद्रमा पर 588 ÷ 6 = 98 N है। द्रव्यमान 60 kg ही है।",
    "Use newtons for weight and kilograms for mass.",
    "भार के लिए न्यूटन और द्रव्यमान के लिए किलोग्राम लिखें।"
  ),
  energy: card(
    "You lift a 2 kg bag by 1.5 m and then hold it still for 30 s. Take g = 10 m/s². How much work do you do on it?",
    "आप 2 kg का बैग 1.5 m उठाकर 30 s स्थिर रखते हैं। g = 10 m/s² लें। बैग पर आपने कितना कार्य किया?",
    "Starting and ending at rest, the lift adds mgh = 2 × 10 × 1.5 = 30 J. While holding the bag, displacement is zero, so no further mechanical work is done on it.",
    "आरंभ और अंत में बैग विराम में है। उठाने पर mgh = 2 × 10 × 1.5 = 30 J ऊर्जा बढ़ती है। स्थिर रखने पर विस्थापन शून्य है, इसलिए बैग पर अतिरिक्त यांत्रिक कार्य शून्य है।",
    "Muscles can consume energy even when the bag does not move.",
    "बैग स्थिर रहने पर भी मांसपेशियाँ ऊर्जा खर्च कर सकती हैं।"
  ),
  sound: card(
    "A clap returns as an echo after 0.6 s. Sound travels at 340 m/s. How far away is the wall?",
    "ताली की प्रतिध्वनि 0.6 s बाद सुनाई देती है। ध्वनि की चाल 340 m/s है। दीवार कितनी दूर है?",
    "Sound travels 340 × 0.6 = 204 m on the round trip. The wall is halfway along that path, at 102 m.",
    "जाने और लौटने की कुल दूरी 340 × 0.6 = 204 m है। दीवार की दूरी इसकी आधी यानी 102 m है।",
    "Divide by two only when the given time includes the return journey.",
    "समय में वापसी भी शामिल हो तभी दूरी को दो से भाग दें।"
  ),
  food: card(
    "A farmer grows wheat after peas. Why might the wheat need less nitrogen fertiliser?",
    "किसान मटर के बाद गेहूँ उगाता है। गेहूँ को कम नाइट्रोजन उर्वरक की जरूरत क्यों पड़ सकती है?",
    "Rhizobium in pea root nodules fixes atmospheric nitrogen. As roots and crop residues decompose, some of that nitrogen becomes available to the next crop. The benefit depends on how much residue remains.",
    "मटर की जड़ की गाँठों में राइजोबियम वायुमंडलीय नाइट्रोजन का स्थिरीकरण करता है। जड़ें और फसल के अवशेष सड़ने पर कुछ नाइट्रोजन अगली फसल को मिलती है। लाभ बचे हुए अवशेषों पर निर्भर है।",
    "Successive crops on the same field illustrate crop rotation. Intercropping grows crops together in a row pattern.",
    "एक ही खेत में क्रम से फसलें लेना फसल चक्र है। अंतराफसली खेती में अलग फसलें एक साथ तय कतारों में उगती हैं।"
  )
};
