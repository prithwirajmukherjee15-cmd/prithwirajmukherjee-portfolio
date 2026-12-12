// What the teacher writes on the board and says out loud, one lesson per subject.
// Board lines are drawn in Kalam (it covers Latin and Devanagari).
// `say` lines are spoken (where the browser has a voice) and shown as subtitles.

export const TEACHERS = {
  sir: { name: 'Sharma Sir', body: 'm', gender: 'male' },
  maam: { name: 'Banerjee Ma’am', body: 'f', gender: 'female' },
};

export const LESSONS = [
  {
    id: 'physics', subject: 'Physics', teacher: 'sir', lang: 'en-IN',
    title: 'PHYSICS — Rotational Motion',
    lines: [
      'Torque  τ = r × F     (N m)',
      'τ = r F sin θ',
      'Rod about its centre:  I = ML² / 12',
      'Angular momentum  L = I ω',
      'Static friction  f ≤ μₛ N',
    ],
    homework: 'HW: 5 numericals on torque',
    diagram: 'lever',
    say: [
      'Torque is the turning effect of a force. Tau equals r cross F.',
      'Push a door near the hinge and it barely moves. Push at the handle and it swings. Same force, bigger r, more torque.',
      'For a thin rod about its centre, the moment of inertia is M L squared by twelve.',
      'If no external torque acts, angular momentum is conserved. That is why a skater spins faster with the arms pulled in.',
      'Static friction can grow only up to mu times the normal reaction. Beyond that, the body starts sliding.',
    ],
  },
  {
    id: 'maths', subject: 'Maths', teacher: 'sir', lang: 'en-IN',
    title: 'MATHS — Quadratic Equations',
    lines: [
      'ax² + bx + c = 0,   a ≠ 0',
      'x = ( −b ± √(b² − 4ac) ) / 2a',
      'D = b² − 4ac',
      'D > 0: two real roots   D = 0: equal   D < 0: no real roots',
      'x² − 5x + 6 = 0  →  (x − 2)(x − 3) = 0  →  x = 2, 3',
    ],
    homework: 'HW: Exercise on the quadratic formula',
    say: [
      'A quadratic equation has degree two, so it can have at most two roots.',
      'The discriminant, b squared minus four a c, tells us the nature of the roots before we even solve.',
      'If D is positive, two real roots. If D is zero, two equal roots. If D is negative, no real roots.',
      'x squared minus five x plus six. Two into three is six, two plus three is five. So x is two or three.',
      'Check it: sum of the roots is minus b by a, which is five. Product is c by a, which is six.',
    ],
  },
  {
    id: 'history', subject: 'History', teacher: 'sir', lang: 'en-IN',
    title: 'HISTORY — The Revolt of 1857',
    lines: [
      '10 May 1857: sepoys rise at Meerut, march to Delhi',
      'Delhi: Bahadur Shah Zafar proclaimed their leader',
      'Jhansi: Rani Lakshmibai    Kanpur: Nana Saheb, Tantia Tope',
      'Lucknow: Begum Hazrat Mahal',
      '1858: rule passes from the Company to the Crown',
    ],
    homework: 'HW: Causes of the revolt, one page',
    say: [
      'On the tenth of May, eighteen fifty seven, the sepoys at Meerut rose in revolt and marched to Delhi.',
      'In Delhi they declared the old Mughal emperor, Bahadur Shah Zafar, their leader.',
      'Rani Lakshmibai of Jhansi led her troops herself. In Kanpur it was Nana Saheb and Tantia Tope.',
      'In Lucknow, Begum Hazrat Mahal led the resistance.',
      'After the revolt, the Government of India Act of eighteen fifty eight ended Company rule, and India came under the British Crown.',
    ],
  },
  {
    id: 'chemistry', subject: 'Chemistry', teacher: 'maam', lang: 'en-IN',
    title: 'CHEMISTRY — Mole Concept',
    lines: [
      '1 mole = 6.022 × 10²³ particles   (Nₐ)',
      'Number of moles  n = m / M',
      'M(H₂O) = 2(1) + 16 = 18 g mol⁻¹',
      '36 g of H₂O = 36 / 18 = 2 mol',
      'Ideal gas at 0 °C, 1 atm:  1 mol ≈ 22.4 L',
    ],
    homework: 'HW: Moles in 88 g of CO₂',
    say: [
      'A mole is just a counting unit, like a dozen. A dozen is twelve. A mole is six point zero two two into ten to the power twenty three.',
      'Number of moles is the given mass divided by the molar mass.',
      'Water: two hydrogens of mass one each, plus oxygen sixteen. Eighteen grams per mole.',
      'So thirty six grams of water is exactly two moles.',
      'One mole of an ideal gas at zero degrees Celsius and one atmosphere takes about twenty two point four litres.',
    ],
  },
  {
    id: 'biology', subject: 'Biology', teacher: 'maam', lang: 'en-IN',
    title: 'BIOLOGY — Photosynthesis',
    lines: [
      '6CO₂ + 6H₂O  →  C₆H₁₂O₆ + 6O₂',
      '(sunlight, chlorophyll)',
      'Site: chloroplast',
      'Light reaction: thylakoids (grana)',
      'Dark reaction (Calvin cycle): stroma',
    ],
    homework: 'HW: Label a chloroplast diagram',
    diagram: 'leaf',
    say: [
      'Plants make their own food. Carbon dioxide and water, in sunlight, become glucose and oxygen.',
      'The green pigment that traps the light is chlorophyll.',
      'All of this happens inside the chloroplast.',
      'The light reaction happens in the thylakoids, stacked into grana.',
      'The dark reaction, the Calvin cycle, happens in the stroma. And the oxygen that is released comes from water.',
    ],
  },
  {
    id: 'geography', subject: 'Geography', teacher: 'maam', lang: 'en-IN',
    title: 'GEOGRAPHY — The Indian Monsoon',
    lines: [
      'South-west monsoon: June – September',
      'Onset over Kerala: around 1 June',
      'Two branches: Arabian Sea and Bay of Bengal',
      'Mawsynram, Meghalaya: one of the wettest places on Earth',
      'Retreating monsoon (Oct – Nov): rain on the Tamil Nadu coast',
    ],
    homework: 'HW: Mark both branches on the map',
    say: [
      'The south-west monsoon usually reaches Kerala around the first of June.',
      'It splits into two branches: the Arabian Sea branch and the Bay of Bengal branch.',
      'Mawsynram in Meghalaya gets some of the highest rainfall in the world.',
      'In October and November the monsoon retreats, and the Tamil Nadu coast gets much of its rain in that season.',
    ],
  },
  {
    id: 'english', subject: 'English', teacher: 'maam', lang: 'en-IN',
    title: 'ENGLISH — Active and Passive Voice',
    lines: [
      'Active:   Ravi writes a letter.',
      'Passive:  A letter is written by Ravi.',
      'Object → subject;   verb → be + past participle',
      'Active:   The teacher punished the boys.',
      'Passive:  The boys were punished by the teacher.',
    ],
    homework: 'HW: Change 10 sentences to passive',
    say: [
      'In the active voice, the subject does the action. Ravi writes a letter.',
      'In the passive voice, the object becomes the subject. A letter is written by Ravi.',
      'Use the right form of be, plus the past participle of the verb.',
      'Active: the teacher punished the boys. Passive: the boys were punished by the teacher. Last bench, please take note.',
    ],
  },
  {
    id: 'hindi', subject: 'Hindi', teacher: 'maam', lang: 'hi-IN',
    title: 'हिंदी — संज्ञा',
    lines: [
      'संज्ञा: किसी व्यक्ति, वस्तु, स्थान या भाव का नाम',
      'व्यक्तिवाचक: राम, दिल्ली, गंगा',
      'जातिवाचक: लड़का, शहर, नदी',
      'भाववाचक: मिठास, बचपन, ईमानदारी',
    ],
    homework: 'गृहकार्य: दस संज्ञा शब्द लिखो',
    say: [
      'संज्ञा किसी व्यक्ति, वस्तु, स्थान या भाव के नाम को कहते हैं।',
      'राम, दिल्ली, गंगा। ये व्यक्तिवाचक संज्ञा हैं।',
      'लड़का, शहर, नदी। ये जातिवाचक संज्ञा हैं।',
      'मिठास, बचपन, ईमानदारी। ये भाववाचक संज्ञा हैं।',
    ],
  },
];

// What the teacher says when the last bench gets noisy, the bell rings, and so on.
export const LINES = {
  'en-IN': {
    scold: [
      'Last bench! What is going on there?',
      'You two at the back. Eyes on the board.',
      'Is that a pen fight? In my class?',
      'One more sound from the last bench and that pen goes to the principal.',
      'I can see you, last bench. Do you want to come and teach?',
    ],
    chalk: [
      'This chalk was meant for the board. Next time it will not miss.',
      'Last bench! Catch!',
    ],
    bell: [
      'That is the bell. Write the homework in your notebooks.',
      'Bell has rung. Nobody leaves before copying the homework.',
    ],
    start: (subject) => `Good morning, class. Open your ${subject} notebooks.`,
    gasp: ['What was that noise?', 'Who dropped something?'],
  },
  'hi-IN': {
    scold: [
      'पीछे वाले बच्चे! क्या चल रहा है वहाँ?',
      'ध्यान बोर्ड पर रखो।',
      'क्लास में पेन की लड़ाई? बंद करो!',
    ],
    chalk: ['अगली बार चॉक निशाने पर लगेगी।'],
    bell: ['घंटी बज गई। गृहकार्य कॉपी में लिख लेना।'],
    start: () => 'सुप्रभात, बच्चो। अपनी कॉपी खोलो।',
    gasp: ['यह क्या आवाज़ थी?'],
  },
};
