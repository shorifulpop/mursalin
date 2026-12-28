/* ============================================================================
   SLIDES DATA & GROUP CONFIGURATION (SIMPLE, CLEAR, EASY-TO-EXPLAIN EDITION)
   Edit GROUP_CONFIG below to set your Institute Name, Member Names & Rolls.
   ============================================================================ */

window.DECK_APP = window.DECK_APP || {};

window.DECK_APP.GROUP_CONFIG = {
  instituteName: '[ENTER POLYTECHNIC INSTITUTE NAME]',
  logoPath: 'assets/logo.png',
  department: 'Department of Electrical Technology',
  programTitle: 'Electrical & Industrial Automation',
  programSubtitle: '3-Month Industrial Attachment Group Presentation',
  sessionBadge: '3-Month Attachment',
  members: [
    {
      id: 1,
      code: 'M1',
      name: '[Member 1 Name]',
      roll: '[Roll 1]',
      photo: 'assets/m1.jpg',
      chapterId: 'ch-1',
      chapterShort: '01 Wiring',
      topic: 'Domestic House Wiring & Electrical Safety',
      hardwarePhoto: 'assets/topic-1.jpg',
      hardwareCaption: 'Domestic Distribution Board — MCB, 30mA RCCB & Color-Coded Wiring',
      hardwareTag: '230V AC · 50Hz',
      hardwareWhat:
        'A domestic distribution board (DB) splits 230V power safely into lights, fans, and sockets using MCBs, an RCCB shock protector, and earthing.',
      hardwareSteps: [
        '230V Phase and Neutral enter through the main breaker and 30mA RCCB.',
        'Power splits to separate room MCBs (10A lights, 16A sockets, 25A AC).',
        'Green-Yellow earth wire safely drains any leakage current to the ground.'
      ],
      hardwareIndustry: 'Homes, Offices, Hospitals & Electrical Labs',
      hardwareBadges: ['230V AC', 'MCB + RCCB', 'Earthing']
    },
    {
      id: 2,
      code: 'M2',
      name: '[Member 2 Name]',
      roll: '[Roll 2]',
      photo: 'assets/m2.jpg',
      chapterId: 'ch-2',
      chapterShort: '02 Motors',
      topic: '3-Phase Industrial Motor Controlling',
      hardwarePhoto: 'assets/topic-2.jpg',
      hardwareCaption: '3-Phase Induction Motor with Magnetic Contactors & Overload Relay (OLR)',
      hardwareTag: '400V 3-Phase',
      hardwareWhat:
        'Three-phase induction motors run factory machines. Starter panels use magnetic contactors and overload relays to start, reverse, and protect them safely.',
      hardwareSteps: [
        'Pressing a low-power Start button energizes the magnetic contactor coil.',
        'The contactor pulls heavy 3-phase contacts shut to run the 400V motor.',
        'If the motor draws excess current, the OLR trips and saves the winding.'
      ],
      hardwareIndustry: 'Garment Factories, Water Pumps, Lifts & Mills',
      hardwareBadges: ['400V 3Φ', 'Contactor', 'OLR Safety']
    },
    {
      id: 3,
      code: 'M3',
      name: '[Member 3 Name]',
      roll: '[Roll 3]',
      photo: 'assets/m3.jpg',
      chapterId: 'ch-3',
      chapterShort: '03 Relays',
      topic: 'Relay Logic, Interlocking & ATS Control',
      hardwarePhoto: 'assets/topic-3.jpg',
      hardwareCaption: 'DIN-Rail Control Relays & Automatic Transfer Switch (ATS) Panel',
      hardwareTag: 'Control Logic',
      hardwareWhat:
        'Control relays act as automatic electric switches. Using interlocking, they safely run backup power systems like ATS (Grid to Generator changeover).',
      hardwareSteps: [
        'A small coil magnet flips the relay contact from NC to NO.',
        'Self-holding wiring keeps a circuit ON after releasing the button.',
        'NC interlocking blocks Grid and Generator from ever turning ON together.'
      ],
      hardwareIndustry: 'Hospitals, Telecom Towers, Factories & Substations',
      hardwareBadges: ['Relay Latch', 'Interlock', 'Auto ATS']
    },
    {
      id: 4,
      code: 'M4',
      name: '[Member 4 Name]',
      roll: '[Roll 4]',
      photo: 'assets/m4.jpg',
      chapterId: 'ch-4',
      chapterShort: '04 Timer/VFD',
      topic: 'Timers, Digital Counters & VFD Speed Drives',
      hardwarePhoto: 'assets/topic-4.jpg',
      hardwareCaption: 'Variable Frequency Drive (VFD), H3Y-4 Timer, Counter & Proximity Sensor',
      hardwareTag: '0–50Hz · PWM',
      hardwareWhat:
        'Timers control time delays, digital counters count factory products with sensors, and VFDs change AC frequency to smoothly control motor speed and save energy.',
      hardwareSteps: [
        'H3Y-4 timers switch loads automatically after a preset countdown.',
        'NPN proximity sensors send pulses to the digital counter for batch totals.',
        'VFDs vary output frequency (0–50Hz) for soft starting and 30–50% power savings.'
      ],
      hardwareIndustry: 'Conveyors, Bottling Plants, HVAC Fans & Textile Mills',
      hardwareBadges: ['H3Y-4 Timer', 'NPN Counter', 'VFD Drive']
    },
    {
      id: 5,
      code: 'M5',
      name: '[Member 5 Name]',
      roll: '[Roll 5]',
      photo: 'assets/m5.jpg',
      chapterId: 'ch-5',
      chapterShort: '05 PLC/HMI',
      topic: 'Siemens S7-1200 PLC & Industrial HMI',
      hardwarePhoto: 'assets/topic-5.jpg',
      hardwareCaption: 'Siemens S7-1200 Compact PLC Connected via PROFINET to Touch HMI',
      hardwareTag: 'TIA Portal',
      hardwareWhat:
        'A PLC is an industrial mini-computer that replaces complex relay wiring with Ladder Logic software, while a Touch HMI lets operators monitor and control everything on one screen.',
      hardwareSteps: [
        'Buttons and sensors send 24V signals into PLC inputs (%I).',
        'The CPU runs Ladder Logic every few milliseconds to make decisions.',
        'PLC outputs (%Q) run motors while PROFINET shows live status on the HMI.'
      ],
      hardwareIndustry: 'Smart Factories, Packaging Lines, Pharma & Water Plants',
      hardwareBadges: ['S7-1200 PLC', 'Ladder Logic', 'Touch HMI']
    }
  ]
};

window.DECK_APP.CHAPTERS = [
  { id: 'cover', num: '', label: 'Cover' },
  { id: 'ch-1', num: '01', label: 'Wiring' },
  { id: 'ch-2', num: '02', label: 'Motors' },
  { id: 'ch-3', num: '03', label: 'Relays' },
  { id: 'ch-4', num: '04', label: 'Timer/VFD' },
  { id: 'ch-5', num: '05', label: 'PLC/HMI' },
  { id: 'ch-6', num: '06', label: 'Project' }
];

/* ============================================================================
   20 EASY-TO-EXPLAIN TECHNICAL SLIDES (3 Short Bullets + Animated SVG + Example)
   ============================================================================ */
window.DECK_APP.TECHNICAL_SLIDES = [
  /* ---------------------- TOPIC 1: MEMBER 1 ---------------------- */
  {
    techNum: 1,
    memberId: 1,
    chapterId: 'ch-1',
    title: 'Workshop Safety & LOTO Protocol',
    subtitle: 'Three golden safety steps before touching any electrical panel.',
    cardTitle: '3 Mandatory Safety Rules',
    points: [
      '<strong>Lockout / Tagout (LOTO):</strong> Turn OFF the main breaker and lock it with a danger tag so nobody turns power back on.',
      '<strong>0V Multimeter Check:</strong> Always test L–N and L–E to confirm <code>0.0 V</code> before touching any wire.',
      '<strong>Proper PPE & Tools:</strong> Wear dry rubber shoes, insulated gloves, and use 1000V insulated screwdrivers.'
    ],
    specs: [
      { k: 'Lethal Shock', v: '> 30 mA', tone: 'copper' },
      { k: 'Verify First', v: '0.0 V Test', tone: 'teal' },
      { k: 'Tools', v: '1000V VDE', tone: 'teal' }
    ],
    diagramId: 'safety-loto',
    diagramTitle: 'SAFE ISOLATION · LOTO → 0V TEST → PPE',
    diagramBadge: 'AUTO-LOOP',
    example:
      'Just like locking a railway gate before fixing the track, LOTO + 0V testing guarantees power can never surprise you.'
  },
  {
    techNum: 2,
    memberId: 1,
    chapterId: 'ch-1',
    title: 'Single-Phase 230V Wiring & Color Codes',
    subtitle: 'Standard wire colors, parallel loads, and safe copper cable sizing.',
    cardTitle: 'Key House Wiring Rules',
    points: [
      '<strong>Wire Color Code:</strong> Phase = <strong>Brown/Red</strong> (230V), Neutral = <strong>Blue/Black</strong>, Earth = <strong>Green-Yellow</strong>.',
      '<strong>Parallel Wiring:</strong> All lights and sockets wire in parallel so every device gets full <code>230V</code> independently.',
      '<strong>Cable & Breaker Match:</strong> Use <code>1.5 mm²</code> (10A lights), <code>2.5 mm²</code> (16A sockets), and <code>4.0 mm²</code> (25A AC). Always switch the Live wire.'
    ],
    specs: [
      { k: 'Supply', v: '230V · 50Hz', tone: 'copper' },
      { k: 'Lights / Plugs', v: '1.5 / 2.5 mm²', tone: 'teal' },
      { k: 'AC Line', v: '4.0 mm² / 25A', tone: 'copper' }
    ],
    diagramId: 'single-phase',
    diagramTitle: '230V PARALLEL DISTRIBUTION & COLORS',
    diagramBadge: 'LIVE FLOW',
    example:
      'Parallel wiring works like water taps in a house: closing the kitchen tap never stops water in the bathroom.'
  },
  {
    techNum: 3,
    memberId: 1,
    chapterId: 'ch-1',
    title: 'MCB vs 30mA RCCB & Earthing',
    subtitle: 'MCB protects cables from fire; RCCB protects human life from shock.',
    cardTitle: 'Why Both Breakers Are Needed',
    points: [
      '<strong>MCB (Equipment Guard):</strong> Automatically trips on <strong>overload</strong> or <strong>short circuit</strong> to prevent wire fires.',
      '<strong>30mA RCCB (Life Saver):</strong> Compares Live and Neutral current; if <code>30 mA</code> leaks through a person, it cuts power in <code>&lt; 30 ms</code>.',
      '<strong>Proper Earthing:</strong> Connects metal bodies to the ground (<code>&lt; 2 Ω</code>) so fault current escapes safely.'
    ],
    specs: [
      { k: 'MCB Protects', v: 'Cables & Fire', tone: 'copper' },
      { k: 'RCCB Trips', v: '30mA / <30ms', tone: 'teal' },
      { k: 'Earth Pit', v: '< 2 Ohm', tone: 'teal' }
    ],
    diagramId: 'mcb-rccb',
    diagramTitle: 'MCB OVERLOAD VS RCCB 30mA BALANCE',
    diagramBadge: 'NORMAL → FAULT',
    example:
      'MCB is like a helmet saving your bike frame in a crash, while RCCB cuts electricity the split-second someone gets a shock.'
  },
  {
    techNum: 4,
    memberId: 1,
    chapterId: 'ch-1',
    title: 'Two-Way Staircase Switching (SPDT)',
    subtitle: 'Controlling one light from two floors using two 3-pin SPDT switches.',
    cardTitle: 'How Two-Way Control Works',
    points: [
      '<strong>Two SPDT Switches:</strong> Each switch has 1 Common (<code>COM</code>) and 2 Traveler pins (<code>L1</code> &amp; <code>L2</code>).',
      '<strong>Simple Wiring:</strong> Phase goes to <code>S1-COM</code>, two traveler wires connect <code>L1–L1</code> and <code>L2–L2</code>, and <code>S2-COM</code> feeds the Lamp.',
      '<strong>ON / OFF Logic:</strong> Same position (Both UP or Both DOWN) turns the lamp <strong>ON</strong>; opposite positions turn it <strong>OFF</strong>.'
    ],
    specs: [
      { k: 'Switches', v: '2 × SPDT', tone: 'copper' },
      { k: 'Lamp ON', v: 'UP-UP / DN-DN', tone: 'teal' },
      { k: 'Lamp OFF', v: 'Opposite', tone: 'copper' }
    ],
    diagramId: 'staircase',
    diagramTitle: 'TWO-WAY STAIRCASE SPDT WIRING',
    diagramBadge: '4-STATE LOOP',
    example:
      'Switch ON the staircase light downstairs before walking up, then switch the exact same light OFF from upstairs.'
  },

  /* ---------------------- TOPIC 2: MEMBER 2 ---------------------- */
  {
    techNum: 5,
    memberId: 2,
    chapterId: 'ch-2',
    title: '3-Phase Motor Terminals, Contactor & OLR',
    subtitle: 'Inside the 6-terminal motor box (Star vs Delta) and starter hardware.',
    cardTitle: 'Core Motor Control Components',
    points: [
      '<strong>6-Terminal Box (U1–W2):</strong> Horizontal bar across <code>W2–U2–V2</code> makes <strong>Star (Y)</strong>; three vertical bars make <strong>Delta (Δ)</strong>.',
      '<strong>Magnetic Contactor (KM):</strong> Coil <code>A1–A2</code> magnetically closes 3 main power poles plus holding contact <code>13–14 (NO)</code>.',
      '<strong>Overload Relay (OLR):</strong> Senses overheating and opens NC contact <code>95–96</code> to stop the motor before it burns.'
    ],
    specs: [
      { k: 'Star Coil V', v: '230V (Low I)', tone: 'teal' },
      { k: 'Delta Coil V', v: '400V (Full)', tone: 'copper' },
      { k: 'OLR Trip', v: 'NC 95–96', tone: 'teal' }
    ],
    diagramId: 'motor-terminals',
    diagramTitle: '6-TERMINAL MOTOR BOX · STAR (Y) ↔ DELTA (Δ)',
    diagramBadge: 'Y ↔ Δ LOOP',
    example:
      'The 6-terminal links act like gears on a truck: Star is first gear for smooth starting, and Delta is top gear for full power.'
  },
  {
    techNum: 6,
    memberId: 2,
    chapterId: 'ch-2',
    title: 'Direct-On-Line (DOL) Motor Starter',
    subtitle: 'Simple full-voltage starter with self-holding latch for small motors (≤ 5 kW).',
    cardTitle: 'Power & Self-Holding Control',
    points: [
      '<strong>Power Line:</strong> 400V 3-phase power goes via <code>MCB → KM1 Contactor → OLR → Motor</code>.',
      '<strong>Holding Latch:</strong> Pressing <code>START</code> powers coil <code>KM1</code>; its parallel contact <code>KM1 (13–14)</code> keeps it ON after releasing Start.',
      '<strong>No-Volt Safety:</strong> If electricity goes out, <code>KM1</code> opens so the machine never restarts unexpectedly on its own.'
    ],
    specs: [
      { k: 'Motor Size', v: 'Up to 5 kW', tone: 'teal' },
      { k: 'Hold Pin', v: 'KM1 13–14', tone: 'teal' },
      { k: 'Safety', v: 'No-Volt Drop', tone: 'copper' }
    ],
    diagramId: 'dol-starter',
    diagramTitle: 'DOL STARTER · POWER & CONTROL LADDER',
    diagramBadge: 'START → LATCH',
    example:
      'A workshop drill uses a DOL starter: press Green once to latch it ON, and after a power cut it stays safely OFF until pressed again.'
  },
  {
    techNum: 7,
    memberId: 2,
    chapterId: 'ch-2',
    title: 'Forward / Reverse Starter & Interlocking',
    subtitle: 'Swapping two phases (L1 ↔ L3) reverses direction; NC interlocking stops short circuits.',
    cardTitle: 'Safe Bi-Directional Control',
    points: [
      '<strong>How Direction Reverses:</strong> Contactor <code>KM1</code> sends <code>L1-L2-L3</code> (Forward CW); <code>KM2</code> swaps <code>L1 ↔ L3</code> (Reverse CCW).',
      '<strong>Short-Circuit Danger:</strong> If <code>KM1</code> and <code>KM2</code> ever close together, <code>L1</code> directly shorts to <code>L3</code>!',
      '<strong>Cross-Wired NC Interlock:</strong> Put <code>KM2-NC</code> in KM1’s line and <code>KM1-NC</code> in KM2’s line so only one can run at a time.'
    ],
    specs: [
      { k: 'Forward', v: 'L1-L2-L3 (CW)', tone: 'teal' },
      { k: 'Reverse', v: 'L3-L2-L1 (CCW)', tone: 'copper' },
      { k: 'Guard', v: 'NC Interlock', tone: 'teal' }
    ],
    diagramId: 'fwd-rev',
    diagramTitle: 'FORWARD / REVERSE · PHASE SWAP & INTERLOCK',
    diagramBadge: 'CW ↔ CCW LOOP',
    example:
      'A factory sliding gate or lift uses interlocking so pressing "Close" while it is opening can never short-circuit the motor.'
  },
  {
    techNum: 8,
    memberId: 2,
    chapterId: 'ch-2',
    title: 'Automatic Star-Delta (Y-Δ) Starter',
    subtitle: 'Starts heavy motors (> 5 kW) at 33% current in Star, then auto-switches to Delta.',
    cardTitle: 'Two-Step Smooth Starting',
    points: [
      '<strong>Step 1 — STAR Start:</strong> Main <code>KM1</code> + Star <code>KM2</code> + Timer <code>T1</code> turn ON together, cutting inrush current to just <strong>33%</strong>.',
      '<strong>Step 2 — DELTA Run:</strong> After a few seconds (at ~80% speed), Timer <code>T1</code> drops <code>KM2</code> and turns ON Delta <code>KM3</code> for <strong>100% power</strong>.',
      '<strong>Safety Interlock:</strong> Cross-wired NC contacts ensure Star and Delta contactors never turn ON at the same moment.'
    ],
    specs: [
      { k: 'Star Start', v: 'KM1 + KM2 (33% I)', tone: 'teal' },
      { k: 'Switch', v: 'Auto Timer T1', tone: 'copper' },
      { k: 'Delta Run', v: 'KM1 + KM3 (100%)', tone: 'copper' }
    ],
    diagramId: 'star-delta',
    diagramTitle: 'AUTOMATIC STAR-DELTA · KM1 / KM2 / KM3 + T1',
    diagramBadge: 'STAR → DELTA',
    example:
      'Like starting a bicycle in an easy low gear (Star) so your legs don’t strain, then shifting into high gear (Delta) once moving.'
  },

  /* ---------------------- TOPIC 3: MEMBER 3 ---------------------- */
  {
    techNum: 9,
    memberId: 3,
    chapterId: 'ch-3',
    title: 'Electromagnetic Relay & Self-Holding Circuit',
    subtitle: 'How a small electromagnet switches separate circuits and remembers ON state.',
    cardTitle: 'Relay Basics & Latching',
    points: [
      '<strong>3 Contact Pins:</strong> Every relay has Common (<code>COM</code>), Normally Closed (<code>NC</code>), and Normally Open (<code>NO</code>).',
      '<strong>Magnetic Switching:</strong> Powering the coil pulls the armature, switching <code>COM</code> from <code>NC</code> over to <code>NO</code>.',
      '<strong>Self-Holding (Latch):</strong> Placing <code>R1-NO</code> in parallel with <code>START PB</code> keeps the relay ON until <code>STOP PB</code> breaks the loop.'
    ],
    specs: [
      { k: 'Rest State', v: 'COM → NC', tone: 'copper' },
      { k: 'Active State', v: 'COM → NO', tone: 'teal' },
      { k: 'Benefit', v: 'Safe Isolation', tone: 'teal' }
    ],
    diagramId: 'relay-hold',
    diagramTitle: 'RELAY ARMATURE & SELF-HOLDING LADDER',
    diagramBadge: 'REST → LATCHED',
    example:
      'A relay is a switch pushed by a magnet—letting a safe 24V button control a heavy 230V machine from a distance.'
  },
  {
    techNum: 10,
    memberId: 3,
    chapterId: 'ch-3',
    title: 'Multi-Relay Priority Self-Interlocking',
    subtitle: 'Giving one Priority Relay (R3) automatic power to cut off R1 and R2.',
    cardTitle: 'Priority Override Logic',
    points: [
      '<strong>Normal Mode (PB1):</strong> Pressing <code>PB1</code> latches Relays <code>R1</code> and <code>R2</code> ON together while R3 is off.',
      '<strong>Priority Override (PB3):</strong> Pressing <code>PB3</code> latches Priority Relay <code>R3</code> ON immediately.',
      '<strong>Automatic Cut-Out:</strong> Contact <code>R3-NC</code> sits before R1 &amp; R2—so when R3 turns ON, it instantly opens and turns <code>R1 + R2</code> OFF.'
    ],
    specs: [
      { k: 'Normal', v: 'PB1 → R1 + R2', tone: 'teal' },
      { k: 'Priority', v: 'PB3 → R3 Only', tone: 'copper' },
      { k: 'Cutoff', v: 'R3-NC Gate', tone: 'copper' }
    ],
    diagramId: 'priority-relay',
    diagramTitle: 'PRIORITY INTERLOCK (R1+R2 VS R3)',
    diagramBadge: 'MODE A → MODE B',
    example:
      'In a fire alarm, turning ON the emergency smoke fan (R3) automatically cuts off regular workshop fans (R1 & R2).'
  },
  {
    techNum: 11,
    memberId: 3,
    chapterId: 'ch-3',
    title: 'ATS — Automatic Transfer Switch',
    subtitle: 'Automatic changeover between Utility Grid and Standby Generator.',
    cardTitle: '3-Step Automatic Changeover',
    points: [
      '<strong>Normal Grid Mode:</strong> Utility contactor <code>KM_G</code> supplies power while Generator contactor <code>KM_DG</code> stays locked OFF.',
      '<strong>Outage &amp; Warm-Up:</strong> On grid failure, <code>KM_G</code> opens, generator starts, and Timer <code>T_W</code> waits <strong>10–15s</strong> for steady voltage.',
      '<strong>Safe Generator Transfer:</strong> <code>KM_DG</code> closes via NC interlock so Grid and Generator can never collide.'
    ],
    specs: [
      { k: 'Primary', v: 'Utility KM_G', tone: 'teal' },
      { k: 'Warm-Up', v: '10–15 sec', tone: 'copper' },
      { k: 'Backup', v: 'Generator KM_DG', tone: 'copper' }
    ],
    diagramId: 'ats-system',
    diagramTitle: 'ATS · UTILITY GRID ↔ STANDBY GENERATOR',
    diagramBadge: 'GRID → OUTAGE → GEN',
    example:
      'In a hospital, when city power fails, the ATS starts the generator, waits a few seconds, and restores power automatically.'
  },
  {
    techNum: 12,
    memberId: 3,
    chapterId: 'ch-3',
    title: '1-PB Start/Stop Toggle & E-Stop Alarm',
    subtitle: 'Turning a load ON & OFF with one push button plus fail-safe NC Emergency Stop.',
    cardTitle: 'Toggle Latch & Safety Stop',
    points: [
      '<strong>1-PB Toggle:</strong> A 3-relay flip-flop (<code>R1, R2, R3</code>) turns the load <strong>ON</strong> on the 1st press and <strong>OFF</strong> on the 2nd press.',
      '<strong>Fail-Safe NC E-Stop:</strong> Emergency Stop buttons always use an <strong>NC</strong> contact—so even a broken wire stops the machine safely.',
      '<strong>Instant Alarm:</strong> Pressing E-Stop cuts all power coils and rings the Red Beacon &amp; Buzzer via its Aux NO contact.'
    ],
    specs: [
      { k: '1-PB Action', v: 'Press ON / OFF', tone: 'teal' },
      { k: 'E-Stop Wire', v: 'Mandatory NC', tone: 'copper' },
      { k: 'Alert', v: 'Beacon + Buzzer', tone: 'copper' }
    ],
    diagramId: 'one-pb-estop',
    diagramTitle: '1-PB TOGGLE LATCH & FAIL-SAFE E-STOP',
    diagramBadge: 'TOGGLE + E-STOP',
    example:
      'Works like a click-pen (one button toggles ON/OFF) paired with a treadmill safety clip that halts everything if pulled.'
  },

  /* ---------------------- TOPIC 4: MEMBER 4 ---------------------- */
  {
    techNum: 13,
    memberId: 4,
    chapterId: 'ch-4',
    title: '14-Pin On-Delay Timer (H3Y-4)',
    subtitle: 'Easy pinout guide for the standard H3Y-4 timer socket and delayed switching.',
    cardTitle: 'H3Y-4 Pinout Made Easy',
    points: [
      '<strong>Power Coil (Pins 13–14):</strong> Applying power starts the countdown timer immediately.',
      '<strong>Common Poles (Pins 9–12):</strong> Four moving contacts that switch from NC to NO after the set time.',
      '<strong>NC (1–4) &amp; NO (5–8):</strong> During countdown <code>1–4</code> stay closed; once time finishes, <code>5–8</code> close to start the delayed load.'
    ],
    specs: [
      { k: 'Coil', v: 'Pins 13 & 14', tone: 'copper' },
      { k: 'COM / NC', v: '9–12 / 1–4', tone: 'teal' },
      { k: 'Delayed NO', v: 'Pins 5–8', tone: 'teal' }
    ],
    diagramId: 'timer-14pin',
    diagramTitle: 'H3Y-4 14-PIN SOCKET & TIMING CHART',
    diagramBadge: 'COUNTDOWN → SWITCH',
    example:
      'An AC stabilizer waits 3 minutes after electricity returns before turning on the compressor to keep it safe.'
  },
  {
    techNum: 14,
    memberId: 4,
    chapterId: 'ch-4',
    title: 'Traffic Sequencer & 8-Pin Counter + NPN Sensor',
    subtitle: 'Chained timers for automatic traffic lights and batch counting with a proximity sensor.',
    cardTitle: 'Cyclic Lights & Sensor Counting',
    points: [
      '<strong>Traffic Light Loop:</strong> Timer <code>T1</code> runs <strong>Green</strong> → triggers <code>T2</code> <strong>Yellow</strong> → triggers <code>T3</code> <strong>Red</strong> → auto-resets back to Green.',
      '<strong>3-Wire NPN Sensor:</strong> Simple color rule — <strong>Brown</strong> = <code>+24V</code>, <strong>Blue</strong> = <code>0V</code>, <strong>Black</strong> = Signal pulse to counter.',
      '<strong>8-Pin Digital Counter:</strong> Counts every item passing the sensor; when Count reaches Preset (e.g., <code>10</code>), its relay stops the belt.'
    ],
    specs: [
      { k: 'Sequence', v: 'G → Y → R Loop', tone: 'teal' },
      { k: 'NPN Colors', v: 'BRN+ BLU− BLK', tone: 'copper' },
      { k: 'Batch Stop', v: 'Count == Preset', tone: 'teal' }
    ],
    diagramId: 'traffic-counter',
    diagramTitle: 'TRAFFIC LOOP & 8-PIN COUNTER + NPN SENSOR',
    diagramBadge: 'G → Y → R + PULSE',
    example:
      'A bottling factory counts exactly 10 bottles past a sensor, then automatically stops the belt for packing.'
  },
  {
    techNum: 15,
    memberId: 4,
    chapterId: 'ch-4',
    title: 'VFD Architecture & Constant V/f Law',
    subtitle: 'How a Variable Frequency Drive converts fixed 50Hz AC into adjustable motor speed.',
    cardTitle: '3 Simple Internal Stages of a VFD',
    points: [
      '<strong>1. Rectifier:</strong> 6 diodes convert fixed 50Hz AC supply into raw DC voltage.',
      '<strong>2. DC Bus Filter:</strong> Big capacitors smooth the DC into a steady <code>~540V DC</code> reservoir.',
      '<strong>3. IGBT Inverter:</strong> Fast switches create clean variable-frequency PWM AC while keeping <code>V / f = constant</code> for full torque.'
    ],
    specs: [
      { k: 'Stage 1', v: 'AC → DC Rectifier', tone: 'copper' },
      { k: 'Stage 2', v: '540V DC Filter', tone: 'teal' },
      { k: 'Stage 3', v: 'IGBT PWM AC', tone: 'teal' }
    ],
    diagramId: 'vfd-arch',
    diagramTitle: 'VFD 3-STAGE ARCHITECTURE & WAVEFORMS',
    diagramBadge: 'AC → DC → PWM',
    example:
      'A VFD works like an electronic gearbox for AC motors—turning fixed wall power into any speed the machine needs.'
  },
  {
    techNum: 16,
    memberId: 4,
    chapterId: 'ch-4',
    title: 'VFD Speed Formula, Soft Start & Energy Saving',
    subtitle: 'Smooth RPM control with Ns = 120f/P and 30–50% electricity bill reduction.',
    cardTitle: 'Why Factories Love VFDs',
    points: [
      '<strong>Speed Control (<code>Ns = 120f / P</code>):</strong> Changing frequency directly sets motor RPM (4-pole: <code>50Hz = 1500 RPM</code>, <code>40Hz = 1200 RPM</code>).',
      '<strong>Soft Start &amp; Stop:</strong> Ramps speed up gently so starting current stays near <code>1.2×</code> with zero belt jerk.',
      '<strong>Big Energy Savings:</strong> By the Cube Law (<code>P ∝ N³</code>), slowing a pump or fan by just <strong>20%</strong> saves nearly <strong>49% electricity</strong>!'
    ],
    specs: [
      { k: 'Formula', v: 'Ns = 120f / P', tone: 'copper' },
      { k: 'Start Surge', v: '≤ 1.2× Rated', tone: 'teal' },
      { k: 'Power Saved', v: '30% – 50%', tone: 'teal' }
    ],
    diagramId: 'vfd-energy',
    diagramTitle: 'VFD SOFT START & POWER CUBE CURVE (P ∝ f³)',
    diagramBadge: 'LIVE CURVE',
    example:
      'Slowing a water pump with a VFD instead of choking a valve is like easing off a car’s gas pedal instead of pressing the brake.'
  },

  /* ---------------------- TOPIC 5: MEMBER 5 ---------------------- */
  {
    techNum: 17,
    memberId: 5,
    chapterId: 'ch-5',
    title: 'What Is a PLC & Its 3-Step Scan Cycle',
    subtitle: 'How the Siemens S7-1200 reads inputs, solves Ladder Logic, and updates outputs in milliseconds.',
    cardTitle: 'Continuous Millisecond Scan Loop',
    points: [
      '<strong>1. Input Scan (<code>%I</code>):</strong> PLC reads all physical 24V push buttons and sensors into memory.',
      '<strong>2. Ladder Execution:</strong> CPU solves our TIA Portal Ladder program (contacts, timers, counters) top to bottom.',
      '<strong>3. Output Update (<code>%Q</code>):</strong> PLC turns physical motors and lamps ON/OFF and repeats every <strong>1–10 ms</strong>.'
    ],
    specs: [
      { k: 'Inputs', v: '%I0.0 – %I1.5', tone: 'teal' },
      { k: 'Outputs', v: '%Q0.0 – %Q1.1', tone: 'copper' },
      { k: 'Speed', v: '1 – 10 ms Loop', tone: 'teal' }
    ],
    diagramId: 'plc-scan',
    diagramTitle: 'SIEMENS S7-1200 · 3-STEP SCAN CYCLE',
    diagramBadge: '1 → 2 → 3 LOOP',
    example:
      'A PLC works like a super-fast referee: every 5 milliseconds it checks the field (Inputs), checks the rules (Logic), and blows the whistle (Outputs).'
  },
  {
    techNum: 18,
    memberId: 5,
    chapterId: 'ch-5',
    title: 'S7-1200 Conveyor Box Counter (CTU %DB1)',
    subtitle: '4-Network TIA Portal Ladder project that counts 10 boxes and blinks a 1Hz batch-full lamp.',
    cardTitle: 'How the Ladder Project Runs',
    points: [
      '<strong>NW 1 — Belt Run:</strong> Start button (<code>%I0.0</code>) latches Conveyor Motor (<code>%Q0.0</code>) until Stop or Batch Full.',
      '<strong>NW 2 — Counter (<code>CTU %DB1</code>):</strong> Optical sensor (<code>%I0.2</code>) counts up to <code>PV = 10</code>, then sets <code>Batch_Full (%M0.1)</code> to stop the belt.',
      '<strong>NW 3 — 1Hz Flash Lamp:</strong> System clock bit (<code>%M0.5</code>) blinks the Batch-Full Lamp (<code>%Q0.1</code>) until operator presses Reset.'
    ],
    specs: [
      { k: 'Counter', v: 'CTU %DB1 (PV=10)', tone: 'teal' },
      { k: 'Sensor', v: '%I0.2 Optical', tone: 'copper' },
      { k: 'Alert', v: '1Hz Lamp %Q0.1', tone: 'copper' }
    ],
    diagramId: 'plc-conveyor',
    diagramTitle: 'CONVEYOR BOX COUNTER & S7-1200 LADDER',
    diagramBadge: 'LIVE BOXES + 1Hz',
    example:
      'In a biscuit factory, the PLC counts 10 cartons past a sensor, pauses the conveyor, and flashes a lamp for the worker.'
  },
  {
    techNum: 19,
    memberId: 5,
    chapterId: 'ch-5',
    title: 'PLC Traffic Light & Water Tank Control (20% → 85%)',
    subtitle: 'Smart tank hysteresis that protects water pumps plus timer-based traffic signals.',
    cardTitle: 'Hysteresis Pump Band & PLC Timers',
    points: [
      '<strong>Why Hysteresis:</strong> One single water switch causes rapid ON/OFF "chattering" from ripples, burning out the motor.',
      '<strong>20% Start → 85% Stop:</strong> Pump (<code>%Q0.2</code>) turns ON only when water drops to <strong>20%</strong> and fills smoothly up to <strong>85%</strong>.',
      '<strong>PLC Traffic Control:</strong> Three chained software <code>TON</code> timers cycle Green → Yellow → Red cleanly with zero physical wear.'
    ],
    specs: [
      { k: 'Pump ON', v: 'Low ≤ 20%', tone: 'copper' },
      { k: 'Pump OFF', v: 'High ≥ 85%', tone: 'teal' },
      { k: 'Traffic', v: '3 × IEC TON', tone: 'teal' }
    ],
    diagramId: 'plc-tank',
    diagramTitle: 'WATER TANK HYSTERESIS (20% ↔ 85%) & TON',
    diagramBadge: 'FILL ↔ DRAIN',
    example:
      'A rooftop tank waits until almost empty (20%) to start the pump, then fills to 85% so the pump rests smoothly.'
  },
  {
    techNum: 20,
    memberId: 5,
    chapterId: 'ch-5',
    title: 'HMI SCADA Integration & Key Takeaways',
    subtitle: 'Connecting PLC, VFD, and Touch HMI via PROFINET—plus what our team mastered.',
    cardTitle: 'Unified Control & Attachment Outcome',
    points: [
      '<strong>One PROFINET Cable:</strong> Links S7-1200 PLC, Touch HMI, and VFD together for live tanks, speed sliders, and alarm logs.',
      '<strong>Hands-On Skills Gained:</strong> Wired real 230V panels, DOL/Star-Delta/ATS circuits, VFD tuning, and live TIA Portal Ladder logic.',
      '<strong>Industry Ready:</strong> Confident reading IEC schematics, testing with multimeters, and troubleshooting factory panels.'
    ],
    specs: [
      { k: 'Network', v: 'PROFINET IO', tone: 'teal' },
      { k: 'Interface', v: 'Touch HMI', tone: 'copper' },
      { k: 'Training', v: '3 Months Lab', tone: 'teal' }
    ],
    diagramId: 'hmi-scada',
    diagramTitle: 'PROFINET SYSTEM · HMI ↔ PLC ↔ VFD',
    diagramBadge: 'LIVE TELEMETRY',
    example:
      'An HMI is like a car dashboard—letting the operator see and control the whole factory from one clean touch screen.'
  }
];

/* ============================================================================
   FINAL 2 SLIDES — FUTURE UNIQUE PROJECT (SLIDES 27 & 28)
   ============================================================================ */
window.DECK_APP.PROJECT_SLIDES = {
  slide21: {
    chapterId: 'ch-6',
    title: 'Future Project: Smart Solar-Grid Hybrid ATS + PLC & VFD',
    subtitle: 'Combining all 5 attachment modules into one automatic energy-saving system.',
    conceptPoints: [
      '<strong>3-Source Smart ATS:</strong> Uses free <strong>Solar PV</strong> first, shifts to <strong>Grid</strong> at night, and starts the <strong>Generator</strong> automatically on blackout.',
      '<strong>PLC + VFD Fuel Saver:</strong> During generator backup, the S7-1200 slows pump/fan VFDs to cut diesel fuel burn by <strong>42%</strong>.',
      '<strong>Touch HMI &amp; Mobile View:</strong> Shows live power source, kWh saved, and fault alerts on screen and phone.'
    ],
    bom: [
      { item: 'Siemens S7-1200 PLC + Touch HMI', spec: 'Master Brain & Display' },
      { item: '3-Source Interlocked ATS Contactors', spec: 'Solar / Grid / Gen' },
      { item: '3-Phase Industrial VFD Drive', spec: 'Smart Speed Saving' },
      { item: 'MCB / 30mA RCCB + IoT Wi-Fi Module', spec: 'Safety & Phone Alerts' }
    ],
    diagramId: 'project-arch',
    diagramTitle: 'HYBRID ATS + PLC + VFD ARCHITECTURE',
    diagramBadge: 'SYSTEM FLOW',
    example:
      'Like a smart home inverter upgraded for factories—using free sunlight first and protecting heavy motors automatically.'
  },
  slide22: {
    chapterId: 'ch-6',
    title: 'Live Automated Process & Expected Impact',
    subtitle: 'Automatic Solar → Grid → Generator failover with real energy and fuel savings.',
    diagramId: 'project-process',
    diagramTitle: 'AUTO PROCESS · SOLAR → GRID → GENERATOR',
    diagramBadge: '3 POWER MODES',
    kpis: [
      { label: 'Motor Electricity Saved (VFD)', value: '38%', pct: 76, tone: 'teal' },
      { label: 'Generator Diesel Fuel Saved', value: '42%', pct: 84, tone: 'copper' },
      { label: 'Power Changeover Downtime Cut', value: '95%', pct: 95, tone: 'teal' },
      { label: 'Estimated Payback Time', value: '14 Mo', pct: 68, tone: 'copper' }
    ],
    thankYouTitle: 'Thank You for Your Attention!',
    thankYouSub: 'We are happy to answer any questions from our respected teachers & audience.',
    qaBadge: 'OPEN FOR Q&A · THANK YOU'
  }
};
