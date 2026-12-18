import type { SamplePreset, SensoryPresetId, SensorySettings } from '../types/lexilens';

export const SENSORY_PRESET_CONFIGS: Record<
  SensoryPresetId,
  {
    id: SensoryPresetId;
    label: string;
    shortDesc: string;
    defaults: Partial<SensorySettings>;
  }
> = {
  'default-calm': {
    id: 'default-calm',
    label: 'Default Calm',
    shortDesc: 'Warm paper surface with balanced spacing',
    defaults: {
      fontFamily: 'sans',
      fontSizePx: 18,
      lineHeight: 1.75,
      letterSpacingEm: 0.02,
      wordSpacingEm: 0.05,
      bionicReading: false,
      readingRuler: false,
      focusPacingMode: false,
      showLiteralSubtext: false,
    },
  },
  'dyslexia-relief': {
    id: 'dyslexia-relief',
    label: 'Dyslexia Relief',
    shortDesc: 'Cream tint, wider spacing & Bionic anchors',
    defaults: {
      fontFamily: 'hyperlegible',
      fontSizePx: 19,
      lineHeight: 1.9,
      letterSpacingEm: 0.06,
      wordSpacingEm: 0.16,
      bionicReading: true,
      readingRuler: false,
      focusPacingMode: false,
      showLiteralSubtext: false,
    },
  },
  'adhd-focus': {
    id: 'adhd-focus',
    label: 'ADHD Focus',
    shortDesc: 'Sage surface, Focus Ruler & 1-Card Deck',
    defaults: {
      fontFamily: 'hyperlegible',
      fontSizePx: 18,
      lineHeight: 1.8,
      letterSpacingEm: 0.03,
      wordSpacingEm: 0.08,
      bionicReading: false,
      readingRuler: true,
      focusPacingMode: true,
      showLiteralSubtext: false,
    },
  },
  'autism-literal': {
    id: 'autism-literal',
    label: 'Autism Literal',
    shortDesc: 'Cool slate with explicit literal translations',
    defaults: {
      fontFamily: 'sans',
      fontSizePx: 18,
      lineHeight: 1.75,
      letterSpacingEm: 0.02,
      wordSpacingEm: 0.05,
      bionicReading: false,
      readingRuler: false,
      focusPacingMode: false,
      showLiteralSubtext: true,
    },
  },
  'low-stim-dark': {
    id: 'low-stim-dark',
    label: 'Low-Stim Dark',
    shortDesc: 'Low-glare charcoal surface for light sensitivity',
    defaults: {
      fontFamily: 'hyperlegible',
      fontSizePx: 18,
      lineHeight: 1.8,
      letterSpacingEm: 0.03,
      wordSpacingEm: 0.08,
      bionicReading: false,
      readingRuler: false,
      focusPacingMode: false,
      showLiteralSubtext: false,
    },
  },
};

export const SAMPLE_PRESETS: SamplePreset[] = [
  {
    id: 'lecture',
    badge: 'Academic',
    title: 'Dense University Lecture Note',
    recommendedProfile: 'dyslexia-relief',
    rawText:
      'Long-term potentiation (LTP) in the hippocampal CA1 region relies on coincident presynaptic glutamate release and postsynaptic depolarization to expel the voltage-dependent Mg2+ block from NMDA receptors, thereby permitting calcium influx that triggers CaMKII-mediated AMPA receptor trafficking. However, when students attempt to assimilate multi-clause explanations of this cascade without scaffolding, working memory—which is notoriously constrained to roughly four novel chunks—becomes saturated, precipitating cognitive overload and rapid decay of conceptual retention prior to consolidation.',
    fallbackAdapted: {
      id: 'demo-lecture',
      title: 'How Synaptic Memory & Working Memory Overload Work',
      sourcePreview:
        'Long-term potentiation (LTP) in the hippocampal CA1 region relies on coincident presynaptic glutamate release...',
      tldrBullets: [
        'Memory strengthens when two brain signals happen together and open a calcium gate inside a neuron.',
        'Working memory can only hold about four new ideas at one time.',
        'Reading long, multi-part sentences without breaks fills up working memory before facts can stick.',
      ],
      toneAnalysis: {
        tone: 'Academic & Informational',
        urgency: 'No deadline — study material',
        actionItems: [
          'Review the 4 sequential steps of LTP in order.',
          'Check the key terms (LTP, NMDA receptor, Working memory) before moving on.',
        ],
      },
      microChunks: [
        {
          id: 1,
          heading: '1. Two signals must arrive together',
          plainText:
            'Long-term memory starts when a sending neuron releases glutamate at the exact moment the receiving neuron is active. Both signals must happen together for the connection to grow stronger.',
          literalMeaning:
            'No metaphor here: two nerve cells must fire at the same time so the brain marks that connection as important.',
          keyTerm: {
            term: 'Long-term potentiation (LTP)',
            definition:
              'A lasting increase in signal strength between two neurons after they fire together repeatedly.',
          },
        },
        {
          id: 2,
          heading: '2. Clearing the calcium gate',
          plainText:
            'When both neurons are active, a magnesium plug pops out of the NMDA receptor channel. Calcium then flows into the cell.',
          literalMeaning:
            'Think of the magnesium ion as a physical doorstop. Electrical activity pushes the doorstop out so calcium can enter.',
          keyTerm: {
            term: 'NMDA receptor',
            definition:
              'A molecular gate on a neuron that only opens when it receives a chemical signal and an electrical charge at the same time.',
          },
        },
        {
          id: 3,
          heading: '3. Adding more receivers',
          plainText:
            'The incoming calcium activates an enzyme called CaMKII. That enzyme places extra AMPA receptors on the cell surface so future signals are easier to hear.',
          literalMeaning:
            'After calcium enters, the cell builds more signal-catching antennas on its outer wall so the next message feels louder.',
        },
        {
          id: 4,
          heading: '4. Why dense text causes overload',
          plainText:
            'Working memory can only juggle about four new pieces of information at once. Packing every step into one long sentence overwhelms that limit before the brain can store the lesson.',
          literalMeaning:
            'If a paragraph gives you too many new words without pauses, your brain drops the information instead of saving it.',
          keyTerm: {
            term: 'Working memory',
            definition:
              'The brain’s short-term mental workspace that holds a few pieces of information while you read or solve a problem.',
          },
        },
      ],
      comprehensionCheck: [
        {
          question: 'Why must the sending and receiving neurons be active at the same time?',
          hint: 'Look at Chunk 2 about the magnesium plug.',
          answer:
            'Both chemical glutamate and electrical activity are needed to push out the magnesium block and let calcium enter.',
        },
        {
          question: 'About how many new chunks can working memory hold at once?',
          hint: 'Check Chunk 4.',
          answer: 'Roughly four new pieces of information at one time.',
        },
      ],
      createdAt: '2026-12-14T00:00:00.000Z',
      isOfflineDemo: true,
    },
  },
  {
    id: 'workplace',
    badge: 'Workplace',
    title: 'Ambiguous Workplace Email',
    recommendedProfile: 'autism-literal',
    rawText:
      'Hey! Thanks for putting the Q3 deck together—definitely some good bones here, though I think we need to sharpen the story before leadership lays eyes on it. Let’s circle back on the metrics slide so it really moves the needle. No rush at all, just whenever you have bandwidth—ideally EOD so I can socialize it ahead of tomorrow’s standup. Appreciate you!',
    fallbackAdapted: {
      id: 'demo-workplace',
      title: 'Manager Feedback on Q3 Presentation Deck',
      sourcePreview:
        'Hey! Thanks for putting the Q3 deck together—definitely some good bones here, though I think we need...',
      tldrBullets: [
        'Your manager likes the basic structure of your Q3 slide deck, but wants the main message revised.',
        'You need to update the metrics slide so the business impact is clearer for senior leaders.',
        'Despite saying "no rush," your manager actually needs the updated slide by the end of today (EOD).',
      ],
      toneAnalysis: {
        tone: 'Friendly on the surface, but direct work request',
        urgency: 'High — Needed by End of Today (EOD) before tomorrow’s standup',
        actionItems: [
          'Rewrite the main story of the Q3 deck so the takeaway is clear.',
          'Update the metrics slide to highlight measurable results.',
          'Send the revised deck back to your manager before 5:00 PM today.',
        ],
      },
      microChunks: [
        {
          id: 1,
          heading: '1. The structure is good, but edits are required',
          plainText:
            'Your manager thinks the Q3 slide deck has a solid starting structure. However, they want you to make the main point clearer before senior leaders review it.',
          literalMeaning:
            '"Good bones" means the outline is fine. "Sharpen the story" means rewrite the slides so the main conclusion is obvious right away.',
        },
        {
          id: 2,
          heading: '2. Revise the metrics slide',
          plainText:
            'Your manager wants to discuss and improve the metrics slide with you. They want the numbers to clearly show meaningful results.',
          literalMeaning:
            '"Circle back" means follow up or meet again to revise it. "Moves the needle" means show data that proves measurable progress or impact.',
          keyTerm: {
            term: 'Move the needle',
            definition:
              'A business idiom meaning to create a noticeable, measurable improvement in results.',
          },
        },
        {
          id: 3,
          heading: '3. Hidden deadline: End of today',
          plainText:
            'Your manager needs the updated version before tomorrow morning’s meeting. Please send the revision before the end of today.',
          literalMeaning:
            '"No rush, whenever you have bandwidth—ideally EOD" is polite phrasing for a real deadline. They want it by the end of today (usually 5:00 PM) so they can share it before tomorrow’s standup.',
          keyTerm: {
            term: 'Socialize it (EOD)',
            definition:
              'Share the document early with teammates or leaders by End of Day (EOD) to gather feedback before a meeting.',
          },
        },
      ],
      comprehensionCheck: [
        {
          question: 'Is "no rush at all" actually optional here?',
          hint: 'Look at the rest of that same sentence in Chunk 3.',
          answer:
            'No. It is polite softening language—the manager explicitly asks for the file by EOD today so they can share it before tomorrow’s standup.',
        },
        {
          question: 'Which specific slide needs the most attention?',
          hint: 'Check Chunk 2.',
          answer: 'The metrics slide, to make the measurable impact clearer for leadership.',
        },
      ],
      createdAt: '2026-12-14T00:00:00.000Z',
      isOfflineDemo: true,
    },
  },
  {
    id: 'policy',
    badge: 'Policy / Legal',
    title: 'Confusing University / Legal Policy',
    recommendedProfile: 'adhd-focus',
    rawText:
      'Students requesting academic accommodations pursuant to Section 504 must submit formal documentation from a licensed clinician to the Accessibility Resource Office no fewer than ten (10) business days prior to any scheduled examination; failure to furnish timely notice may preclude the provisioning of extended-time seating, notwithstanding prior informal arrangements with course instructors, unless extraordinary extenuating circumstances are substantiated in writing.',
    fallbackAdapted: {
      id: 'demo-policy',
      title: 'Exam Accommodation Request Rules & Deadlines',
      sourcePreview:
        'Students requesting academic accommodations pursuant to Section 504 must submit formal documentation...',
      tldrBullets: [
        'Submit official clinician paperwork to the Accessibility Resource Office at least 10 business days before an exam.',
        'Informal agreements with your professor do not guarantee extended time on their own.',
        'If an emergency makes you miss the deadline, you must explain the situation in writing.',
      ],
      toneAnalysis: {
        tone: 'Formal & Strictly Procedural',
        urgency: 'Hard Deadline — 10 business days prior to any exam',
        actionItems: [
          'Obtain signed documentation from a licensed clinician.',
          'Submit forms directly to the Accessibility Resource Office (not just your professor).',
          'If an emergency causes a delay, send a written explanation immediately.',
        ],
      },
      microChunks: [
        {
          id: 1,
          heading: '1. Who receives your paperwork',
          plainText:
            'To get exam accommodations, you must send official documentation from a licensed doctor or clinician to the Accessibility Resource Office.',
          literalMeaning:
            'Talking only to your professor is not enough. The Accessibility Resource Office must receive your official medical or clinical letter.',
          keyTerm: {
            term: 'Section 504',
            definition:
              'A U.S. civil rights law that requires schools to provide equal access and reasonable accommodations for students with disabilities.',
          },
        },
        {
          id: 2,
          heading: '2. The 10-business-day deadline',
          plainText:
            'You must turn in your paperwork at least 10 business days before your exam date. Weekends and holidays do not count toward those 10 days.',
          literalMeaning:
            'Count backward two full Monday-to-Friday workweeks from your exam day. Submit your forms before that date.',
        },
        {
          id: 3,
          heading: '3. Why informal agreements can fail',
          plainText:
            'If you miss the 10-day deadline, the school may not be able to give you extended time or a quiet room. Even if your professor previously agreed informally, the official office deadline still applies.',
          literalMeaning:
            '"Preclude the provisioning" means they can say no to your accommodation for that exam if forms are late, even if your teacher said yes in conversation.',
        },
        {
          id: 4,
          heading: '4. What to do in an emergency',
          plainText:
            'There is an exception for sudden, serious emergencies. If something unexpected prevented you from applying on time, submit a written explanation to the office.',
          literalMeaning:
            '"Extraordinary extenuating circumstances" means a major unexpected event (like a hospitalization or family crisis) that you explain in an email or letter.',
        },
      ],
      comprehensionCheck: [
        {
          question: 'How early must you submit documentation before an exam?',
          hint: 'Count business days in Chunk 2.',
          answer: 'At least 10 business days (two Monday–Friday workweeks) before the exam.',
        },
        {
          question: 'If your professor verbally agreed to extra time, do you still need to file with the office?',
          hint: 'Check Chunk 3.',
          answer:
            'Yes. Informal agreements with instructors do not replace formal submission to the Accessibility Resource Office.',
        },
      ],
      createdAt: '2026-12-14T00:00:00.000Z',
      isOfflineDemo: true,
    },
  },
];
