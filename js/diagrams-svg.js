/* ============================================================================
   AUTO-ANIMATED IEC POWER, LADDER LOGIC & PLC SVG BLUEPRINT ENGINE
   - Zero manual click buttons required: calm, smooth, readable visual loops
   - Dedicated Deep Graphite Blueprint palette (#12161F) with Copper (#F97316),
     Precision Teal (#2DD4BF), Amber (#FBBF24), and Crisp Slate Labels
   - Generous rung spacing (>= 52px) & guaranteed zero overlapping text
   ============================================================================ */

window.DECK_APP = window.DECK_APP || {};

(function () {
  const C = {
    bg: '#12161F',
    panel: '#181E2B',
    border: '#2B364A',
    wireDim: '#475569',
    copper: '#F97316',
    teal: '#2DD4BF',
    amber: '#FBBF24',
    red: '#F87171',
    green: '#4ADE80',
    blue: '#60A5FA',
    text: '#F1F5F9',
    muted: '#94A3B8',
    fontMono: "'JetBrains Mono', Consolas, monospace",
    fontSans: "'Inter', 'Segoe UI', sans-serif"
  };

  function svgWrap(inner, w = 640, h = 420) {
    return `
      <svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" preserveAspectRatio="xMidYMid meet">
        <defs>
          <marker id="arrTeal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,1 L9,5 L0,9 z" fill="${C.teal}" />
          </marker>
          <marker id="arrCopper" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,1 L9,5 L0,9 z" fill="${C.copper}" />
          </marker>
          <marker id="arrAmber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,1 L9,5 L0,9 z" fill="${C.amber}" />
          </marker>
          <marker id="arrDim" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,1 L9,5 L0,9 z" fill="${C.wireDim}" />
          </marker>
        </defs>
        ${inner}
      </svg>
    `;
  }

  function statusFooter(badges) {
    // badges: array of { cls, color, text }
    const pills = badges
      .map(
        (b) => `
        <g class="${b.cls}">
          <rect x="20" y="378" width="600" height="30" rx="8" fill="${C.panel}" stroke="${b.color}" stroke-width="1.4" />
          <circle cx="38" cy="393" r="5" fill="${b.color}" />
          <text x="54" y="397" fill="${C.text}" font-family="${C.fontMono}" font-size="12" font-weight="700">${b.text}</text>
        </g>`
      )
      .join('');
    return pills;
  }

  /* ==========================================================================
     1. SAFETY & LOTO 3-STAGE SEQUENCE (Slide 1)
     ========================================================================== */
  function diagramSafetyLoto() {
    return svgWrap(`
      <text x="24" y="28" fill="${C.muted}" font-family="${C.fontMono}" font-size="11" font-weight="600">IEC SAFE ISOLATION WORKFLOW · ZERO-ACCIDENT PROCEDURE</text>

      <!-- Connecting Bus Line -->
      <line x1="120" y1="158" x2="520" y2="158" stroke="${C.border}" stroke-width="3" />
      <line x1="120" y1="158" x2="520" y2="158" stroke="${C.teal}" stroke-width="2.5" class="svg-wire-flow" />

      <!-- STEP 1: LOTO -->
      <g class="loop-3a">
        <rect x="26" y="54" width="176" height="218" rx="14" fill="${C.panel}" stroke="${C.copper}" stroke-width="2" />
        <text x="114" y="80" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="12" font-weight="700">STEP 01 · LOTO</text>
        <!-- Breaker OFF & Padlock -->
        <rect x="78" y="100" width="72" height="58" rx="8" fill="#0E121A" stroke="${C.border}" stroke-width="1.5" />
        <rect x="96" y="128" width="36" height="16" rx="4" fill="${C.red}" />
        <text x="114" y="118" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10">MCB OFF</text>
        <!-- Padlock -->
        <path d="M102,188 v-10 a12,12 0 0 1 24,0 v10" fill="none" stroke="${C.amber}" stroke-width="3" />
        <rect x="94" y="188" width="40" height="32" rx="6" fill="${C.copper}" />
        <circle cx="114" cy="202" r="4" fill="#12161F" />
        <text x="114" y="242" text-anchor="middle" fill="${C.text}" font-family="${C.fontSans}" font-size="12" font-weight="700">Lock &amp; Danger Tag</text>
        <text x="114" y="260" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10">Isolate Main Supply</text>
      </g>

      <!-- STEP 2: 0V MULTIMETER CHECK -->
      <g class="loop-3b">
        <rect x="232" y="54" width="176" height="218" rx="14" fill="${C.panel}" stroke="${C.amber}" stroke-width="2" />
        <text x="320" y="80" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="12" font-weight="700">STEP 02 · 0V TEST</text>
        <!-- Digital Multimeter -->
        <rect x="272" y="96" width="96" height="122" rx="10" fill="#1E293B" stroke="${C.amber}" stroke-width="1.8" />
        <rect x="284" y="108" width="72" height="34" rx="5" fill="#0B131E" stroke="${C.teal}" stroke-width="1.2" />
        <text x="320" y="131" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="18" font-weight="700">0.0 V</text>
        <circle cx="320" cy="172" r="18" fill="#0F172A" stroke="${C.muted}" stroke-width="1.5" />
        <line x1="320" y1="172" x2="331" y2="160" stroke="${C.amber}" stroke-width="2.5" stroke-linecap="round" />
        <circle cx="298" cy="204" r="5" fill="${C.red}" />
        <circle cx="342" cy="204" r="5" fill="#0F172A" stroke="${C.muted}" stroke-width="1.5" />
        <text x="320" y="242" text-anchor="middle" fill="${C.text}" font-family="${C.fontSans}" font-size="12" font-weight="700">Live-Dead-Live Check</text>
        <text x="320" y="260" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10">L-N · L-E · N-E = 0V</text>
      </g>

      <!-- STEP 3: PPE & SAFE WORK -->
      <g class="loop-3c">
        <rect x="438" y="54" width="176" height="218" rx="14" fill="${C.panel}" stroke="${C.teal}" stroke-width="2" />
        <text x="526" y="80" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="12" font-weight="700">STEP 03 · PPE OK</text>
        <!-- Shield Checkmark -->
        <path d="M526,100 L568,116 V158 C568,188 548,208 526,218 C504,208 484,188 484,158 V116 Z" fill="rgba(45,212,191,0.14)" stroke="${C.teal}" stroke-width="2.2" />
        <path d="M508,158 L521,172 L548,140" fill="none" stroke="${C.teal}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
        <text x="526" y="242" text-anchor="middle" fill="${C.text}" font-family="${C.fontSans}" font-size="12" font-weight="700">1000V VDE Tools &amp; PPE</text>
        <text x="526" y="260" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10">Safe to Wire Panel</text>
      </g>

      <!-- Bottom Quick Safety Threshold Bar -->
      <rect x="26" y="294" width="588" height="68" rx="10" fill="#0F141D" stroke="${C.border}" stroke-width="1.2" />
      <text x="44" y="318" fill="${C.copper}" font-family="${C.fontMono}" font-size="11.5" font-weight="700">HUMAN BODY SHOCK THRESHOLD:</text>
      <rect x="44" y="328" width="135" height="18" rx="4" fill="rgba(45,212,191,0.22)" stroke="${C.teal}" />
      <text x="111" y="341" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="10.5" font-weight="700">1–5 mA Tingle</text>
      <rect x="190" y="328" width="170" height="18" rx="4" fill="rgba(251,191,36,0.2)" stroke="${C.amber}" />
      <text x="275" y="341" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="10.5" font-weight="700">10–20 mA Let-Go Limit</text>
      <rect x="372" y="328" width="224" height="18" rx="4" fill="rgba(248,113,113,0.22)" stroke="${C.red}" />
      <text x="484" y="341" text-anchor="middle" fill="${C.red}" font-family="${C.fontMono}" font-size="10.5" font-weight="700">&gt; 30 mA Ventricular Fibrillation</text>

      ${statusFooter([
        { cls: 'badge-3a', color: C.copper, text: 'STAGE 1/3: MAIN BREAKER ISOLATED · PERSONAL PADLOCK & TAG APPLIED' },
        { cls: 'badge-3b', color: C.amber, text: 'STAGE 2/3: MULTIMETER VERIFIES 0.0V AC ACROSS L-N, L-E & N-E' },
        { cls: 'badge-3c', color: C.teal, text: 'STAGE 3/3: INSULATED PPE & 1000V VDE TOOLS VERIFIED — SAFE TO WORK' }
      ])}
    `);
  }

  /* ==========================================================================
     2. SINGLE-PHASE 230V PARALLEL DISTRIBUTION & COLOR CODES (Slide 2)
     ========================================================================== */
  function diagramSinglePhase() {
    return svgWrap(`
      <text x="24" y="26" fill="${C.muted}" font-family="${C.fontMono}" font-size="11" font-weight="600">SINGLE-PHASE 230V AC · 50Hz PARALLEL DISTRIBUTION BOARD</text>

      <!-- Incoming Supply Box -->
      <rect x="20" y="52" width="110" height="162" rx="10" fill="${C.panel}" stroke="${C.border}" stroke-width="1.6" />
      <text x="75" y="75" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="12" font-weight="700">230V AC</text>
      <text x="75" y="92" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10">UTILITY IN</text>

      <!-- Main Isolator / RCCB Block -->
      <rect x="160" y="52" width="96" height="162" rx="10" fill="${C.panel}" stroke="${C.teal}" stroke-width="1.8" />
      <text x="208" y="78" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="11.5" font-weight="700">MAIN RCCB</text>
      <text x="208" y="96" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="11">40A / 30mA</text>
      <rect x="186" y="114" width="44" height="22" rx="4" fill="${C.teal}" />
      <text x="208" y="129" text-anchor="middle" fill="#0B131E" font-family="${C.fontMono}" font-size="11" font-weight="700">ON</text>
      <text x="208" y="160" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10">DP Isolator</text>

      <!-- Incoming L, N, PE Wires -->
      <line x1="130" y1="108" x2="160" y2="108" stroke="${C.copper}" stroke-width="3.2" class="svg-wire-flow" />
      <line x1="130" y1="146" x2="160" y2="146" stroke="${C.blue}" stroke-width="3.2" class="svg-wire-flow-rev" />
      <line x1="130" y1="186" x2="600" y2="186" stroke="${C.green}" stroke-width="2.5" stroke-dasharray="7 5" />

      <!-- Labels for Color Codes -->
      <text x="34" y="112" fill="${C.copper}" font-family="${C.fontMono}" font-size="11" font-weight="700">L (Phase)</text>
      <text x="34" y="150" fill="${C.blue}" font-family="${C.fontMono}" font-size="11" font-weight="700">N (Neutral)</text>
      <text x="34" y="190" fill="${C.green}" font-family="${C.fontMono}" font-size="11" font-weight="700">PE (Earth)</text>

      <!-- Horizontal Live & Neutral Distribution Buses -->
      <line x1="256" y1="108" x2="554" y2="108" stroke="${C.copper}" stroke-width="3.2" class="svg-wire-flow" />
      <line x1="256" y1="146" x2="554" y2="146" stroke="${C.blue}" stroke-width="3" class="svg-wire-flow-rev" />

      <!-- Branch 1: Lighting 10A / 1.5mm² -->
      <g>
        <line x1="316" y1="108" x2="316" y2="230" stroke="${C.copper}" stroke-width="2.6" class="svg-wire-flow" />
        <rect x="286" y="210" width="60" height="28" rx="6" fill="${C.panel}" stroke="${C.copper}" stroke-width="1.5" />
        <text x="316" y="228" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="10.5" font-weight="700">10A MCB</text>
        <line x1="316" y1="238" x2="316" y2="274" stroke="${C.copper}" stroke-width="2.4" class="svg-wire-flow" />
        <rect x="274" y="274" width="84" height="62" rx="10" fill="${C.panel}" stroke="${C.amber}" stroke-width="1.6" />
        <text x="316" y="296" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="11" font-weight="700">LIGHTING</text>
        <text x="316" y="314" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="11">1.5 mm²</text>
        <text x="316" y="329" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="9.5">230V · SW on L</text>
        <path d="M342,274 V146" fill="none" stroke="${C.blue}" stroke-width="2" class="svg-wire-flow-rev" />
      </g>

      <!-- Branch 2: Sockets 16A / 2.5mm² -->
      <g>
        <line x1="436" y1="108" x2="436" y2="230" stroke="${C.copper}" stroke-width="2.6" class="svg-wire-flow" />
        <rect x="406" y="210" width="60" height="28" rx="6" fill="${C.panel}" stroke="${C.copper}" stroke-width="1.5" />
        <text x="436" y="228" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="10.5" font-weight="700">16A MCB</text>
        <line x1="436" y1="238" x2="436" y2="274" stroke="${C.copper}" stroke-width="2.4" class="svg-wire-flow" />
        <rect x="394" y="274" width="84" height="62" rx="10" fill="${C.panel}" stroke="${C.teal}" stroke-width="1.6" />
        <text x="436" y="296" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="11" font-weight="700">SOCKETS</text>
        <text x="436" y="314" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="11">2.5 mm²</text>
        <text x="436" y="329" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="9.5">230V + Earth</text>
        <path d="M462,274 V146" fill="none" stroke="${C.blue}" stroke-width="2" class="svg-wire-flow-rev" />
        <path d="M402,274 V186" fill="none" stroke="${C.green}" stroke-width="1.8" stroke-dasharray="4 4" />
      </g>

      <!-- Branch 3: Heavy AC 25A / 4.0mm² -->
      <g>
        <line x1="554" y1="108" x2="554" y2="230" stroke="${C.copper}" stroke-width="2.8" class="svg-wire-flow" />
        <rect x="524" y="210" width="60" height="28" rx="6" fill="${C.panel}" stroke="${C.copper}" stroke-width="1.5" />
        <text x="554" y="228" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="10.5" font-weight="700">25A MCB</text>
        <line x1="554" y1="238" x2="554" y2="274" stroke="${C.copper}" stroke-width="2.8" class="svg-wire-flow" />
        <rect x="512" y="274" width="88" height="62" rx="10" fill="${C.panel}" stroke="${C.copper}" stroke-width="1.6" />
        <text x="556" y="296" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="11" font-weight="700">AC / HEAVY</text>
        <text x="556" y="314" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="11">4.0 mm²</text>
        <text x="556" y="329" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="9.5">Dedicated Line</text>
        <path d="M582,274 V146" fill="none" stroke="${C.blue}" stroke-width="2" class="svg-wire-flow-rev" />
        <path d="M520,274 V186" fill="none" stroke="${C.green}" stroke-width="1.8" stroke-dasharray="4 4" />
      </g>

      <!-- Color Legend -->
      <g>
        <rect x="20" y="246" width="234" height="90" rx="10" fill="#0F141D" stroke="${C.border}" />
        <text x="34" y="268" fill="${C.text}" font-family="${C.fontMono}" font-size="11" font-weight="700">IEC WIRE COLOR CODE</text>
        <rect x="34" y="279" width="18" height="8" rx="2" fill="${C.copper}" />
        <text x="60" y="287" fill="${C.muted}" font-family="${C.fontMono}" font-size="10.5">Live (Phase): Brown / Red</text>
        <rect x="34" y="298" width="18" height="8" rx="2" fill="${C.blue}" />
        <text x="60" y="306" fill="${C.muted}" font-family="${C.fontMono}" font-size="10.5">Neutral Return: Blue / Black</text>
        <rect x="34" y="317" width="18" height="8" rx="2" fill="${C.green}" />
        <text x="60" y="325" fill="${C.muted}" font-family="${C.fontMono}" font-size="10.5">Earth (PE): Green-Yellow</text>
      </g>

      <rect x="20" y="376" width="600" height="30" rx="8" fill="${C.panel}" stroke="${C.teal}" stroke-width="1.4" />
      <circle cx="38" cy="391" r="5" fill="${C.teal}" />
      <text x="54" y="395" fill="${C.text}" font-family="${C.fontMono}" font-size="11.5" font-weight="700">PARALLEL BUS: EVERY LOAD RECEIVES FULL 230V INDEPENDENTLY</text>
    `);
  }

  /* ==========================================================================
     3. MCB VS 30mA RCCB TOROID BALANCE & FAULT TRIP (Slide 3)
     ========================================================================== */
  function diagramMcbRccb() {
    return svgWrap(`
      <text x="24" y="26" fill="${C.muted}" font-family="${C.fontMono}" font-size="11" font-weight="600">RCCB 30mA DIFFERENTIAL TOROID SENSOR &amp; MCB SERIES PROTECTION</text>

      <!-- Left: MCB Box -->
      <rect x="24" y="64" width="136" height="196" rx="12" fill="${C.panel}" stroke="${C.copper}" stroke-width="1.6" />
      <text x="92" y="88" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="12" font-weight="700">MCB (16A)</text>
      <text x="92" y="106" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10">CABLE GUARD</text>
      <rect x="44" y="122" width="96" height="44" rx="7" fill="#0F141D" stroke="${C.border}" />
      <text x="92" y="140" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="10.5" font-weight="700">Bimetallic</text>
      <text x="92" y="156" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="9.5">Overload Trip</text>
      <rect x="44" y="178" width="96" height="44" rx="7" fill="#0F141D" stroke="${C.border}" />
      <text x="92" y="196" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="10.5" font-weight="700">Magnetic Coil</text>
      <text x="92" y="212" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="9.5">Short-Ckt Trip</text>
      <text x="92" y="246" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="10">Series Upstream</text>

      <!-- Center: RCCB Toroid Core -->
      <rect x="190" y="64" width="246" height="270" rx="14" fill="${C.panel}" stroke="${C.teal}" stroke-width="1.8" />
      <text x="313" y="88" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="12" font-weight="700">30mA RCCB TOROID CORE</text>

      <!-- Iron Toroid Ring -->
      <ellipse cx="313" cy="182" rx="64" ry="56" fill="none" stroke="#64748B" stroke-width="14" />
      <ellipse cx="313" cy="182" rx="64" ry="56" fill="none" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="4 4" />

      <!-- Live wire through top of toroid -->
      <line x1="160" y1="130" x2="466" y2="130" stroke="${C.copper}" stroke-width="3.2" class="svg-wire-flow" />
      <text x="210" y="118" fill="${C.copper}" font-family="${C.fontMono}" font-size="11" font-weight="700">I_L (Live →)</text>

      <!-- Neutral wire returning through bottom of toroid -->
      <line x1="160" y1="234" x2="466" y2="234" stroke="${C.blue}" stroke-width="3.2" class="svg-wire-flow-rev" />
      <text x="210" y="254" fill="${C.blue}" font-family="${C.fontMono}" font-size="11" font-weight="700">← I_N (Neutral)</text>

      <!-- Sensing Coil & Trip Solenoid -->
      <rect x="262" y="274" width="102" height="44" rx="8" fill="#0F141D" stroke="${C.border}" stroke-width="1.5" />
      <text x="313" y="293" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="10.5" font-weight="700">TRIP COIL</text>

      <!-- STAGE 1: NORMAL BALANCED -->
      <g class="badge-2a">
        <text x="313" y="178" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="13" font-weight="700">I_L = 10.0A</text>
        <text x="313" y="196" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="13" font-weight="700">I_N = 10.0A</text>
        <text x="313" y="311" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="10" font-weight="700">ΔI = 0mA · OK</text>
      </g>

      <!-- STAGE 2: EARTH LEAKAGE FAULT (35mA) -->
      <g class="badge-2b">
        <text x="313" y="178" text-anchor="middle" fill="${C.red}" font-family="${C.fontMono}" font-size="12.5" font-weight="700">I_L = 10.035A</text>
        <text x="313" y="196" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="12.5" font-weight="700">I_N = 10.000A</text>
        <rect x="262" y="274" width="102" height="44" rx="8" fill="rgba(248,113,113,0.22)" stroke="${C.red}" stroke-width="2" />
        <text x="313" y="293" text-anchor="middle" fill="${C.red}" font-family="${C.fontMono}" font-size="10.5" font-weight="700">TRIP &lt;30ms!</text>
        <text x="313" y="311" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="10" font-weight="700">ΔI = 35mA</text>
        <!-- Fault Leakage Arrow to Earth -->
        <path d="M538,236 V300" fill="none" stroke="${C.red}" stroke-width="3.2" class="svg-wire-flow" marker-end="url(#arrCopper)" />
        <text x="546" y="275" fill="${C.red}" font-family="${C.fontMono}" font-size="10.5" font-weight="700">35mA</text>
        <text x="546" y="290" fill="${C.red}" font-family="${C.fontMono}" font-size="10">Leak!</text>
      </g>

      <!-- Right: Appliance Metal Body + Earth Pit -->
      <rect x="466" y="106" width="148" height="148" rx="12" fill="${C.panel}" stroke="${C.border}" stroke-width="1.8" />
      <text x="540" y="132" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="12" font-weight="700">LOAD / MOTOR</text>
      <text x="540" y="150" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10">Metal Casing</text>
      <circle cx="540" cy="192" r="24" fill="#0F141D" stroke="${C.teal}" stroke-width="2" />
      <text x="540" y="197" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="12" font-weight="700">230V</text>

      <!-- Earth Symbol Below Load -->
      <line x1="510" y1="254" x2="510" y2="314" stroke="${C.green}" stroke-width="2.5" stroke-dasharray="5 4" />
      <line x1="490" y1="314" x2="530" y2="314" stroke="${C.green}" stroke-width="3" />
      <line x1="497" y1="322" x2="523" y2="322" stroke="${C.green}" stroke-width="2.5" />
      <line x1="504" y1="330" x2="516" y2="330" stroke="${C.green}" stroke-width="2" />
      <text x="510" y="348" text-anchor="middle" fill="${C.green}" font-family="${C.fontMono}" font-size="10.5" font-weight="700">EARTH &lt; 2Ω</text>

      ${statusFooter([
        { cls: 'badge-2a', color: C.teal, text: 'NORMAL: LIVE CURRENT (10.0A) = NEUTRAL RETURN (10.0A) · TOROID BALANCED' },
        { cls: 'badge-2b', color: C.red, text: 'EARTH FAULT: 35mA LEAKS TO EARTH · RCCB TRIPS IN < 30ms SAVING LIFE!' }
      ])}
    `);
  }

  /* ==========================================================================
     4. TWO-WAY STAIRCASE SPDT TRAVELER CIRCUIT (Slide 4 — 4-Stage Loop)
     ========================================================================== */
  function diagramStaircase() {
    return svgWrap(`
      <text x="24" y="26" fill="${C.muted}" font-family="${C.fontMono}" font-size="11" font-weight="600">TWO-WAY STAIRCASE SWITCHING · PAIRED SPDT TRAVELER LOGIC</text>

      <!-- 230V Supply Left -->
      <rect x="20" y="114" width="84" height="150" rx="10" fill="${C.panel}" stroke="${C.border}" stroke-width="1.6" />
      <text x="62" y="144" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="12" font-weight="700">L 230V</text>
      <text x="62" y="242" text-anchor="middle" fill="${C.blue}" font-family="${C.fontMono}" font-size="12" font-weight="700">N (0V)</text>

      <!-- Base Inactive Wires -->
      <line x1="104" y1="140" x2="150" y2="140" stroke="${C.copper}" stroke-width="3" />
      <line x1="226" y1="106" x2="386" y2="106" stroke="${C.wireDim}" stroke-width="2.6" />
      <line x1="226" y1="176" x2="386" y2="176" stroke="${C.wireDim}" stroke-width="2.6" />
      <line x1="462" y1="140" x2="536" y2="140" stroke="${C.wireDim}" stroke-width="2.6" />
      <path d="M566,170 V238 H104" fill="none" stroke="${C.blue}" stroke-width="2.6" />

      <!-- Switch 1 Box (Ground Floor) -->
      <rect x="142" y="72" width="96" height="140" rx="12" fill="${C.panel}" stroke="${C.border}" stroke-width="1.6" />
      <text x="190" y="92" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="11" font-weight="700">S1 (DOWN)</text>
      <circle cx="156" cy="140" r="5" fill="${C.copper}" />
      <circle cx="222" cy="106" r="5" fill="${C.amber}" />
      <circle cx="222" cy="176" r="5" fill="${C.amber}" />
      <text x="156" y="160" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="9.5">COM</text>
      <text x="220" y="96" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="9.5">L1</text>
      <text x="220" y="196" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="9.5">L2</text>

      <!-- Switch 2 Box (Upstairs) -->
      <rect x="374" y="72" width="96" height="140" rx="12" fill="${C.panel}" stroke="${C.border}" stroke-width="1.6" />
      <text x="422" y="92" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="11" font-weight="700">S2 (UP)</text>
      <circle cx="390" cy="106" r="5" fill="${C.amber}" />
      <circle cx="390" cy="176" r="5" fill="${C.amber}" />
      <circle cx="456" cy="140" r="5" fill="${C.copper}" />
      <text x="392" y="96" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="9.5">L1</text>
      <text x="392" y="196" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="9.5">L2</text>
      <text x="456" y="160" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="9.5">COM</text>

      <!-- Traveler Labels -->
      <text x="306" y="96" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10.5">TRAVELER L1 (UPPER)</text>
      <text x="306" y="196" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10.5">TRAVELER L2 (LOWER)</text>

      <!-- Lamp Base -->
      <circle cx="566" cy="140" r="30" fill="${C.panel}" stroke="${C.border}" stroke-width="2" />
      <line x1="548" y1="122" x2="584" y2="158" stroke="#2B364A" stroke-width="1.8" />
      <line x1="584" y1="122" x2="548" y2="158" stroke="#2B364A" stroke-width="1.8" />
      <text x="566" y="96" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="11" font-weight="700">STAIR LAMP</text>

      <!-- STATE 1: S1 UP + S2 UP => LAMP ON via L1 -->
      <g class="badge-4a">
        <line x1="104" y1="140" x2="156" y2="140" stroke="${C.copper}" stroke-width="3.6" class="svg-wire-flow" />
        <line x1="156" y1="140" x2="222" y2="106" stroke="${C.teal}" stroke-width="3.8" stroke-linecap="round" />
        <line x1="222" y1="106" x2="390" y2="106" stroke="${C.copper}" stroke-width="3.8" class="svg-wire-flow" />
        <line x1="390" y1="106" x2="456" y2="140" stroke="${C.teal}" stroke-width="3.8" stroke-linecap="round" />
        <line x1="456" y1="140" x2="536" y2="140" stroke="${C.copper}" stroke-width="3.8" class="svg-wire-flow" />
        <path d="M566,170 V238 H104" fill="none" stroke="${C.blue}" stroke-width="3.4" class="svg-wire-flow" />
        <circle cx="566" cy="140" r="30" fill="rgba(251,191,36,0.42)" stroke="${C.amber}" stroke-width="3" class="svg-copper-glow" />
        <text x="566" y="145" text-anchor="middle" fill="#FFFBEB" font-family="${C.fontMono}" font-size="13" font-weight="700">ON</text>
      </g>

      <!-- STATE 2: S1 UP + S2 DOWN => LAMP OFF -->
      <g class="badge-4b">
        <line x1="156" y1="140" x2="222" y2="106" stroke="${C.amber}" stroke-width="3.5" stroke-linecap="round" />
        <line x1="222" y1="106" x2="390" y2="106" stroke="${C.copper}" stroke-width="2.6" stroke-dasharray="4 4" />
        <line x1="390" y1="176" x2="456" y2="140" stroke="${C.muted}" stroke-width="3.5" stroke-linecap="round" />
        <text x="566" y="145" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="12" font-weight="700">OFF</text>
      </g>

      <!-- STATE 3: S1 DOWN + S2 DOWN => LAMP ON via L2 -->
      <g class="badge-4c">
        <line x1="104" y1="140" x2="156" y2="140" stroke="${C.copper}" stroke-width="3.6" class="svg-wire-flow" />
        <line x1="156" y1="140" x2="222" y2="176" stroke="${C.teal}" stroke-width="3.8" stroke-linecap="round" />
        <line x1="222" y1="176" x2="390" y2="176" stroke="${C.copper}" stroke-width="3.8" class="svg-wire-flow" />
        <line x1="390" y1="176" x2="456" y2="140" stroke="${C.teal}" stroke-width="3.8" stroke-linecap="round" />
        <line x1="456" y1="140" x2="536" y2="140" stroke="${C.copper}" stroke-width="3.8" class="svg-wire-flow" />
        <path d="M566,170 V238 H104" fill="none" stroke="${C.blue}" stroke-width="3.4" class="svg-wire-flow" />
        <circle cx="566" cy="140" r="30" fill="rgba(251,191,36,0.42)" stroke="${C.amber}" stroke-width="3" class="svg-copper-glow" />
        <text x="566" y="145" text-anchor="middle" fill="#FFFBEB" font-family="${C.fontMono}" font-size="13" font-weight="700">ON</text>
      </g>

      <!-- STATE 4: S1 DOWN + S2 UP => LAMP OFF -->
      <g class="badge-4d">
        <line x1="156" y1="140" x2="222" y2="176" stroke="${C.amber}" stroke-width="3.5" stroke-linecap="round" />
        <line x1="222" y1="176" x2="390" y2="176" stroke="${C.copper}" stroke-width="2.6" stroke-dasharray="4 4" />
        <line x1="390" y1="106" x2="456" y2="140" stroke="${C.muted}" stroke-width="3.5" stroke-linecap="round" />
        <text x="566" y="145" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="12" font-weight="700">OFF</text>
      </g>

      <!-- Truth Table Mini Strip -->
      <rect x="20" y="274" width="600" height="84" rx="10" fill="#0F141D" stroke="${C.border}" />
      <text x="42" y="298" fill="${C.muted}" font-family="${C.fontMono}" font-size="11" font-weight="700">TRUTH TABLE (XNOR):</text>
      <text x="42" y="322" fill="${C.teal}" font-family="${C.fontMono}" font-size="11.5" font-weight="700">1) S1=UP, S2=UP → ON (L1)</text>
      <text x="330" y="322" fill="${C.muted}" font-family="${C.fontMono}" font-size="11.5">2) S1=UP, S2=DOWN → OFF (OPEN)</text>
      <text x="42" y="344" fill="${C.teal}" font-family="${C.fontMono}" font-size="11.5" font-weight="700">3) S1=DN, S2=DN → ON (L2)</text>
      <text x="330" y="344" fill="${C.muted}" font-family="${C.fontMono}" font-size="11.5">4) S1=DN, S2=UP → OFF (OPEN)</text>

      ${statusFooter([
        { cls: 'badge-4a', color: C.teal, text: 'STATE 1/4: S1 UP + S2 UP → UPPER TRAVELER L1 CLOSED → LAMP ON' },
        { cls: 'badge-4b', color: C.muted, text: 'STATE 2/4: S2 FLIPPED DOWN → CIRCUIT BROKEN → LAMP OFF' },
        { cls: 'badge-4c', color: C.teal, text: 'STATE 3/4: S1 FLIPPED DOWN → LOWER TRAVELER L2 CLOSED → LAMP ON' },
        { cls: 'badge-4d', color: C.muted, text: 'STATE 4/4: S2 FLIPPED UP → CIRCUIT BROKEN → LAMP OFF' }
      ])}
    `);
  }

  /* ==========================================================================
     5. 6-TERMINAL MOTOR JUNCTION BOX: STAR (Y) VS DELTA (Δ) (Slide 5)
     ========================================================================== */
  function diagramMotorTerminals() {
    return svgWrap(`
      <text x="24" y="26" fill="${C.muted}" font-family="${C.fontMono}" font-size="11" font-weight="600">3-PHASE MOTOR 6-TERMINAL BOX (U1–W2) &amp; STAR / DELTA LINKS</text>

      <!-- Left Panel: Physical 6-Terminal Junction Box -->
      <rect x="24" y="54" width="320" height="300" rx="14" fill="${C.panel}" stroke="${C.border}" stroke-width="1.8" />
      <text x="184" y="80" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="12" font-weight="700">STATOR TERMINAL BLOCK</text>

      <!-- Incoming 3-Phase Feeders from Bottom -->
      <line x1="94" y1="330" x2="94" y2="250" stroke="${C.copper}" stroke-width="3.2" class="svg-wire-flow" />
      <line x1="184" y1="330" x2="184" y2="250" stroke="${C.amber}" stroke-width="3.2" class="svg-wire-flow" />
      <line x1="274" y1="330" x2="274" y2="250" stroke="${C.blue}" stroke-width="3.2" class="svg-wire-flow" />
      <text x="94" y="346" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="12" font-weight="700">L1</text>
      <text x="184" y="346" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="12" font-weight="700">L2</text>
      <text x="274" y="346" text-anchor="middle" fill="${C.blue}" font-family="${C.fontMono}" font-size="12" font-weight="700">L3</text>

      <!-- Internal Stator Windings (Diagonal Dashed) -->
      <line x1="94" y1="242" x2="184" y2="136" stroke="${C.border}" stroke-width="2" stroke-dasharray="4 4" />
      <line x1="184" y1="242" x2="274" y2="136" stroke="${C.border}" stroke-width="2" stroke-dasharray="4 4" />
      <line x1="274" y1="242" x2="94" y2="136" stroke="${C.border}" stroke-width="2" stroke-dasharray="4 4" />

      <!-- STAGE 1: STAR HORIZONTAL BRASS BAR (W2-U2-V2) -->
      <g class="badge-2a">
        <rect x="76" y="122" width="216" height="28" rx="14" fill="rgba(45,212,191,0.28)" stroke="${C.teal}" stroke-width="2.8" class="svg-coil-glow" />
        <text x="184" y="110" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="11.5" font-weight="700">STAR BRIDGE (W2—U2—V2)</text>
      </g>

      <!-- STAGE 2: DELTA 3 VERTICAL BRASS BARS -->
      <g class="badge-2b">
        <rect x="80" y="120" width="28" height="138" rx="14" fill="rgba(249,115,22,0.28)" stroke="${C.copper}" stroke-width="2.8" class="svg-copper-glow" />
        <rect x="170" y="120" width="28" height="138" rx="14" fill="rgba(249,115,22,0.28)" stroke="${C.copper}" stroke-width="2.8" class="svg-copper-glow" />
        <rect x="260" y="120" width="28" height="138" rx="14" fill="rgba(249,115,22,0.28)" stroke="${C.copper}" stroke-width="2.8" class="svg-copper-glow" />
        <text x="184" y="110" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="11.5" font-weight="700">DELTA VERTICAL LINKS (3×)</text>
      </g>

      <!-- 6 Brass Stud Terminals -->
      <circle cx="94" cy="136" r="11" fill="#0F141D" stroke="${C.amber}" stroke-width="2.5" />
      <circle cx="184" cy="136" r="11" fill="#0F141D" stroke="${C.amber}" stroke-width="2.5" />
      <circle cx="274" cy="136" r="11" fill="#0F141D" stroke="${C.amber}" stroke-width="2.5" />
      <text x="94" y="140" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="10" font-weight="700">W2</text>
      <text x="184" y="140" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="10" font-weight="700">U2</text>
      <text x="274" y="140" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="10" font-weight="700">V2</text>

      <circle cx="94" cy="242" r="11" fill="#0F141D" stroke="${C.text}" stroke-width="2.5" />
      <circle cx="184" cy="242" r="11" fill="#0F141D" stroke="${C.text}" stroke-width="2.5" />
      <circle cx="274" cy="242" r="11" fill="#0F141D" stroke="${C.text}" stroke-width="2.5" />
      <text x="94" y="246" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="10" font-weight="700">U1</text>
      <text x="184" y="246" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="10" font-weight="700">V1</text>
      <text x="274" y="246" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="10" font-weight="700">W1</text>

      <!-- Right Panel: Vector Winding Diagram (Star vs Delta) + Contactor/OLR Spec -->
      <rect x="364" y="54" width="252" height="176" rx="14" fill="${C.panel}" stroke="${C.border}" stroke-width="1.6" />

      <g class="badge-2a">
        <text x="490" y="78" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="12" font-weight="700">STAR (Y) EQUIVALENT</text>
        <line x1="490" y1="146" x2="490" y2="96" stroke="${C.teal}" stroke-width="3.2" />
        <line x1="490" y1="146" x2="442" y2="178" stroke="${C.teal}" stroke-width="3.2" />
        <line x1="490" y1="146" x2="538" y2="178" stroke="${C.teal}" stroke-width="3.2" />
        <circle cx="490" cy="146" r="5" fill="${C.amber}" />
        <text x="490" y="208" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="11.5" font-weight="700">V_phase = 400 / √3 = 230V</text>
      </g>

      <g class="badge-2b">
        <text x="490" y="78" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="12" font-weight="700">DELTA (Δ) EQUIVALENT</text>
        <polygon points="490,98 442,178 538,178" fill="none" stroke="${C.copper}" stroke-width="3.2" />
        <circle cx="490" cy="98" r="4.5" fill="${C.amber}" />
        <circle cx="442" cy="178" r="4.5" fill="${C.amber}" />
        <circle cx="538" cy="178" r="4.5" fill="${C.amber}" />
        <text x="490" y="208" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="11.5" font-weight="700">V_phase = V_line = 400V</text>
      </g>

      <!-- Bottom Right: Contactor + OLR Quick Pin Map -->
      <rect x="364" y="244" width="252" height="110" rx="12" fill="#0F141D" stroke="${C.border}" />
      <text x="380" y="268" fill="${C.amber}" font-family="${C.fontMono}" font-size="11" font-weight="700">CONTACTOR &amp; OLR CONTACTS</text>
      <text x="380" y="290" fill="${C.text}" font-family="${C.fontMono}" font-size="10.5">KM Coil: A1–A2 · Aux NO: 13–14</text>
      <text x="380" y="310" fill="${C.teal}" font-family="${C.fontMono}" font-size="10.5">OLR Trip NC: 95–96 (Cut Coil)</text>
      <text x="380" y="330" fill="${C.copper}" font-family="${C.fontMono}" font-size="10.5">OLR Alarm NO: 97–98 (Fault LED)</text>

      ${statusFooter([
        { cls: 'badge-2a', color: C.teal, text: 'STAR (Y): HORIZONTAL BAR ON W2–U2–V2 · 230V/COIL · LOW STARTING CURRENT' },
        { cls: 'badge-2b', color: C.copper, text: 'DELTA (Δ): 3 VERTICAL BARS (U1-W2, V1-U2, W1-V2) · 400V FULL TORQUE' }
      ])}
    `);
  }

  /* ==========================================================================
     6. DIRECT-ON-LINE (DOL) MOTOR STARTER (Slide 6)
     ========================================================================== */
  function diagramDolStarter() {
    return svgWrap(`
      <text x="24" y="24" fill="${C.muted}" font-family="${C.fontMono}" font-size="11" font-weight="600">IEC DOL STARTER · 3-PHASE POWER CIRCUIT (LEFT) &amp; CONTROL LADDER (RIGHT)</text>

      <!-- LEFT: 3-PHASE POWER CIRCUIT -->
      <rect x="20" y="40" width="246" height="322" rx="12" fill="${C.panel}" stroke="${C.border}" stroke-width="1.5" />
      <text x="143" y="60" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="11" font-weight="700">POWER CIRCUIT (400V 3Φ)</text>

      <!-- L1, L2, L3 Vertical Lines -->
      <text x="78" y="82" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="11" font-weight="700">L1</text>
      <text x="143" y="82" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="11" font-weight="700">L2</text>
      <text x="208" y="82" text-anchor="middle" fill="${C.blue}" font-family="${C.fontMono}" font-size="11" font-weight="700">L3</text>

      <line x1="78" y1="88" x2="78" y2="278" stroke="${C.copper}" stroke-width="2.6" class="svg-wire-flow" />
      <line x1="143" y1="88" x2="143" y2="278" stroke="${C.amber}" stroke-width="2.6" class="svg-wire-flow" />
      <line x1="208" y1="88" x2="208" y2="278" stroke="${C.blue}" stroke-width="2.6" class="svg-wire-flow" />

      <!-- 3-Pole MCB Block -->
      <rect x="52" y="102" width="182" height="34" rx="6" fill="#0F141D" stroke="${C.border}" stroke-width="1.5" />
      <text x="143" y="123" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="11" font-weight="700">QF1 · 3P MCB</text>

      <!-- KM1 Main Contactor Block -->
      <rect x="52" y="154" width="182" height="38" rx="6" fill="rgba(45,212,191,0.16)" stroke="${C.teal}" stroke-width="1.8" class="svg-coil-glow" />
      <text x="143" y="177" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="11.5" font-weight="700">KM1 MAIN (1-6)</text>

      <!-- OLR Block -->
      <rect x="52" y="210" width="182" height="36" rx="6" fill="#0F141D" stroke="${C.amber}" stroke-width="1.5" />
      <text x="143" y="232" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="11" font-weight="700">F2 · THERMAL OLR</text>

      <!-- 3-Phase Motor Circle -->
      <circle cx="143" cy="312" r="34" fill="#0F141D" stroke="${C.teal}" stroke-width="2.4" />
      <g class="svg-spin-cw">
        <circle cx="143" cy="312" r="24" fill="none" stroke="${C.teal}" stroke-width="1.6" stroke-dasharray="10 8" />
      </g>
      <text x="143" y="317" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="14" font-weight="700">M 3~</text>

      <!-- RIGHT: IEC CONTROL LADDER (230V / 24V) -->
      <rect x="282" y="40" width="338" height="322" rx="12" fill="${C.panel}" stroke="${C.border}" stroke-width="1.5" />
      <text x="451" y="60" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="11" font-weight="700">CONTROL LADDER (HOLDING LATCH)</text>

      <!-- Left Rail (L) & Right Rail (N) -->
      <line x1="310" y1="80" x2="310" y2="338" stroke="${C.copper}" stroke-width="3" />
      <line x1="592" y1="80" x2="592" y2="338" stroke="${C.blue}" stroke-width="3" />
      <text x="310" y="74" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="10.5" font-weight="700">L</text>
      <text x="592" y="74" text-anchor="middle" fill="${C.blue}" font-family="${C.fontMono}" font-size="10.5" font-weight="700">N</text>

      <!-- Main Rung 1: OLR NC -> STOP NC -> START NO -> KM1 Coil -->
      <line x1="310" y1="138" x2="592" y2="138" stroke="${C.wireDim}" stroke-width="2.2" />
      <!-- Holding Branch Rung 2 (62px spacing!) -->
      <path d="M430,138 V206 H510 V138" fill="none" stroke="${C.wireDim}" stroke-width="2.2" />

      <!-- STAGE 1: START PB PRESSED -->
      <g class="loop-2a">
        <line x1="310" y1="138" x2="592" y2="138" stroke="${C.copper}" stroke-width="3.2" class="svg-wire-flow" />
        <rect x="444" y="114" width="52" height="44" rx="6" fill="rgba(249,115,22,0.18)" stroke="${C.copper}" stroke-width="1.6" />
      </g>

      <!-- STAGE 2: START RELEASED -> HOLDING CONTACT KM1 (13-14) LATCHES -->
      <g class="loop-2b">
        <line x1="310" y1="138" x2="430" y2="138" stroke="${C.teal}" stroke-width="3.2" class="svg-wire-flow" />
        <path d="M430,138 V206 H510 V138 H592" fill="none" stroke="${C.teal}" stroke-width="3.2" class="svg-wire-flow" />
        <rect x="442" y="186" width="56" height="40" rx="6" fill="rgba(45,212,191,0.18)" stroke="${C.teal}" stroke-width="1.6" />
      </g>

      <!-- Symbols on Rung 1 -->
      <!-- OLR 95-96 NC -->
      <rect x="330" y="122" width="38" height="32" rx="4" fill="${C.bg}" stroke="${C.amber}" stroke-width="1.5" />
      <text x="349" y="142" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="11" font-weight="700">NC</text>
      <text x="349" y="114" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="9.5">OLR 95-96</text>

      <!-- STOP PB NC -->
      <rect x="382" y="122" width="38" height="32" rx="4" fill="${C.bg}" stroke="${C.red}" stroke-width="1.5" />
      <text x="401" y="142" text-anchor="middle" fill="${C.red}" font-family="${C.fontMono}" font-size="11" font-weight="700">NC</text>
      <text x="401" y="114" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="9.5">STOP</text>

      <!-- START PB NO -->
      <rect x="450" y="122" width="40" height="32" rx="4" fill="${C.bg}" stroke="${C.green}" stroke-width="1.5" />
      <text x="470" y="142" text-anchor="middle" fill="${C.green}" font-family="${C.fontMono}" font-size="11" font-weight="700">NO</text>
      <text x="470" y="110" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="9.5">START PB</text>

      <!-- Holding Contact KM1 13-14 -->
      <rect x="448" y="190" width="44" height="32" rx="4" fill="${C.bg}" stroke="${C.teal}" stroke-width="1.8" />
      <text x="470" y="210" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="11" font-weight="700">NO</text>
      <text x="470" y="238" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="10" font-weight="700">KM1 (13–14) HOLD</text>

      <!-- KM1 Coil -->
      <circle cx="552" cy="138" r="22" fill="${C.bg}" stroke="${C.teal}" stroke-width="2.4" class="svg-coil-glow" />
      <text x="552" y="142" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="11.5" font-weight="700">KM1</text>
      <text x="552" y="174" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="9.5">A1–A2</text>

      <!-- Pilot Indicator Rung 3 (y=292, spacing > 80px) -->
      <line x1="310" y1="292" x2="592" y2="292" stroke="${C.teal}" stroke-width="2.4" class="svg-wire-flow-slow" />
      <rect x="382" y="276" width="44" height="32" rx="4" fill="${C.bg}" stroke="${C.teal}" stroke-width="1.5" />
      <text x="404" y="296" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="10.5" font-weight="700">KM1</text>
      <circle cx="552" cy="292" r="18" fill="rgba(74,222,128,0.2)" stroke="${C.green}" stroke-width="2" />
      <text x="552" y="296" text-anchor="middle" fill="${C.green}" font-family="${C.fontMono}" font-size="10" font-weight="700">RUN</text>
      <text x="480" y="282" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="9.5">GREEN PILOT</text>

      ${statusFooter([
        { cls: 'badge-2a', color: C.copper, text: 'STEP 1: START PB PRESSED → COIL KM1 ENERGIZES → MOTOR STARTS' },
        { cls: 'badge-2b', color: C.teal, text: 'STEP 2: START RELEASED → KM1 (13–14) SELF-HOLDING LATCH KEEPS MOTOR RUNNING' }
      ])}
    `);
  }

  /* ==========================================================================
     7. FORWARD / REVERSE MOTOR STARTER (Slide 7)
     ========================================================================== */
  function diagramFwdRev() {
    return svgWrap(`
      <text x="24" y="24" fill="${C.muted}" font-family="${C.fontMono}" font-size="11" font-weight="600">FORWARD / REVERSE · PHASE SWAP (L1 ↔ L3) &amp; CROSS-WIRED NC INTERLOCK</text>

      <!-- LEFT: POWER PHASE SWAP -->
      <rect x="20" y="40" width="256" height="322" rx="12" fill="${C.panel}" stroke="${C.border}" stroke-width="1.5" />
      <text x="148" y="60" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="11" font-weight="700">POWER PHASE SWAP (L1 ↔ L3)</text>

      <!-- Top 3-Phase Rails -->
      <line x1="40" y1="84" x2="256" y2="84" stroke="${C.copper}" stroke-width="2.4" />
      <line x1="40" y1="98" x2="256" y2="98" stroke="${C.amber}" stroke-width="2.4" />
      <line x1="40" y1="112" x2="256" y2="112" stroke="${C.blue}" stroke-width="2.4" />
      <text x="32" y="88" fill="${C.copper}" font-family="${C.fontMono}" font-size="9.5" font-weight="700">L1</text>
      <text x="32" y="102" fill="${C.amber}" font-family="${C.fontMono}" font-size="9.5" font-weight="700">L2</text>
      <text x="32" y="116" fill="${C.blue}" font-family="${C.fontMono}" font-size="9.5" font-weight="700">L3</text>

      <!-- KM1 Forward Block (Straight L1-L2-L3) -->
      <g class="loop-2a">
        <rect x="40" y="138" width="96" height="66" rx="8" fill="rgba(45,212,191,0.18)" stroke="${C.teal}" stroke-width="2" />
        <text x="88" y="160" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="12" font-weight="700">KM1 FWD</text>
        <text x="88" y="178" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="10">L1→U1</text>
        <text x="88" y="194" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="10">L3→W1</text>
        <line x1="88" y1="204" x2="148" y2="262" stroke="${C.teal}" stroke-width="3.2" class="svg-wire-flow" />
      </g>

      <!-- KM2 Reverse Block (Swapped L3-L2-L1) -->
      <g class="loop-2b">
        <rect x="160" y="138" width="96" height="66" rx="8" fill="rgba(249,115,22,0.18)" stroke="${C.copper}" stroke-width="2" />
        <text x="208" y="160" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="12" font-weight="700">KM2 REV</text>
        <text x="208" y="178" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="10" font-weight="700">L3→U1 ⇄</text>
        <text x="208" y="194" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="10" font-weight="700">L1→W1 ⇄</text>
        <line x1="208" y1="204" x2="148" y2="262" stroke="${C.copper}" stroke-width="3.2" class="svg-wire-flow" />
      </g>

      <!-- Mechanical Interlock Symbol between KM1 & KM2 -->
      <polygon points="148,162 155,172 141,172" fill="${C.amber}" />
      <text x="148" y="220" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="9">MECH LOCK</text>

      <!-- Reversible Motor -->
      <circle cx="148" cy="304" r="38" fill="#0F141D" stroke="${C.border}" stroke-width="2.2" />
      <g class="badge-2a">
        <circle cx="148" cy="304" r="28" fill="none" stroke="${C.teal}" stroke-width="2.4" stroke-dasharray="14 8" class="svg-spin-cw" />
        <text x="148" y="309" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="12" font-weight="700">CW ↻</text>
      </g>
      <g class="badge-2b">
        <circle cx="148" cy="304" r="28" fill="none" stroke="${C.copper}" stroke-width="2.4" stroke-dasharray="14 8" class="svg-spin-ccw" />
        <text x="148" y="309" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="12" font-weight="700">CCW ↺</text>
      </g>

      <!-- RIGHT: CROSS-INTERLOCKED CONTROL LADDER -->
      <rect x="290" y="40" width="330" height="322" rx="12" fill="${C.panel}" stroke="${C.border}" stroke-width="1.5" />
      <text x="455" y="60" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="11" font-weight="700">CROSS-WIRED NC INTERLOCK LADDER</text>

      <line x1="316" y1="80" x2="316" y2="338" stroke="${C.copper}" stroke-width="3" />
      <line x1="596" y1="80" x2="596" y2="338" stroke="${C.blue}" stroke-width="3" />

      <!-- Rung 1: Forward Branch (y=130) -->
      <line x1="316" y1="130" x2="596" y2="130" stroke="${C.wireDim}" stroke-width="2.2" />
      <g class="loop-2a">
        <line x1="316" y1="130" x2="596" y2="130" stroke="${C.teal}" stroke-width="3.2" class="svg-wire-flow" />
      </g>
      <rect x="342" y="114" width="54" height="32" rx="5" fill="${C.bg}" stroke="${C.teal}" stroke-width="1.5" />
      <text x="369" y="134" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="10.5" font-weight="700">FWD PB</text>

      <!-- KM2-NC Interlock on Rung 1 -->
      <rect x="424" y="114" width="66" height="32" rx="5" fill="${C.bg}" stroke="${C.amber}" stroke-width="1.8" />
      <text x="457" y="134" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="10.5" font-weight="700">KM2-NC</text>
      <text x="457" y="106" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="9">21–22 LOCK</text>

      <circle cx="552" cy="130" r="22" fill="${C.bg}" stroke="${C.teal}" stroke-width="2.2" />
      <text x="552" y="134" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="11.5" font-weight="700">KM1</text>

      <!-- Rung 2: Reverse Branch (y=252, spacing = 122px!) -->
      <line x1="316" y1="252" x2="596" y2="252" stroke="${C.wireDim}" stroke-width="2.2" />
      <g class="loop-2b">
        <line x1="316" y1="252" x2="596" y2="252" stroke="${C.copper}" stroke-width="3.2" class="svg-wire-flow" />
      </g>
      <rect x="342" y="236" width="54" height="32" rx="5" fill="${C.bg}" stroke="${C.copper}" stroke-width="1.5" />
      <text x="369" y="256" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="10.5" font-weight="700">REV PB</text>

      <!-- KM1-NC Interlock on Rung 2 -->
      <rect x="424" y="236" width="66" height="32" rx="5" fill="${C.bg}" stroke="${C.amber}" stroke-width="1.8" />
      <text x="457" y="256" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="10.5" font-weight="700">KM1-NC</text>
      <text x="457" y="228" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="9">21–22 LOCK</text>

      <circle cx="552" cy="252" r="22" fill="${C.bg}" stroke="${C.copper}" stroke-width="2.2" />
      <text x="552" y="256" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="11.5" font-weight="700">KM2</text>

      <!-- Cross-Interlock Dashed Diagonal Link -->
      <line x1="534" y1="146" x2="474" y2="236" stroke="${C.amber}" stroke-width="1.4" stroke-dasharray="4 4" />
      <line x1="534" y1="236" x2="474" y2="146" stroke="${C.amber}" stroke-width="1.4" stroke-dasharray="4 4" />
      <text x="456" y="196" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="10" font-weight="700">MUTUAL INTERLOCK</text>

      <!-- Common Stop Note -->
      <rect x="336" y="302" width="242" height="38" rx="7" fill="#0F141D" stroke="${C.border}" />
      <text x="457" y="325" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="10.5">KM1 &amp; KM2 CAN NEVER CLOSE TOGETHER</text>

      ${statusFooter([
        { cls: 'badge-2a', color: C.teal, text: 'FORWARD MODE: KM1 ON (L1-L2-L3 CW) · KM1-NC OPENS TO LOCK OUT KM2' },
        { cls: 'badge-2b', color: C.copper, text: 'REVERSE MODE: KM2 ON (L3-L2-L1 CCW) · KM2-NC OPENS TO LOCK OUT KM1' }
      ])}
    `);
  }

  /* ==========================================================================
     8. AUTOMATIC STAR-DELTA (Y-Δ) STARTER (Slide 8 — Stage 1 STAR -> Stage 2 DELTA)
     ========================================================================== */
  function diagramStarDelta() {
    return svgWrap(`
      <text x="24" y="24" fill="${C.muted}" font-family="${C.fontMono}" font-size="11" font-weight="600">AUTOMATIC STAR-DELTA (Y → Δ) · 33% STARTING CURRENT TO 100% POWER</text>

      <!-- LEFT: 3 CONTACTOR POWER BLOCKS -->
      <rect x="20" y="40" width="268" height="322" rx="12" fill="${C.panel}" stroke="${C.border}" stroke-width="1.5" />
      <text x="154" y="60" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="11" font-weight="700">POWER CONTACTORS (KM1, KM2, KM3)</text>

      <!-- KM1 MAIN (Always ON during both stages!) -->
      <rect x="36" y="84" width="72" height="58" rx="8" fill="rgba(45,212,191,0.2)" stroke="${C.teal}" stroke-width="2" class="svg-coil-glow" />
      <text x="72" y="108" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="12" font-weight="700">KM1</text>
      <text x="72" y="126" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="9.5">MAIN</text>
      <line x1="72" y1="142" x2="72" y2="262" stroke="${C.teal}" stroke-width="3" class="svg-wire-flow" />

      <!-- KM2 STAR (Active Stage 1) -->
      <g class="loop-2a">
        <rect x="118" y="84" width="72" height="58" rx="8" fill="rgba(251,191,36,0.24)" stroke="${C.amber}" stroke-width="2.2" />
        <text x="154" y="108" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="12" font-weight="700">KM2</text>
        <text x="154" y="126" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="9.5">STAR (Y)</text>
        <line x1="154" y1="142" x2="154" y2="256" stroke="${C.amber}" stroke-width="3.2" class="svg-wire-flow" />
        <!-- Star Short Bar on Top of KM2 -->
        <line x1="128" y1="76" x2="180" y2="76" stroke="${C.amber}" stroke-width="4" stroke-linecap="round" />
      </g>

      <!-- KM3 DELTA (Active Stage 2) -->
      <g class="loop-2b">
        <rect x="200" y="84" width="72" height="58" rx="8" fill="rgba(249,115,22,0.26)" stroke="${C.copper}" stroke-width="2.2" />
        <text x="236" y="108" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="12" font-weight="700">KM3</text>
        <text x="236" y="126" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="9.5">DELTA (Δ)</text>
        <line x1="236" y1="142" x2="236" y2="262" stroke="${C.copper}" stroke-width="3.2" class="svg-wire-flow" />
      </g>

      <!-- Motor 6-Lead Box -->
      <rect x="44" y="262" width="220" height="78" rx="12" fill="#0F141D" stroke="${C.border}" stroke-width="2" />
      <text x="154" y="286" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="12" font-weight="700">6-WIRE MOTOR (U1–W2)</text>
      <g class="badge-2a">
        <text x="154" y="310" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="12" font-weight="700">STAR: 33% CURRENT</text>
        <text x="154" y="328" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10">230V / Winding · Soft Start</text>
      </g>
      <g class="badge-2b">
        <text x="154" y="310" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="12" font-weight="700">DELTA: 100% POWER</text>
        <text x="154" y="328" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10">400V / Winding · Full Torque</text>
      </g>

      <!-- RIGHT: AUTO TIMER CONTROL LADDER -->
      <rect x="300" y="40" width="320" height="322" rx="12" fill="${C.panel}" stroke="${C.border}" stroke-width="1.5" />
      <text x="460" y="60" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="11" font-weight="700">CONTROL LADDER WITH TIMER T1</text>

      <line x1="322" y1="78" x2="322" y2="342" stroke="${C.copper}" stroke-width="3" />
      <line x1="598" y1="78" x2="598" y2="342" stroke="${C.blue}" stroke-width="3" />

      <!-- Rung 1 (y=114): Main KM1 + Timer T1 -->
      <line x1="322" y1="114" x2="598" y2="114" stroke="${C.teal}" stroke-width="2.8" class="svg-wire-flow" />
      <rect x="346" y="99" width="58" height="30" rx="5" fill="${C.bg}" stroke="${C.teal}" />
      <text x="375" y="118" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="10" font-weight="700">KM1 HOLD</text>
      <circle cx="484" cy="114" r="19" fill="${C.bg}" stroke="${C.teal}" stroke-width="2" />
      <text x="484" y="118" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="10.5" font-weight="700">KM1</text>
      <rect x="530" y="96" width="46" height="36" rx="6" fill="${C.bg}" stroke="${C.amber}" stroke-width="2" />
      <text x="553" y="118" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="11" font-weight="700">T1</text>

      <!-- Rung 2 (y=204, spacing 90px): STAR BRANCH (T1-NC -> KM3-NC -> KM2) -->
      <line x1="322" y1="204" x2="598" y2="204" stroke="${C.wireDim}" stroke-width="2.2" />
      <g class="loop-2a">
        <line x1="322" y1="204" x2="598" y2="204" stroke="${C.amber}" stroke-width="3.2" class="svg-wire-flow" />
      </g>
      <rect x="346" y="189" width="58" height="30" rx="5" fill="${C.bg}" stroke="${C.amber}" />
      <text x="375" y="208" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="10" font-weight="700">T1-NC</text>
      <rect x="424" y="189" width="64" height="30" rx="5" fill="${C.bg}" stroke="${C.red}" />
      <text x="456" y="208" text-anchor="middle" fill="${C.red}" font-family="${C.fontMono}" font-size="10" font-weight="700">KM3-NC</text>
      <circle cx="553" cy="204" r="20" fill="${C.bg}" stroke="${C.amber}" stroke-width="2.2" />
      <text x="553" y="208" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="11" font-weight="700">KM2</text>

      <!-- Rung 3 (y=294, spacing 90px): DELTA BRANCH (T1-NO -> KM2-NC -> KM3) -->
      <line x1="322" y1="294" x2="598" y2="294" stroke="${C.wireDim}" stroke-width="2.2" />
      <g class="loop-2b">
        <line x1="322" y1="294" x2="598" y2="294" stroke="${C.copper}" stroke-width="3.2" class="svg-wire-flow" />
      </g>
      <rect x="346" y="279" width="58" height="30" rx="5" fill="${C.bg}" stroke="${C.copper}" />
      <text x="375" y="298" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="10" font-weight="700">T1-NO</text>
      <rect x="424" y="279" width="64" height="30" rx="5" fill="${C.bg}" stroke="${C.red}" />
      <text x="456" y="298" text-anchor="middle" fill="${C.red}" font-family="${C.fontMono}" font-size="10" font-weight="700">KM2-NC</text>
      <circle cx="553" cy="294" r="20" fill="${C.bg}" stroke="${C.copper}" stroke-width="2.2" />
      <text x="553" y="298" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="11" font-weight="700">KM3</text>

      ${statusFooter([
        { cls: 'badge-2a', color: C.amber, text: 'STAGE 1 (STAR · 4s): KM1 + KM2 + T1 ACTIVE · STARTING CURRENT CUT TO 33%' },
        { cls: 'badge-2b', color: C.copper, text: 'STAGE 2 (DELTA · RUN): T1 SWITCHES → KM2 DROPS → KM1 + KM3 AT 100% POWER' }
      ])}
    `);
  }

  /* ==========================================================================
     9. ELECTROMAGNETIC RELAY & SELF-HOLDING CIRCUIT (Slide 9)
     ========================================================================== */
  function diagramRelayHold() {
    return svgWrap(`
      <text x="24" y="24" fill="${C.muted}" font-family="${C.fontMono}" font-size="11" font-weight="600">ELECTROMAGNETIC RELAY CONSTRUCTION &amp; SELF-LOCKING MEMORY</text>

      <!-- LEFT: INTERNAL RELAY ARMATURE MECHANISM -->
      <rect x="20" y="42" width="276" height="320" rx="12" fill="${C.panel}" stroke="${C.border}" stroke-width="1.5" />
      <text x="158" y="64" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="11" font-weight="700">INTERNAL RELAY ANATOMY</text>

      <!-- Copper Coil Bobbin -->
      <rect x="46" y="132" width="68" height="114" rx="8" fill="#0F141D" stroke="${C.copper}" stroke-width="2" />
      <line x1="56" y1="150" x2="104" y2="150" stroke="${C.copper}" stroke-width="2" />
      <line x1="56" y1="168" x2="104" y2="168" stroke="${C.copper}" stroke-width="2" />
      <line x1="56" y1="186" x2="104" y2="186" stroke="${C.copper}" stroke-width="2" />
      <line x1="56" y1="204" x2="104" y2="204" stroke="${C.copper}" stroke-width="2" />
      <line x1="56" y1="222" x2="104" y2="222" stroke="${C.copper}" stroke-width="2" />
      <text x="80" y="122" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="10.5" font-weight="700">COIL (A1–A2)</text>

      <!-- Contact Terminals NC, NO, COM -->
      <circle cx="242" cy="128" r="7" fill="${C.amber}" />
      <text x="266" y="132" fill="${C.amber}" font-family="${C.fontMono}" font-size="11" font-weight="700">NC</text>

      <circle cx="242" cy="236" r="7" fill="${C.teal}" />
      <text x="266" y="240" fill="${C.teal}" font-family="${C.fontMono}" font-size="11" font-weight="700">NO</text>

      <circle cx="158" cy="182" r="7" fill="${C.text}" />
      <text x="158" y="206" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="10.5" font-weight="700">COM</text>

      <!-- Stage 1: Rest (COM -> NC) -->
      <g class="badge-2a">
        <line x1="158" y1="182" x2="236" y2="132" stroke="${C.amber}" stroke-width="4" stroke-linecap="round" />
        <text x="158" y="302" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="11.5" font-weight="700">COIL OFF: SPRING HOLDS NC</text>
        <text x="158" y="322" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10">COM ↔ NC Closed · NO Open</text>
      </g>

      <!-- Stage 2: Energized (Magnetic Pull COM -> NO) -->
      <g class="badge-2b">
        <rect x="46" y="132" width="68" height="114" rx="8" fill="rgba(45,212,191,0.2)" stroke="${C.teal}" stroke-width="2.6" class="svg-coil-glow" />
        <line x1="158" y1="182" x2="236" y2="232" stroke="${C.teal}" stroke-width="4" stroke-linecap="round" />
        <text x="158" y="302" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="11.5" font-weight="700">COIL ON: MAGNET PULLS NO</text>
        <text x="158" y="322" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10">COM ↔ NO Closed · Galvanic Isolation</text>
      </g>

      <!-- RIGHT: SELF-HOLDING (LOCKING) CIRCUIT -->
      <rect x="312" y="42" width="308" height="320" rx="12" fill="${C.panel}" stroke="${C.border}" stroke-width="1.5" />
      <text x="466" y="64" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="11" font-weight="700">SELF-HOLDING (LOCKING) LADDER</text>

      <line x1="336" y1="84" x2="336" y2="336" stroke="${C.copper}" stroke-width="3" />
      <line x1="594" y1="84" x2="594" y2="336" stroke="${C.blue}" stroke-width="3" />
      <text x="336" y="78" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="10">+24V</text>
      <text x="594" y="78" text-anchor="middle" fill="${C.blue}" font-family="${C.fontMono}" font-size="10">0V</text>

      <!-- Rung 1: STOP NC -> START NO -> R1 Coil -->
      <line x1="336" y1="142" x2="594" y2="142" stroke="${C.wireDim}" stroke-width="2.2" />
      <!-- Latch Branch (y=218, spacing 76px) -->
      <path d="M416,142 V218 H504 V142" fill="none" stroke="${C.wireDim}" stroke-width="2.2" />

      <g class="loop-2b">
        <line x1="336" y1="142" x2="416" y2="142" stroke="${C.teal}" stroke-width="3.2" class="svg-wire-flow" />
        <path d="M416,142 V218 H504 V142 H594" fill="none" stroke="${C.teal}" stroke-width="3.2" class="svg-wire-flow" />
        <!-- Rung 2 Load Output (y=300) -->
        <line x1="336" y1="300" x2="594" y2="300" stroke="${C.copper}" stroke-width="3" class="svg-wire-flow" />
      </g>

      <rect x="354" y="126" width="46" height="32" rx="5" fill="${C.bg}" stroke="${C.red}" stroke-width="1.5" />
      <text x="377" y="146" text-anchor="middle" fill="${C.red}" font-family="${C.fontMono}" font-size="10" font-weight="700">STOP</text>

      <rect x="434" y="126" width="52" height="32" rx="5" fill="${C.bg}" stroke="${C.green}" stroke-width="1.5" />
      <text x="460" y="146" text-anchor="middle" fill="${C.green}" font-family="${C.fontMono}" font-size="10" font-weight="700">START</text>

      <rect x="434" y="202" width="52" height="32" rx="5" fill="${C.bg}" stroke="${C.teal}" stroke-width="1.8" />
      <text x="460" y="222" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="10" font-weight="700">R1-NO</text>
      <text x="460" y="250" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="9.5">LOCKING LOOP</text>

      <circle cx="550" cy="142" r="22" fill="${C.bg}" stroke="${C.teal}" stroke-width="2.2" />
      <text x="550" y="146" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="12" font-weight="700">R1</text>

      <!-- Load Output Rung -->
      <line x1="336" y1="300" x2="594" y2="300" stroke="${C.wireDim}" stroke-width="2" />
      <rect x="434" y="284" width="52" height="32" rx="5" fill="${C.bg}" stroke="${C.copper}" />
      <text x="460" y="304" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="10" font-weight="700">R1-NO</text>
      <rect x="524" y="282" width="54" height="36" rx="7" fill="${C.bg}" stroke="${C.copper}" stroke-width="1.8" />
      <text x="551" y="304" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="10.5" font-weight="700">LOAD</text>

      ${statusFooter([
        { cls: 'badge-2a', color: C.amber, text: 'AT REST: RELAY R1 DE-ENERGIZED · COM STAYS ON NC · OUTPUT LOAD OFF' },
        { cls: 'badge-2b', color: C.teal, text: 'LATCHED: R1 COIL ENERGIZES → ARMATURE PULLS TO NO → SELF-HOLDING LOOP ACTIVE' }
      ])}
    `);
  }

  /* ==========================================================================
     10. MULTI-RELAY PRIORITY SELF-INTERLOCKING (Slide 10)
     PB1 activates R1+R2; PB3 activates R3 and cuts R1+R2 via R3-NC
     ========================================================================== */
  function diagramPriorityRelay() {
    return svgWrap(`
      <text x="24" y="24" fill="${C.muted}" font-family="${C.fontMono}" font-size="11" font-weight="600">MULTI-RELAY PRIORITY LOGIC · R3 OVERRIDES &amp; CUTS R1 + R2 VIA R3-NC</text>

      <rect x="20" y="40" width="600" height="322" rx="12" fill="${C.panel}" stroke="${C.border}" stroke-width="1.6" />

      <!-- Power Rails -->
      <line x1="56" y1="62" x2="56" y2="344" stroke="${C.copper}" stroke-width="3.5" />
      <line x1="584" y1="62" x2="584" y2="344" stroke="${C.blue}" stroke-width="3.5" />
      <text x="56" y="55" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="11" font-weight="700">+24V</text>
      <text x="584" y="55" text-anchor="middle" fill="${C.blue}" font-family="${C.fontMono}" font-size="11" font-weight="700">0V</text>

      <!-- Base Inactive Wires (3 Rungs spaced 96px apart!) -->
      <line x1="56" y1="108" x2="584" y2="108" stroke="${C.wireDim}" stroke-width="2.4" />
      <path d="M254,108 V152 H356 V108" fill="none" stroke="${C.wireDim}" stroke-width="2" />
      <line x1="196" y1="204" x2="584" y2="204" stroke="${C.wireDim}" stroke-width="2.4" />
      <line x1="196" y1="108" x2="196" y2="204" stroke="${C.wireDim}" stroke-width="2.4" />
      <line x1="56" y1="296" x2="584" y2="296" stroke="${C.wireDim}" stroke-width="2.4" />
      <path d="M254,296 V336 H356 V296" fill="none" stroke="${C.wireDim}" stroke-width="2" />

      <!-- STAGE 1 (MODE A): PB1 ACTIVATES R1 + R2 (R3-NC IS CLOSED!) -->
      <g class="loop-2a">
        <line x1="56" y1="108" x2="584" y2="108" stroke="${C.teal}" stroke-width="3.6" class="svg-wire-flow" />
        <path d="M254,108 V152 H356 V108" fill="none" stroke="${C.teal}" stroke-width="2.8" class="svg-wire-flow" />
        <path d="M196,108 V204 H584" fill="none" stroke="${C.teal}" stroke-width="3.6" class="svg-wire-flow" />
        <circle cx="516" cy="108" r="24" fill="rgba(45,212,191,0.22)" stroke="${C.teal}" stroke-width="2.6" class="svg-coil-glow" />
        <circle cx="516" cy="204" r="24" fill="rgba(45,212,191,0.22)" stroke="${C.teal}" stroke-width="2.6" class="svg-coil-glow" />
      </g>

      <!-- STAGE 2 (MODE B): PB3 ACTIVATES R3 -> R3-NC OPENS & DROPS R1 + R2 -->
      <g class="loop-2b">
        <line x1="56" y1="296" x2="584" y2="296" stroke="${C.copper}" stroke-width="3.8" class="svg-wire-flow" />
        <path d="M254,296 V336 H356 V296" fill="none" stroke="${C.copper}" stroke-width="2.8" class="svg-wire-flow" />
        <circle cx="516" cy="296" r="24" fill="rgba(249,115,22,0.28)" stroke="${C.copper}" stroke-width="2.8" class="svg-copper-glow" />
        <!-- Big Red Cutout Highlight on R3-NC -->
        <rect x="92" y="84" width="84" height="48" rx="8" fill="rgba(248,113,113,0.22)" stroke="${C.red}" stroke-width="2.2" />
        <rect x="66" y="136" width="122" height="20" rx="4" fill="#12161F" stroke="${C.red}" stroke-width="1" />
        <text x="127" y="149" text-anchor="middle" fill="${C.red}" font-family="${C.fontMono}" font-size="9.5" font-weight="700">OPENED · CUTS R1+R2</text>
      </g>

      <!-- R3-NC Priority Cutout Gate (Upstream of R1 & R2!) -->
      <rect x="102" y="92" width="64" height="32" rx="6" fill="${C.bg}" stroke="${C.red}" stroke-width="2" />
      <text x="134" y="112" text-anchor="middle" fill="${C.red}" font-family="${C.fontMono}" font-size="11" font-weight="700">R3-NC</text>
      <text x="134" y="82" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="9.5" font-weight="700">PRIORITY GATE</text>

      <!-- Rung 1 Controls: PB1 & R1-NO Latch -->
      <rect x="272" y="92" width="66" height="32" rx="6" fill="${C.bg}" stroke="${C.teal}" stroke-width="1.6" />
      <text x="305" y="112" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="11" font-weight="700">PB1 NO</text>
      <rect x="272" y="138" width="66" height="26" rx="5" fill="${C.bg}" stroke="${C.teal}" stroke-width="1.4" />
      <text x="305" y="155" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="10">R1-NO</text>

      <!-- Rung 2 Control: R1-NO drives R2 -->
      <rect x="272" y="188" width="66" height="32" rx="6" fill="${C.bg}" stroke="${C.teal}" stroke-width="1.6" />
      <text x="305" y="208" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="11" font-weight="700">R1-NO</text>

      <!-- Rung 3 Controls: PB3 & R3-NO Latch -->
      <rect x="272" y="280" width="66" height="32" rx="6" fill="${C.bg}" stroke="${C.copper}" stroke-width="1.8" />
      <text x="305" y="300" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="11" font-weight="700">PB3 NO</text>
      <rect x="272" y="322" width="66" height="26" rx="5" fill="${C.bg}" stroke="${C.copper}" stroke-width="1.4" />
      <text x="305" y="339" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="10">R3-NO</text>

      <!-- Relay Coils R1, R2, R3 -->
      <circle cx="516" cy="108" r="22" fill="${C.bg}" stroke="${C.teal}" stroke-width="2" />
      <text x="516" y="112" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="12" font-weight="700">R1</text>

      <circle cx="516" cy="204" r="22" fill="${C.bg}" stroke="${C.teal}" stroke-width="2" />
      <text x="516" y="208" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="12" font-weight="700">R2</text>

      <circle cx="516" cy="296" r="22" fill="${C.bg}" stroke="${C.copper}" stroke-width="2.2" />
      <text x="516" y="300" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="12" font-weight="700">R3</text>
      <text x="424" y="286" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="10" font-weight="700">PRIORITY COIL</text>

      <!-- Dashed feedback link from R3 coil back to R3-NC -->
      <path d="M516,274 V252 H134 V124" fill="none" stroke="${C.amber}" stroke-width="1.5" stroke-dasharray="5 5" />

      ${statusFooter([
        { cls: 'badge-2a', color: C.teal, text: 'MODE A: PB1 PRESSED → R3-NC CLOSED → R1 & R2 LATCHED ON TOGETHER' },
        { cls: 'badge-2b', color: C.copper, text: 'MODE B (PRIORITY): PB3 ENERGIZES R3 → R3-NC OPENS & INSTANTLY CUTS R1 + R2!' }
      ])}
    `);
  }

  /* ==========================================================================
     11. ATS — AUTOMATIC TRANSFER SWITCH (Slide 11 — 3-Stage Loop)
     ========================================================================== */
  function diagramAtsSystem() {
    return svgWrap(`
      <text x="24" y="24" fill="${C.muted}" font-family="${C.fontMono}" font-size="11" font-weight="600">ATS — AUTOMATIC TRANSFER SWITCH (UTILITY GRID ↔ STANDBY GENERATOR)</text>

      <!-- TOP LEFT: UTILITY GRID SOURCE -->
      <rect x="28" y="48" width="214" height="86" rx="12" fill="${C.panel}" stroke="${C.teal}" stroke-width="1.8" />
      <text x="135" y="74" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="13" font-weight="700">UTILITY GRID (230/400V)</text>
      <text x="135" y="94" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10.5">Voltage Sensing Relay VR</text>
      <g class="badge-3a">
        <text x="135" y="118" text-anchor="middle" fill="${C.green}" font-family="${C.fontMono}" font-size="11" font-weight="700">● GRID HEALTHY (50Hz)</text>
      </g>
      <g class="badge-3b">
        <text x="135" y="118" text-anchor="middle" fill="${C.red}" font-family="${C.fontMono}" font-size="11" font-weight="700">✕ GRID OUTAGE (0V)</text>
      </g>
      <g class="badge-3c">
        <text x="135" y="118" text-anchor="middle" fill="${C.red}" font-family="${C.fontMono}" font-size="11" font-weight="700">✕ GRID OFF · LOCKED</text>
      </g>

      <!-- TOP RIGHT: STANDBY GENERATOR SOURCE -->
      <rect x="398" y="48" width="214" height="86" rx="12" fill="${C.panel}" stroke="${C.copper}" stroke-width="1.8" />
      <text x="505" y="74" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="13" font-weight="700">STANDBY GENERATOR</text>
      <text x="505" y="94" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10.5">Auto-Crank + Timer T_W</text>
      <g class="badge-3a">
        <text x="505" y="118" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="11">○ STANDBY OFF</text>
      </g>
      <g class="badge-3b">
        <text x="505" y="118" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="11" font-weight="700">◐ CRANKING · WARM-UP 10s</text>
      </g>
      <g class="badge-3c">
        <text x="505" y="118" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="11" font-weight="700">● GEN ONLINE (400V)</text>
      </g>

      <!-- Base Power Lines -->
      <path d="M135,134 V266 H320 V294" fill="none" stroke="${C.wireDim}" stroke-width="3" />
      <path d="M505,134 V266 H320" fill="none" stroke="${C.wireDim}" stroke-width="3" />

      <!-- STAGE 1: GRID ACTIVE FLOW -->
      <g class="loop-3a">
        <path d="M135,134 V266 H320 V294" fill="none" stroke="${C.teal}" stroke-width="4" class="svg-wire-flow" />
      </g>

      <!-- STAGE 3: GENERATOR ACTIVE FLOW -->
      <g class="loop-3c">
        <path d="M505,134 V266 H320 V294" fill="none" stroke="${C.copper}" stroke-width="4" class="svg-wire-flow" />
      </g>

      <!-- KM_G Contactor -->
      <rect x="76" y="168" width="118" height="58" rx="10" fill="${C.panel}" stroke="${C.teal}" stroke-width="2" />
      <text x="135" y="192" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="12.5" font-weight="700">KM_G (GRID)</text>
      <g class="badge-3a"><text x="135" y="213" text-anchor="middle" fill="${C.green}" font-family="${C.fontMono}" font-size="10.5" font-weight="700">CLOSED</text></g>
      <g class="badge-3b"><text x="135" y="213" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10.5">OPEN</text></g>
      <g class="badge-3c"><text x="135" y="213" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10.5">OPEN</text></g>

      <!-- KM_DG Contactor -->
      <rect x="446" y="168" width="118" height="58" rx="10" fill="${C.panel}" stroke="${C.copper}" stroke-width="2" />
      <text x="505" y="192" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="12.5" font-weight="700">KM_DG (GEN)</text>
      <g class="badge-3a"><text x="505" y="213" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10.5">OPEN</text></g>
      <g class="badge-3b"><text x="505" y="213" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="10.5">WAIT T_W</text></g>
      <g class="badge-3c"><text x="505" y="213" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="10.5" font-weight="700">CLOSED</text></g>

      <!-- CENTER INTERLOCK & WARM-UP CONTROLLER -->
      <rect x="234" y="164" width="172" height="66" rx="10" fill="#0F141D" stroke="${C.amber}" stroke-width="1.8" />
      <text x="320" y="186" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="11" font-weight="700">ATS INTERLOCK</text>
      <text x="320" y="204" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="10">KM_G-NC ⇄ KM_DG-NC</text>
      <text x="320" y="220" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="9.5">Zero Backfeed Safety</text>
      <line x1="194" y1="197" x2="234" y2="197" stroke="${C.amber}" stroke-width="1.6" stroke-dasharray="4 4" />
      <line x1="406" y1="197" x2="446" y2="197" stroke="${C.amber}" stroke-width="1.6" stroke-dasharray="4 4" />

      <!-- BOTTOM CRITICAL LOAD BUS -->
      <rect x="176" y="294" width="288" height="62" rx="12" fill="${C.panel}" stroke="${C.border}" stroke-width="2" />
      <text x="320" y="319" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="13" font-weight="700">CRITICAL BUILDING / FACTORY LOAD</text>
      <g class="badge-3a"><text x="320" y="340" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="11" font-weight="700">POWERED BY UTILITY GRID</text></g>
      <g class="badge-3b"><text x="320" y="340" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="11" font-weight="700">TRANSFERRING · WARM-UP DELAY...</text></g>
      <g class="badge-3c"><text x="320" y="340" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="11" font-weight="700">POWERED BY STANDBY GENERATOR</text></g>

      ${statusFooter([
        { cls: 'badge-3a', color: C.teal, text: 'MODE 1/3: NORMAL UTILITY GRID · KM_G CLOSED · GENERATOR INTERLOCKED OFF' },
        { cls: 'badge-3b', color: C.amber, text: 'MODE 2/3: GRID OUTAGE · KM_G OPENS · GENERATOR CRANKS + 10s WARM-UP TIMER' },
        { cls: 'badge-3c', color: C.copper, text: 'MODE 3/3: GENERATOR STABLE · KM_DG CLOSES SAFELY TO POWER CRITICAL LOADS' }
      ])}
    `);
  }

  /* ==========================================================================
     12. 1-PB TOGGLE LATCHING & NC E-STOP SAFETY ALARM (Slide 12)
     ========================================================================== */
  function diagramOnePbEstop() {
    return svgWrap(`
      <text x="24" y="24" fill="${C.muted}" font-family="${C.fontMono}" font-size="11" font-weight="600">SINGLE PUSH BUTTON (1-PB) TOGGLE LATCH &amp; FAIL-SAFE NC E-STOP ALARM</text>

      <!-- LEFT: 1-PB FLIP-FLOP BLOCK -->
      <rect x="20" y="42" width="354" height="318" rx="12" fill="${C.panel}" stroke="${C.border}" stroke-width="1.6" />
      <text x="197" y="64" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="11.5" font-weight="700">1-PB ALTERNATOR FLIP-FLOP (R1, R2, R3)</text>

      <!-- Push Button Input -->
      <rect x="42" y="138" width="76" height="68" rx="10" fill="#0F141D" stroke="${C.teal}" stroke-width="2" />
      <circle cx="80" cy="166" r="14" fill="${C.teal}" />
      <text x="80" y="198" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="10.5" font-weight="700">1-PB</text>

      <!-- 3-Relay Flip-Flop Network -->
      <rect x="150" y="88" width="96" height="52" rx="8" fill="#0F141D" stroke="${C.amber}" stroke-width="1.6" />
      <text x="198" y="110" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="11" font-weight="700">R1 PULSE</text>
      <text x="198" y="128" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="9.5">Edge Trigger</text>

      <rect x="150" y="158" width="96" height="58" rx="8" fill="#0F141D" stroke="${C.teal}" stroke-width="2" />
      <text x="198" y="182" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="11.5" font-weight="700">R2 OUTPUT</text>
      <text x="198" y="200" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="9.5">Main Latch</text>

      <rect x="150" y="234" width="96" height="52" rx="8" fill="#0F141D" stroke="${C.blue}" stroke-width="1.6" />
      <text x="198" y="256" text-anchor="middle" fill="${C.blue}" font-family="${C.fontMono}" font-size="11" font-weight="700">R3 MEMORY</text>
      <text x="198" y="274" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="9.5">Anti-Chatter</text>

      <!-- Connecting signal wires -->
      <line x1="118" y1="172" x2="150" y2="114" stroke="${C.teal}" stroke-width="2.2" />
      <line x1="198" y1="140" x2="198" y2="158" stroke="${C.amber}" stroke-width="2.2" />
      <line x1="198" y1="216" x2="198" y2="234" stroke="${C.blue}" stroke-width="2.2" />
      <line x1="246" y1="187" x2="282" y2="187" stroke="${C.wireDim}" stroke-width="2.6" />

      <!-- Output Motor Lamp -->
      <rect x="282" y="144" width="76" height="86" rx="10" fill="#0F141D" stroke="${C.border}" stroke-width="1.8" />
      <text x="320" y="166" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10">OUTPUT</text>

      <g class="badge-3a">
        <line x1="246" y1="187" x2="282" y2="187" stroke="${C.teal}" stroke-width="3.6" class="svg-wire-flow" />
        <circle cx="320" cy="198" r="20" fill="rgba(45,212,191,0.28)" stroke="${C.teal}" stroke-width="2.4" class="svg-coil-glow" />
        <text x="320" y="203" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="12" font-weight="700">ON</text>
      </g>
      <g class="badge-3b">
        <circle cx="320" cy="198" r="20" fill="#0F141D" stroke="${C.muted}" stroke-width="1.8" />
        <text x="320" y="203" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="11.5">OFF</text>
      </g>
      <g class="badge-3c">
        <circle cx="320" cy="198" r="20" fill="rgba(248,113,113,0.16)" stroke="${C.red}" stroke-width="2" />
        <text x="320" y="203" text-anchor="middle" fill="${C.red}" font-family="${C.fontMono}" font-size="10.5" font-weight="700">HALT</text>
      </g>

      <text x="197" y="330" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10.5">1st Press → Latch ON · 2nd Press → Release OFF</text>

      <!-- RIGHT: FAIL-SAFE NC E-STOP SAFETY LOOP -->
      <rect x="392" y="42" width="228" height="318" rx="12" fill="${C.panel}" stroke="${C.red}" stroke-width="1.8" />
      <text x="506" y="64" text-anchor="middle" fill="${C.red}" font-family="${C.fontMono}" font-size="11.5" font-weight="700">FAIL-SAFE NC E-STOP</text>

      <!-- Mushroom E-Stop Button -->
      <rect x="448" y="88" width="116" height="74" rx="12" fill="#0F141D" stroke="${C.red}" stroke-width="2" />
      <ellipse cx="506" cy="116" rx="34" ry="14" fill="${C.red}" />
      <rect x="498" y="128" width="16" height="14" fill="#94A3B8" />
      <text x="506" y="156" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="10" font-weight="700">NC + AUX NO</text>

      <!-- Contact 1: NC Cuts Control Rail -->
      <rect x="416" y="182" width="180" height="58" rx="8" fill="#0F141D" stroke="${C.border}" />
      <text x="506" y="204" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="10.5" font-weight="700">NC CONTACT (1–2)</text>
      <text x="506" y="224" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10">Broken Wire = Auto Stop</text>

      <!-- Contact 2: Aux NO Triggers Siren/Beacon -->
      <rect x="416" y="260" width="180" height="76" rx="8" fill="#0F141D" stroke="${C.border}" />
      <text x="506" y="282" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="10.5" font-weight="700">AUX NO (3–4) ALARM</text>
      <g class="badge-3c">
        <rect x="416" y="260" width="180" height="76" rx="8" fill="rgba(248,113,113,0.26)" stroke="${C.red}" stroke-width="2.4" />
        <text x="506" y="282" text-anchor="middle" fill="#FFFFFF" font-family="${C.fontMono}" font-size="10.5" font-weight="700">E-STOP TRIPPED!</text>
        <text x="506" y="314" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="12" font-weight="700" class="svg-blink-1hz">● BEACON + BUZZER</text>
      </g>
      <g class="badge-3a"><text x="506" y="312" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="10.5">SAFETY LOOP HEALTHY</text></g>
      <g class="badge-3b"><text x="506" y="312" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="10.5">SAFETY LOOP HEALTHY</text></g>

      ${statusFooter([
        { cls: 'badge-3a', color: C.teal, text: 'CYCLE 1/3: 1st PRESS ON 1-PB → R2 OUTPUT LATCHED ON · E-STOP NC CLOSED' },
        { cls: 'badge-3b', color: C.blue, text: 'CYCLE 2/3: 2nd PRESS ON 1-PB → R3 MEMORY RESETS R2 OUTPUT OFF' },
        { cls: 'badge-3c', color: C.red, text: 'CYCLE 3/3: E-STOP PRESSED → NC OPENS POWER & AUX NO SOUNDS ALARM!' }
      ])}
    `);
  }

  /* ==========================================================================
     13. 14-PIN ON-DELAY TIMER BASE (H3Y-4) & WAVEFORM (Slide 13)
     ========================================================================== */
  function diagramTimer14Pin() {
    const pinBox = (x, y, num, lbl, color) => `
      <rect x="${x}" y="${y}" width="58" height="36" rx="6" fill="#0F141D" stroke="${color}" stroke-width="1.6" />
      <text x="${x + 29}" y="${y + 16}" text-anchor="middle" fill="${color}" font-family="${C.fontMono}" font-size="12" font-weight="700">${num}</text>
      <text x="${x + 29}" y="${y + 30}" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="8.5">${lbl}</text>
    `;
    return svgWrap(`
      <text x="24" y="24" fill="${C.muted}" font-family="${C.fontMono}" font-size="11" font-weight="600">H3Y-4 14-PIN ON-DELAY TIMER SOCKET PINOUT &amp; TIMING DIAGRAM</text>

      <!-- LEFT: 14-PIN SOCKET BASE EXACT LAYOUT -->
      <rect x="20" y="42" width="320" height="320" rx="12" fill="${C.panel}" stroke="${C.border}" stroke-width="1.6" />
      <text x="180" y="64" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="12" font-weight="700">14-PIN BASE (PYF14A / H3Y-4)</text>

      <!-- Row 1: NC (1, 2, 3, 4) -->
      <text x="36" y="88" fill="${C.amber}" font-family="${C.fontMono}" font-size="10" font-weight="700">NORMALLY CLOSED (NC) · PINS 1–4</text>
      ${pinBox(36, 96, '1', 'NC1', C.amber)}
      ${pinBox(108, 96, '2', 'NC2', C.amber)}
      ${pinBox(180, 96, '3', 'NC3', C.amber)}
      ${pinBox(252, 96, '4', 'NC4', C.amber)}

      <!-- Row 2: NO (5, 6, 7, 8) -->
      <text x="36" y="156" fill="${C.teal}" font-family="${C.fontMono}" font-size="10" font-weight="700">NORMALLY OPEN (NO) · PINS 5–8</text>
      ${pinBox(36, 164, '5', 'NO1', C.teal)}
      ${pinBox(108, 164, '6', 'NO2', C.teal)}
      ${pinBox(180, 164, '7', 'NO3', C.teal)}
      ${pinBox(252, 164, '8', 'NO4', C.teal)}

      <!-- Row 3: COM (9, 10, 11, 12) -->
      <text x="36" y="224" fill="${C.blue}" font-family="${C.fontMono}" font-size="10" font-weight="700">COMMON POLES (COM) · PINS 9–12</text>
      ${pinBox(36, 232, '9', 'COM1', C.blue)}
      ${pinBox(108, 232, '10', 'COM2', C.blue)}
      ${pinBox(180, 232, '11', 'COM3', C.blue)}
      ${pinBox(252, 232, '12', 'COM4', C.blue)}

      <!-- Row 4: COIL (13, 14) -->
      <text x="36" y="292" fill="${C.copper}" font-family="${C.fontMono}" font-size="10" font-weight="700">POWER COIL · PINS 13 (−) &amp; 14 (+)</text>
      <rect x="70" y="302" width="90" height="40" rx="7" fill="rgba(249,115,22,0.18)" stroke="${C.copper}" stroke-width="2" />
      <text x="115" y="320" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="12" font-weight="700">13 (−)</text>
      <text x="115" y="335" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="9">COIL A2</text>

      <rect x="196" y="302" width="90" height="40" rx="7" fill="rgba(249,115,22,0.18)" stroke="${C.copper}" stroke-width="2" />
      <text x="241" y="320" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="12" font-weight="700">14 (+)</text>
      <text x="241" y="335" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="9">COIL A1</text>

      <!-- RIGHT: TIMING WAVEFORM + ACTIVE SWITCHING STATE -->
      <rect x="356" y="42" width="264" height="320" rx="12" fill="${C.panel}" stroke="${C.border}" stroke-width="1.6" />
      <text x="488" y="64" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="11.5" font-weight="700">ON-DELAY TIMING CHART</text>

      <!-- Waveform 1: Coil 13-14 -->
      <text x="374" y="100" fill="${C.copper}" font-family="${C.fontMono}" font-size="10.5" font-weight="700">COIL (13–14)</text>
      <path d="M374,136 H408 V108 H600" fill="none" stroke="${C.copper}" stroke-width="2.8" />

      <!-- Waveform 2: NC (1-4 to 9-12) -->
      <text x="374" y="176" fill="${C.amber}" font-family="${C.fontMono}" font-size="10.5" font-weight="700">NC (1–4) OPENS AFTER t</text>
      <path d="M374,186 H502 V214 H600" fill="none" stroke="${C.amber}" stroke-width="2.8" />

      <!-- Waveform 3: NO (5-8 to 9-12) -->
      <text x="374" y="252" fill="${C.teal}" font-family="${C.fontMono}" font-size="10.5" font-weight="700">NO (5–8) CLOSES AFTER t</text>
      <path d="M374,290 H502 V262 H600" fill="none" stroke="${C.teal}" stroke-width="2.8" />

      <!-- Vertical Delay Band t -->
      <rect x="408" y="106" width="94" height="190" fill="rgba(251,191,36,0.09)" stroke="${C.amber}" stroke-width="1" stroke-dasharray="4 4" />
      <text x="455" y="314" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="11" font-weight="700">DELAY (t)</text>

      <!-- Active Stage Highlight Cursor -->
      <g class="badge-2a">
        <rect x="408" y="106" width="94" height="190" fill="rgba(251,191,36,0.16)" stroke="${C.amber}" stroke-width="2" />
        <text x="488" y="344" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="11" font-weight="700">COUNTING... NC CLOSED</text>
      </g>
      <g class="badge-2b">
        <rect x="502" y="106" width="98" height="190" fill="rgba(45,212,191,0.16)" stroke="${C.teal}" stroke-width="2" />
        <text x="488" y="344" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="11" font-weight="700">TIME DONE! NO CLOSED</text>
      </g>

      ${statusFooter([
        { cls: 'badge-2a', color: C.amber, text: 'COUNTDOWN (0 → t): COIL 13–14 ON · COM 9–12 CONNECTED TO NC 1–4' },
        { cls: 'badge-2b', color: C.teal, text: 'TIME ELAPSED (≥ t): CONTACTS FLIP · COM 9–12 CLOSES NO 5–8 LOAD!' }
      ])}
    `);
  }

  /* ==========================================================================
     14. TRAFFIC LIGHT SEQUENCER & 8-PIN COUNTER + 3-WIRE NPN SENSOR (Slide 14)
     ========================================================================== */
  function diagramTrafficCounter() {
    return svgWrap(`
      <text x="24" y="24" fill="${C.muted}" font-family="${C.fontMono}" font-size="11" font-weight="600">CASCADED TRAFFIC SEQUENCER (LEFT) &amp; 8-PIN COUNTER + NPN SENSOR (RIGHT)</text>

      <!-- LEFT: CASCADED TRAFFIC LIGHT SEQUENCER -->
      <rect x="20" y="42" width="246" height="320" rx="12" fill="${C.panel}" stroke="${C.border}" stroke-width="1.6" />
      <text x="143" y="64" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="11" font-weight="700">3-TIMER TRAFFIC LOOP</text>

      <!-- Traffic Housing -->
      <rect x="46" y="84" width="76" height="218" rx="16" fill="#0B0F17" stroke="${C.border}" stroke-width="2" />

      <!-- Dim lights -->
      <circle cx="84" cy="126" r="24" fill="#2A1215" stroke="#475569" stroke-width="1.5" />
      <circle cx="84" cy="193" r="24" fill="#2B220F" stroke="#475569" stroke-width="1.5" />
      <circle cx="84" cy="260" r="24" fill="#0E291E" stroke="#475569" stroke-width="1.5" />

      <!-- Stage 1: GREEN ON (T1) -->
      <g class="loop-3a">
        <circle cx="84" cy="260" r="24" fill="${C.green}" class="svg-coil-glow" />
        <rect x="138" y="236" width="110" height="46" rx="8" fill="rgba(74,222,128,0.18)" stroke="${C.green}" stroke-width="2" />
        <text x="193" y="256" text-anchor="middle" fill="${C.green}" font-family="${C.fontMono}" font-size="11" font-weight="700">T1 ACTIVE</text>
        <text x="193" y="272" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="9.5">GREEN GO</text>
      </g>

      <!-- Stage 2: YELLOW ON (T2) -->
      <g class="loop-3b">
        <circle cx="84" cy="193" r="24" fill="${C.amber}" class="svg-copper-glow" />
        <rect x="138" y="170" width="110" height="46" rx="8" fill="rgba(251,191,36,0.2)" stroke="${C.amber}" stroke-width="2" />
        <text x="193" y="190" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="11" font-weight="700">T2 ACTIVE</text>
        <text x="193" y="206" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="9.5">YELLOW WAIT</text>
      </g>

      <!-- Stage 3: RED ON (T3 -> Resets T1) -->
      <g class="loop-3c">
        <circle cx="84" cy="126" r="24" fill="${C.red}" class="svg-copper-glow" />
        <rect x="138" y="104" width="110" height="46" rx="8" fill="rgba(248,113,113,0.22)" stroke="${C.red}" stroke-width="2" />
        <text x="193" y="124" text-anchor="middle" fill="${C.red}" font-family="${C.fontMono}" font-size="11" font-weight="700">T3 ACTIVE</text>
        <text x="193" y="140" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="9.5">RED → RESET</text>
      </g>

      <text x="143" y="334" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10">T1 → T2 → T3 → T3-NC Auto Reset</text>

      <!-- RIGHT: 8-PIN DIGITAL COUNTER + 3-WIRE NPN SENSOR -->
      <rect x="282" y="42" width="338" height="320" rx="12" fill="${C.panel}" stroke="${C.border}" stroke-width="1.6" />
      <text x="451" y="64" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="11" font-weight="700">8-PIN DIGITAL COUNTER + NPN SENSOR</text>

      <!-- 3-Wire NPN Proximity Sensor -->
      <rect x="302" y="96" width="102" height="106" rx="10" fill="#0F141D" stroke="${C.amber}" stroke-width="1.8" />
      <text x="353" y="120" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="11" font-weight="700">3-WIRE NPN</text>
      <text x="353" y="138" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="9.5">Proximity</text>
      <circle cx="353" cy="170" r="16" fill="rgba(251,191,36,0.2)" stroke="${C.amber}" stroke-width="1.8" />
      <text x="353" y="174" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="9.5" font-weight="700">SENS</text>

      <!-- 3 Color-Coded Wires to Counter -->
      <line x1="404" y1="114" x2="480" y2="114" stroke="#B45309" stroke-width="3.2" />
      <text x="442" y="106" text-anchor="middle" fill="#F59E0B" font-family="${C.fontMono}" font-size="9" font-weight="700">BRN +24V</text>

      <line x1="404" y1="148" x2="480" y2="148" stroke="${C.blue}" stroke-width="3.2" />
      <text x="442" y="140" text-anchor="middle" fill="${C.blue}" font-family="${C.fontMono}" font-size="9" font-weight="700">BLU 0V</text>

      <line x1="404" y1="182" x2="480" y2="182" stroke="${C.teal}" stroke-width="3.2" class="svg-wire-flow" />
      <text x="442" y="174" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="9" font-weight="700">BLK PULSE</text>

      <!-- 8-Pin Digital Counter Unit -->
      <rect x="480" y="88" width="122" height="176" rx="10" fill="#0B0F17" stroke="${C.teal}" stroke-width="2" />
      <text x="541" y="108" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="9.5">8-PIN COUNTER</text>
      <!-- Red LED Display -->
      <rect x="494" y="118" width="94" height="44" rx="5" fill="#1F0B0E" stroke="${C.red}" stroke-width="1.2" />
      <g class="badge-3a"><text x="541" y="148" text-anchor="middle" fill="${C.red}" font-family="${C.fontMono}" font-size="22" font-weight="700">0008</text></g>
      <g class="badge-3b"><text x="541" y="148" text-anchor="middle" fill="${C.red}" font-family="${C.fontMono}" font-size="22" font-weight="700">0009</text></g>
      <g class="badge-3c"><text x="541" y="148" text-anchor="middle" fill="${C.green}" font-family="${C.fontMono}" font-size="22" font-weight="700">0010</text></g>
      <text x="541" y="182" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="10.5" font-weight="700">PRESET: 0010</text>
      <text x="541" y="206" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="9">PWR: Pins 2 &amp; 7</text>
      <text x="541" y="222" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="9">CP: Pin 4 · RST: 1</text>
      <text x="541" y="238" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="9" font-weight="700">OUT: 8(C) 6(NO) 5(NC)</text>

      <!-- Counter Output Bar -->
      <rect x="302" y="280" width="300" height="62" rx="8" fill="#0F141D" stroke="${C.border}" />
      <text x="452" y="303" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="11" font-weight="700">NPN SINKING LOGIC: BLACK PULLS TO 0V ON DETECT</text>
      <text x="452" y="325" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="10.5">CV == PV (10) → OUTPUT RELAY (PIN 8–6) STOPS BELT</text>

      ${statusFooter([
        { cls: 'badge-3a', color: C.green, text: 'PHASE 1/3: TRAFFIC GREEN (T1) · NPN SENSOR COUNTS PULSE #08' },
        { cls: 'badge-3b', color: C.amber, text: 'PHASE 2/3: TRAFFIC YELLOW (T2) · NPN SENSOR COUNTS PULSE #09' },
        { cls: 'badge-3c', color: C.red, text: 'PHASE 3/3: TRAFFIC RED (T3→RESET) · COUNTER HITS PV=10 → RELAY TRIPS!' }
      ])}
    `);
  }

  /* ==========================================================================
     15. VFD 3-STAGE ARCHITECTURE & PWM WAVEFORM (Slide 15)
     ========================================================================== */
  function diagramVfdArch() {
    return svgWrap(`
      <text x="24" y="24" fill="${C.muted}" font-family="${C.fontMono}" font-size="11" font-weight="600">VFD INTERNAL 3-STAGE POWER TOPOLOGY · CONSTANT V/f CONTROL LAW</text>

      <!-- STAGE 1: RECTIFIER -->
      <rect x="26" y="54" width="166" height="174" rx="12" fill="${C.panel}" stroke="${C.copper}" stroke-width="2" />
      <text x="109" y="78" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="11.5" font-weight="700">1. RECTIFIER</text>
      <text x="109" y="96" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="9.5">6-Diode Bridge</text>
      <!-- Bridge Graphic -->
      <polygon points="109,112 146,144 109,176 72,144" fill="rgba(249,115,22,0.14)" stroke="${C.copper}" stroke-width="2" />
      <text x="109" y="149" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="11" font-weight="700">AC→DC</text>
      <text x="109" y="206" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="10.5">Fixed 50Hz Mains</text>

      <!-- Arrow 1->2 -->
      <line x1="192" y1="142" x2="236" y2="142" stroke="${C.copper}" stroke-width="3.2" class="svg-wire-flow" marker-end="url(#arrCopper)" />

      <!-- STAGE 2: DC BUS FILTER -->
      <rect x="238" y="54" width="164" height="174" rx="12" fill="${C.panel}" stroke="${C.amber}" stroke-width="2" />
      <text x="320" y="78" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="11.5" font-weight="700">2. DC BUS FILTER</text>
      <text x="320" y="96" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="9.5">Choke + Capacitors</text>
      <!-- Capacitor Symbol -->
      <line x1="274" y1="118" x2="366" y2="118" stroke="${C.amber}" stroke-width="2.6" class="svg-wire-flow" />
      <line x1="274" y1="176" x2="366" y2="176" stroke="${C.blue}" stroke-width="2.6" />
      <line x1="320" y1="118" x2="320" y2="140" stroke="${C.amber}" stroke-width="2.4" />
      <line x1="302" y1="140" x2="338" y2="140" stroke="${C.amber}" stroke-width="3.5" />
      <line x1="302" y1="152" x2="338" y2="152" stroke="${C.amber}" stroke-width="3.5" />
      <line x1="320" y1="152" x2="320" y2="176" stroke="${C.blue}" stroke-width="2.4" />
      <text x="320" y="206" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="11" font-weight="700">Smooth ≈ 540V DC</text>

      <!-- Arrow 2->3 -->
      <line x1="402" y1="142" x2="446" y2="142" stroke="${C.teal}" stroke-width="3.2" class="svg-wire-flow" marker-end="url(#arrTeal)" />

      <!-- STAGE 3: IGBT PWM INVERTER -->
      <rect x="448" y="54" width="166" height="174" rx="12" fill="${C.panel}" stroke="${C.teal}" stroke-width="2" class="svg-coil-glow" />
      <text x="531" y="78" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="11.5" font-weight="700">3. IGBT INVERTER</text>
      <text x="531" y="96" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="9.5">6 × Fast IGBT PWM</text>
      <!-- IGBT Switch Grid -->
      <rect x="474" y="114" width="32" height="24" rx="4" fill="#0F141D" stroke="${C.teal}" />
      <rect x="515" y="114" width="32" height="24" rx="4" fill="#0F141D" stroke="${C.teal}" />
      <rect x="556" y="114" width="32" height="24" rx="4" fill="#0F141D" stroke="${C.teal}" />
      <rect x="474" y="150" width="32" height="24" rx="4" fill="#0F141D" stroke="${C.teal}" />
      <rect x="515" y="150" width="32" height="24" rx="4" fill="#0F141D" stroke="${C.teal}" />
      <rect x="556" y="150" width="32" height="24" rx="4" fill="#0F141D" stroke="${C.teal}" />
      <text x="531" y="206" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="11" font-weight="700">0–50Hz Variable AC</text>

      <!-- BOTTOM WAVEFORM COMPARISON PANELS -->
      <!-- Wave 1: 50Hz AC Sine -->
      <rect x="26" y="248" width="166" height="110" rx="10" fill="#0F141D" stroke="${C.border}" />
      <text x="109" y="268" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="10" font-weight="700">INPUT 50Hz SINE</text>
      <line x1="42" y1="312" x2="176" y2="312" stroke="${C.border}" stroke-width="1" />
      <path d="M44,312 Q60,278 76,312 T108,312 T140,312 T172,312" fill="none" stroke="${C.copper}" stroke-width="2.6" class="svg-wire-flow" />

      <!-- Wave 2: Smooth DC -->
      <rect x="238" y="248" width="164" height="110" rx="10" fill="#0F141D" stroke="${C.border}" />
      <text x="320" y="268" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="10" font-weight="700">FILTERED DC BUS</text>
      <line x1="254" y1="326" x2="386" y2="326" stroke="${C.border}" stroke-width="1" />
      <line x1="254" y1="292" x2="386" y2="292" stroke="${C.amber}" stroke-width="3" class="svg-wire-flow" />
      <text x="320" y="346" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="9.5">Flat Ripple-Free DC</text>

      <!-- Wave 3: PWM Output + Synthesized Sine -->
      <rect x="448" y="248" width="166" height="110" rx="10" fill="#0F141D" stroke="${C.border}" />
      <text x="531" y="268" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="10" font-weight="700">IGBT PWM OUTPUT</text>
      <line x1="464" y1="312" x2="598" y2="312" stroke="${C.border}" stroke-width="1" />
      <!-- PWM Pulses -->
      <path d="M466,312 V298 H474 V312 H482 V284 H496 V312 H504 V288 H514 V312 H524 V332 H534 V312 H542 V340 H558 V312 H568 V332 H576 V312" fill="none" stroke="${C.teal}" stroke-width="1.8" />
      <!-- Effective Sine Wave -->
      <path d="M466,312 Q498,274 528,312 T592,312" fill="none" stroke="${C.amber}" stroke-width="2.4" stroke-dasharray="6 4" class="svg-wire-flow" />

      <rect x="20" y="376" width="600" height="30" rx="8" fill="${C.panel}" stroke="${C.teal}" stroke-width="1.4" />
      <circle cx="38" cy="391" r="5" fill="${C.teal}" />
      <text x="54" y="395" fill="${C.text}" font-family="${C.fontMono}" font-size="11.5" font-weight="700">CONSTANT V/f LAW: 400V/50Hz = 200V/25Hz = 8 V/Hz → CONSTANT MOTOR TORQUE</text>
    `);
  }

  /* ==========================================================================
     16. VFD SPEED FORMULA, SOFT START & AFFINITY CUBE LAW (Slide 16)
     ========================================================================== */
  function diagramVfdEnergy() {
    return svgWrap(`
      <text x="24" y="24" fill="${C.muted}" font-family="${C.fontMono}" font-size="11" font-weight="600">VFD SOFT-START RAMP &amp; AFFINITY CUBE LAW (P ∝ N³ ENERGY SAVINGS)</text>

      <!-- LEFT CHART: SOFT START CURRENT VS DOL INRUSH -->
      <rect x="20" y="42" width="292" height="316" rx="12" fill="${C.panel}" stroke="${C.border}" stroke-width="1.6" />
      <text x="166" y="66" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="11.5" font-weight="700">DOL INRUSH VS VFD SOFT START</text>

      <!-- Axes -->
      <line x1="56" y1="292" x2="290" y2="292" stroke="${C.muted}" stroke-width="1.8" />
      <line x1="56" y1="90" x2="56" y2="292" stroke="${C.muted}" stroke-width="1.8" />
      <text x="174" y="314" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10">Time (Seconds)</text>
      <text x="38" y="190" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10" transform="rotate(-90 38 190)">Motor Current</text>

      <!-- DOL Spike Curve (6-8x) -->
      <path d="M56,292 L74,106 Q98,110 124,234 L280,234" fill="none" stroke="${C.red}" stroke-width="2.6" stroke-dasharray="6 4" />
      <text x="150" y="114" fill="${C.red}" font-family="${C.fontMono}" font-size="10.5" font-weight="700">DOL Spike (6–8× I_FL)</text>

      <!-- VFD Soft-Start Ramp Curve (1.2x) -->
      <path d="M56,292 Q108,224 166,222 L280,234" fill="none" stroke="${C.teal}" stroke-width="3.6" class="svg-wire-flow" />
      <text x="180" y="212" fill="${C.teal}" font-family="${C.fontMono}" font-size="10.5" font-weight="700">VFD Soft Start (≤1.2×)</text>

      <!-- Ns Formula Callout -->
      <rect x="44" y="324" width="244" height="24" rx="5" fill="#0F141D" stroke="${C.border}" />
      <text x="166" y="340" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="11" font-weight="700">Ns = 120f / P  (4P: 50Hz=1500 RPM)</text>

      <!-- RIGHT CHART: AFFINITY CUBE LAW (P ∝ f³) -->
      <rect x="328" y="42" width="292" height="316" rx="12" fill="${C.panel}" stroke="${C.border}" stroke-width="1.6" />
      <text x="474" y="66" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="11.5" font-weight="700">AFFINITY LAW: POWER ∝ (SPEED)³</text>

      <!-- Axes -->
      <line x1="368" y1="292" x2="598" y2="292" stroke="${C.muted}" stroke-width="1.8" />
      <line x1="368" y1="90" x2="368" y2="292" stroke="${C.muted}" stroke-width="1.8" />
      <text x="484" y="314" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10">Frequency / Speed (0 → 50 Hz)</text>
      <text x="350" y="190" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10" transform="rotate(-90 350 190)">Power Draw %</text>

      <!-- Damper/Valve Waste Curve (Flat High Power) -->
      <path d="M368,148 Q480,126 588,104" fill="none" stroke="${C.copper}" stroke-width="2.5" stroke-dasharray="6 4" />
      <text x="458" y="114" fill="${C.copper}" font-family="${C.fontMono}" font-size="10" font-weight="700">Fixed 50Hz + Valve</text>

      <!-- VFD Cube Power Curve -->
      <path d="M368,292 C448,290 520,252 588,104" fill="none" stroke="${C.teal}" stroke-width="3.8" class="svg-wire-flow" />

      <!-- 40Hz (80% Speed) Highlight Point -> 51% Power (49% SAVED!) -->
      <line x1="542" y1="112" x2="542" y2="196" stroke="${C.amber}" stroke-width="2.4" marker-start="url(#arrAmber)" marker-end="url(#arrAmber)" />
      <circle cx="542" cy="196" r="6" fill="${C.teal}" stroke="#FFFFFF" stroke-width="2" />
      <rect x="404" y="172" width="128" height="44" rx="7" fill="rgba(45,212,191,0.18)" stroke="${C.teal}" stroke-width="1.6" />
      <text x="468" y="191" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="11" font-weight="700">40Hz = 80% RPM</text>
      <text x="468" y="208" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="11" font-weight="700">Saves 49% Power!</text>

      <!-- Bottom Spec Pill -->
      <rect x="350" y="324" width="248" height="24" rx="5" fill="#0F141D" stroke="${C.border}" />
      <text x="474" y="340" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="11" font-weight="700">0.8³ = 0.512 → ONLY 51% kW USED</text>

      <rect x="20" y="376" width="600" height="30" rx="8" fill="${C.panel}" stroke="${C.copper}" stroke-width="1.4" />
      <circle cx="38" cy="391" r="5" fill="${C.copper}" />
      <text x="54" y="395" fill="${C.text}" font-family="${C.fontMono}" font-size="11.5" font-weight="700">20% SPEED REDUCTION WITH VFD CUTS PUMP/FAN ELECTRICITY BY NEARLY 50%</text>
    `);
  }

  /* ==========================================================================
     17. PLC 3-STEP MILLISECOND SCAN CYCLE (Slide 17)
     ========================================================================== */
  function diagramPlcScan() {
    return svgWrap(`
      <text x="24" y="24" fill="${C.muted}" font-family="${C.fontMono}" font-size="11" font-weight="600">SIEMENS S7-1200 PLC · DETERMINISTIC 3-STEP MILLISECOND SCAN CYCLE</text>

      <!-- Center CPU Cycle Badge -->
      <circle cx="320" cy="204" r="64" fill="#0F141D" stroke="${C.border}" stroke-width="2" />
      <circle cx="320" cy="204" r="56" fill="none" stroke="${C.teal}" stroke-width="2.5" stroke-dasharray="14 10" class="svg-spin-cw" />
      <text x="320" y="196" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="13" font-weight="700">S7-1200</text>
      <text x="320" y="216" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="12" font-weight="700">1–10 ms</text>

      <!-- Curved Connecting Loop Arrows -->
      <path d="M188,128 Q320,66 452,128" fill="none" stroke="${C.teal}" stroke-width="3" class="svg-wire-flow" marker-end="url(#arrTeal)" />
      <path d="M518,224 Q504,316 392,324" fill="none" stroke="${C.copper}" stroke-width="3" class="svg-wire-flow" marker-end="url(#arrCopper)" />
      <path d="M248,324 Q136,316 122,224" fill="none" stroke="${C.amber}" stroke-width="3" class="svg-wire-flow" marker-end="url(#arrAmber)" />

      <!-- STEP 1: INPUT SCAN (%I) -->
      <g class="loop-3a">
        <rect x="26" y="106" width="184" height="114" rx="14" fill="${C.panel}" stroke="${C.teal}" stroke-width="2.4" />
        <text x="118" y="132" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="12" font-weight="700">1. INPUT SCAN (%I)</text>
        <text x="118" y="156" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="11">Read 24V Sensors</text>
        <text x="118" y="176" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10">%I0.0 Start · %I0.1 Stop</text>
        <text x="118" y="196" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10">%I0.2 Proximity Beam</text>
      </g>

      <!-- STEP 2: LADDER LOGIC EXECUTION -->
      <g class="loop-3b">
        <rect x="430" y="106" width="184" height="114" rx="14" fill="${C.panel}" stroke="${C.copper}" stroke-width="2.4" />
        <text x="522" y="132" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="12" font-weight="700">2. LOGIC SOLVE</text>
        <text x="522" y="156" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="11">Execute TIA Ladder</text>
        <text x="522" y="176" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10">Contacts · Coils · %M</text>
        <text x="522" y="196" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10">IEC Timers &amp; CTU %DB</text>
      </g>

      <!-- STEP 3: OUTPUT UPDATE (%Q) -->
      <g class="loop-3c">
        <rect x="220" y="284" width="200" height="78" rx="14" fill="${C.panel}" stroke="${C.amber}" stroke-width="2.4" />
        <text x="320" y="308" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="12" font-weight="700">3. OUTPUT UPDATE (%Q)</text>
        <text x="320" y="330" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="11">Drive Contactors &amp; Lamps</text>
        <text x="320" y="348" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10">%Q0.0 Motor · %Q0.1 Lamp</text>
      </g>

      ${statusFooter([
        { cls: 'badge-3a', color: C.teal, text: 'SCAN 1/3: CPU SNAPSHOTS PHYSICAL 24V FIELD SENSORS INTO %I PROCESS IMAGE' },
        { cls: 'badge-3b', color: C.copper, text: 'SCAN 2/3: CPU EVALUATES LADDER NETWORKS TOP-TO-BOTTOM IN MICROSECONDS' },
        { cls: 'badge-3c', color: C.amber, text: 'SCAN 3/3: CPU WRITES ALL COMPUTED RESULTS TO %Q PHYSICAL OUTPUTS & REPEATS' }
      ])}
    `);
  }

  /* ==========================================================================
     18. S7-1200 CONVEYOR BOX COUNTER & 4-NETWORK CTU %DB1 LADDER (Slide 18)
     ========================================================================== */
  function diagramPlcConveyor() {
    return svgWrap(`
      <text x="24" y="22" fill="${C.muted}" font-family="${C.fontMono}" font-size="11" font-weight="600">SIEMENS S7-1200 CONVEYOR BOX COUNTER · CTU %DB1 (PV=10) &amp; 1Hz LAMP</text>

      <!-- TOP ANIMATED CONVEYOR MIMIC -->
      <rect x="20" y="34" width="600" height="106" rx="10" fill="${C.panel}" stroke="${C.border}" stroke-width="1.5" />
      <!-- Optical Sensor Beam -->
      <rect x="220" y="42" width="24" height="16" rx="3" fill="${C.amber}" />
      <line x1="232" y1="58" x2="232" y2="108" stroke="${C.red}" stroke-width="2" stroke-dasharray="4 3" />
      <text x="252" y="54" fill="${C.amber}" font-family="${C.fontMono}" font-size="9.5" font-weight="700">SENSOR %I0.2</text>

      <!-- Animated Moving Boxes -->
      <g class="svg-box-1">
        <rect x="64" y="76" width="38" height="28" rx="4" fill="${C.copper}" stroke="#FED7AA" stroke-width="1.5" />
        <text x="83" y="94" text-anchor="middle" fill="#FFFFFF" font-family="${C.fontMono}" font-size="9.5" font-weight="700">BOX</text>
      </g>
      <g class="svg-box-2">
        <rect x="64" y="76" width="38" height="28" rx="4" fill="#EA580C" stroke="#FED7AA" stroke-width="1.5" />
        <text x="83" y="94" text-anchor="middle" fill="#FFFFFF" font-family="${C.fontMono}" font-size="9.5" font-weight="700">BOX</text>
      </g>

      <!-- Conveyor Belt & Rollers -->
      <rect x="46" y="106" width="320" height="18" rx="9" fill="#0F141D" stroke="${C.teal}" stroke-width="2" />
      <line x1="60" y1="115" x2="352" y2="115" stroke="${C.teal}" stroke-width="2" class="svg-wire-flow" />
      <circle cx="58" cy="115" r="6" fill="${C.teal}" />
      <circle cx="354" cy="115" r="6" fill="${C.teal}" />
      <text x="206" y="136" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="9.5" font-weight="700">CONVEYOR MOTOR %Q0.0</text>

      <!-- Right Status Panel on Conveyor Mimic: Counter & 1Hz Batch Lamp -->
      <rect x="404" y="48" width="96" height="78" rx="8" fill="#0F141D" stroke="${C.teal}" stroke-width="1.6" />
      <text x="452" y="66" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="9">CTU %DB1</text>
      <text x="452" y="94" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="18" font-weight="700">10/10</text>
      <text x="452" y="114" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="9">PV = 10</text>

      <rect x="514" y="48" width="92" height="78" rx="8" fill="#0F141D" stroke="${C.amber}" stroke-width="1.6" />
      <text x="560" y="66" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="9">%Q0.1 1Hz</text>
      <circle cx="560" cy="94" r="16" fill="${C.amber}" class="svg-blink-1hz" />
      <text x="560" y="120" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="8.5" font-weight="700">BATCH FULL</text>

      <!-- BOTTOM: TIA PORTAL 3-RUNG LADDER LOGIC (Generous spacing >= 58px) -->
      <rect x="20" y="150" width="600" height="218" rx="10" fill="${C.panel}" stroke="${C.border}" stroke-width="1.5" />
      <line x1="46" y1="166" x2="46" y2="354" stroke="${C.teal}" stroke-width="3" />
      <line x1="594" y1="166" x2="594" y2="354" stroke="${C.blue}" stroke-width="3" />

      <!-- NW 1 (y=194): Conveyor Start/Stop Latch -->
      <text x="56" y="176" fill="${C.muted}" font-family="${C.fontMono}" font-size="9.5" font-weight="700">NW1 · BELT LATCH</text>
      <line x1="46" y1="198" x2="594" y2="198" stroke="${C.teal}" stroke-width="2.4" class="svg-wire-flow" />
      <rect x="86" y="185" width="76" height="26" rx="4" fill="${C.bg}" stroke="${C.green}" />
      <text x="124" y="202" text-anchor="middle" fill="${C.green}" font-family="${C.fontMono}" font-size="9.5">| | %I0.0</text>
      <rect x="196" y="185" width="76" height="26" rx="4" fill="${C.bg}" stroke="${C.red}" />
      <text x="234" y="202" text-anchor="middle" fill="${C.red}" font-family="${C.fontMono}" font-size="9.5">|/| %I0.1</text>
      <rect x="306" y="185" width="84" height="26" rx="4" fill="${C.bg}" stroke="${C.amber}" />
      <text x="348" y="202" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="9.5">|/| %M0.1</text>
      <rect x="494" y="185" width="82" height="26" rx="13" fill="${C.bg}" stroke="${C.teal}" stroke-width="2" />
      <text x="535" y="202" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="9.5" font-weight="700">( ) %Q0.0</text>

      <!-- NW 2 (y=266, spacing 68px): CTU %DB1 Counter Block -->
      <text x="56" y="242" fill="${C.muted}" font-family="${C.fontMono}" font-size="9.5" font-weight="700">NW2 · UP COUNTER (CTU %DB1)</text>
      <line x1="46" y1="264" x2="262" y2="264" stroke="${C.copper}" stroke-width="2.4" class="svg-wire-flow" />
      <rect x="86" y="251" width="110" height="26" rx="4" fill="${C.bg}" stroke="${C.copper}" />
      <text x="141" y="268" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="9.5">|P| %I0.2 SENS</text>
      <rect x="262" y="238" width="150" height="54" rx="6" fill="#0F141D" stroke="${C.teal}" stroke-width="2" />
      <text x="337" y="256" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="10.5" font-weight="700">CTU · %DB1</text>
      <text x="337" y="272" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="9.5">PV: 10 · R: %I0.3</text>
      <text x="337" y="286" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="9">CV → HMI_Count</text>
      <line x1="412" y1="264" x2="594" y2="264" stroke="${C.amber}" stroke-width="2.4" class="svg-wire-flow" />
      <rect x="494" y="251" width="82" height="26" rx="13" fill="${C.bg}" stroke="${C.amber}" stroke-width="2" />
      <text x="535" y="268" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="9.5" font-weight="700">( ) %M0.1</text>

      <!-- NW 3 (y=334, spacing 70px): 1Hz Blinking Batch-Full Lamp -->
      <text x="56" y="314" fill="${C.muted}" font-family="${C.fontMono}" font-size="9.5" font-weight="700">NW3 · 1Hz BATCH-FULL BEACON</text>
      <line x1="46" y1="336" x2="594" y2="336" stroke="${C.amber}" stroke-width="2.4" class="svg-wire-flow" />
      <rect x="86" y="323" width="104" height="26" rx="4" fill="${C.bg}" stroke="${C.amber}" />
      <text x="138" y="340" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="9.5">| | %M0.1 FULL</text>
      <rect x="228" y="323" width="132" height="26" rx="4" fill="${C.bg}" stroke="${C.amber}" />
      <text x="294" y="340" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="9.5">| | %M0.5 (1Hz)</text>
      <rect x="494" y="323" width="82" height="26" rx="13" fill="rgba(251,191,36,0.22)" stroke="${C.amber}" stroke-width="2" class="svg-blink-1hz" />
      <text x="535" y="340" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="9.5" font-weight="700">( ) %Q0.1</text>

      <rect x="20" y="378" width="600" height="30" rx="8" fill="${C.panel}" stroke="${C.teal}" stroke-width="1.4" />
      <circle cx="38" cy="393" r="5" fill="${C.teal}" />
      <text x="54" y="397" fill="${C.text}" font-family="${C.fontMono}" font-size="11.5" font-weight="700">AUTO BATCH: 10 BOXES COUNTED → %Q0.0 STOPS BELT → %Q0.1 BLINKS AT 1Hz</text>
    `);
  }

  /* ==========================================================================
     19. WATER TANK HYSTERESIS (20% LOW -> 85% HIGH) + PLC LADDER (Slide 19)
     ========================================================================== */
  function diagramPlcTank() {
    return svgWrap(`
      <text x="24" y="24" fill="${C.muted}" font-family="${C.fontMono}" font-size="11" font-weight="600">AUTOMATED WATER TANK HYSTERESIS CONTROL (20% START ↔ 85% STOP)</text>

      <!-- LEFT: LIVE ANIMATED WATER TANK -->
      <rect x="20" y="42" width="276" height="320" rx="12" fill="${C.panel}" stroke="${C.border}" stroke-width="1.6" />
      <text x="158" y="64" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="11.5" font-weight="700">OVERHEAD TANK LEVEL</text>

      <!-- Tank Outer Shell -->
      <rect x="66" y="84" width="144" height="218" rx="10" fill="#0B111C" stroke="${C.muted}" stroke-width="2.4" />
      <!-- Animated Rising/Falling Water -->
      <rect x="70" y="90" width="136" height="208" rx="6" fill="rgba(45,212,191,0.34)" stroke="${C.teal}" stroke-width="2" class="svg-water-fill" />

      <!-- 85% High Sensor Marker -->
      <line x1="60" y1="120" x2="222" y2="120" stroke="${C.teal}" stroke-width="2" stroke-dasharray="5 4" />
      <rect x="222" y="108" width="64" height="24" rx="5" fill="#0F141D" stroke="${C.teal}" />
      <text x="254" y="124" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="10" font-weight="700">85% HI</text>

      <!-- 20% Low Sensor Marker -->
      <line x1="60" y1="256" x2="222" y2="256" stroke="${C.copper}" stroke-width="2" stroke-dasharray="5 4" />
      <rect x="222" y="244" width="64" height="24" rx="5" fill="#0F141D" stroke="${C.copper}" />
      <text x="254" y="260" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="10" font-weight="700">20% LO</text>

      <!-- Safe Hysteresis Deadband Bracket -->
      <text x="138" y="192" text-anchor="middle" fill="#FFFFFF" font-family="${C.fontMono}" font-size="11" font-weight="700">HYSTERESIS</text>
      <text x="138" y="209" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="10">65% BAND</text>

      <!-- Pump Indicator Below Tank -->
      <g class="badge-2a">
        <rect x="52" y="316" width="212" height="32" rx="8" fill="rgba(45,212,191,0.2)" stroke="${C.teal}" stroke-width="1.8" />
        <text x="158" y="336" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="11" font-weight="700">PUMP %Q0.2: FILLING ↑</text>
      </g>
      <g class="badge-2b">
        <rect x="52" y="316" width="212" height="32" rx="8" fill="#0F141D" stroke="${C.muted}" stroke-width="1.6" />
        <text x="158" y="336" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="11" font-weight="700">PUMP %Q0.2: IDLE (DRAIN ↓)</text>
      </g>

      <!-- RIGHT: HYSTERESIS PLC LADDER + TRAFFIC TON SUMMARY -->
      <rect x="312" y="42" width="308" height="202" rx="12" fill="${C.panel}" stroke="${C.border}" stroke-width="1.6" />
      <text x="466" y="64" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="11" font-weight="700">S7-1200 HYSTERESIS LATCH RUNG</text>

      <line x1="332" y1="84" x2="332" y2="220" stroke="${C.copper}" stroke-width="3" />
      <line x1="600" y1="84" x2="600" y2="220" stroke="${C.blue}" stroke-width="3" />

      <!-- Main Latch Line -->
      <line x1="332" y1="126" x2="600" y2="126" stroke="${C.wireDim}" stroke-width="2.4" />
      <path d="M352,126 V188 H446 V126" fill="none" stroke="${C.wireDim}" stroke-width="2.2" />

      <g class="loop-2a">
        <line x1="332" y1="126" x2="600" y2="126" stroke="${C.teal}" stroke-width="3.2" class="svg-wire-flow" />
        <path d="M352,126 V188 H446 V126" fill="none" stroke="${C.teal}" stroke-width="2.6" class="svg-wire-flow" />
      </g>

      <rect x="364" y="112" width="70" height="28" rx="4" fill="${C.bg}" stroke="${C.copper}" />
      <text x="399" y="130" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="9.5">| | %I0.4</text>
      <text x="399" y="104" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="8.5">LOW ≤20%</text>

      <rect x="364" y="174" width="70" height="28" rx="4" fill="${C.bg}" stroke="${C.teal}" />
      <text x="399" y="192" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="9.5">| | %Q0.2</text>

      <rect x="462" y="112" width="66" height="28" rx="4" fill="${C.bg}" stroke="${C.red}" />
      <text x="495" y="130" text-anchor="middle" fill="${C.red}" font-family="${C.fontMono}" font-size="9.5">|/| %I0.5</text>
      <text x="495" y="104" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="8.5">HI ≥85%</text>

      <circle cx="566" cy="126" r="20" fill="${C.bg}" stroke="${C.teal}" stroke-width="2.2" />
      <text x="566" y="130" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="9.5" font-weight="700">%Q0.2</text>

      <!-- Bottom Right: S7-1200 IEC TON Traffic Block -->
      <rect x="312" y="258" width="308" height="104" rx="12" fill="#0F141D" stroke="${C.border}" stroke-width="1.5" />
      <text x="466" y="280" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="11" font-weight="700">S7-1200 IEC TON TRAFFIC SEQUENCE</text>
      <rect x="328" y="296" width="84" height="48" rx="7" fill="rgba(74,222,128,0.16)" stroke="${C.green}" />
      <text x="370" y="316" text-anchor="middle" fill="${C.green}" font-family="${C.fontMono}" font-size="10" font-weight="700">TON_1</text>
      <text x="370" y="334" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="9">GREEN 10s</text>

      <rect x="424" y="296" width="84" height="48" rx="7" fill="rgba(251,191,36,0.16)" stroke="${C.amber}" />
      <text x="466" y="316" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="10" font-weight="700">TON_2</text>
      <text x="466" y="334" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="9">YEL 3s</text>

      <rect x="520" y="296" width="84" height="48" rx="7" fill="rgba(248,113,113,0.16)" stroke="${C.red}" />
      <text x="562" y="316" text-anchor="middle" fill="${C.red}" font-family="${C.fontMono}" font-size="10" font-weight="700">TON_3</text>
      <text x="562" y="334" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="9">RED 10s</text>

      ${statusFooter([
        { cls: 'badge-2a', color: C.teal, text: 'FILL PHASE: LEVEL HIT 20% → PUMP %Q0.2 LATCHES ON UNTIL WATER REACHES 85%' },
        { cls: 'badge-2b', color: C.amber, text: 'REST PHASE: 85% HIGH CUTS %Q0.2 → ZERO MOTOR CHATTER UNTIL NEXT 20% DROP' }
      ])}
    `);
  }

  /* ==========================================================================
     20. HMI SCADA & PROFINET INDUSTRIAL PYRAMID (Slide 20)
     ========================================================================== */
  function diagramHmiScada() {
    return svgWrap(`
      <text x="24" y="24" fill="${C.muted}" font-family="${C.fontMono}" font-size="11" font-weight="600">PROFINET INDUSTRIAL AUTOMATION ARCHITECTURE · HMI ↔ PLC ↔ FIELD</text>

      <!-- TOP LEVEL: KTP700 TOUCH HMI SCADA -->
      <rect x="136" y="42" width="368" height="94" rx="14" fill="${C.panel}" stroke="${C.teal}" stroke-width="2" class="svg-coil-glow" />
      <text x="320" y="64" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="12" font-weight="700">SIEMENS KTP700 TOUCH HMI / SCADA</text>
      <!-- Mini Live Mimic Tiles inside HMI -->
      <rect x="156" y="76" width="102" height="46" rx="6" fill="#0F141D" stroke="${C.border}" />
      <text x="207" y="96" text-anchor="middle" fill="${C.green}" font-family="${C.fontMono}" font-size="10" font-weight="700">TANK: 74%</text>
      <text x="207" y="112" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="9">PUMP AUTO</text>

      <rect x="269" y="76" width="102" height="46" rx="6" fill="#0F141D" stroke="${C.border}" />
      <text x="320" y="96" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="10" font-weight="700">VFD: 42.5Hz</text>
      <text x="320" y="112" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="9">1275 RPM</text>

      <rect x="382" y="76" width="102" height="46" rx="6" fill="#0F141D" stroke="${C.border}" />
      <text x="433" y="96" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="10" font-weight="700">BOXES: 08</text>
      <text x="433" y="112" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="9">0 ALARMS</text>

      <!-- PROFINET GREEN ETHERNET BUS -->
      <line x1="320" y1="136" x2="320" y2="178" stroke="${C.green}" stroke-width="4" class="svg-wire-flow" />
      <rect x="218" y="148" width="204" height="22" rx="11" fill="#0F141D" stroke="${C.green}" stroke-width="1.5" />
      <text x="320" y="163" text-anchor="middle" fill="${C.green}" font-family="${C.fontMono}" font-size="10" font-weight="700">PROFINET INDUSTRIAL ETHERNET</text>

      <!-- MIDDLE LEVEL: SIEMENS S7-1200 PLC -->
      <rect x="190" y="182" width="260" height="66" rx="12" fill="${C.panel}" stroke="${C.copper}" stroke-width="2" />
      <text x="320" y="208" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="13" font-weight="700">SIEMENS S7-1200 CPU 1214C</text>
      <text x="320" y="230" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="10.5">TIA Portal V17 · Digital/Analog I/O</text>

      <!-- Downlinks to Field Layer -->
      <path d="M240,248 V276 H104 V294" fill="none" stroke="${C.teal}" stroke-width="2.8" class="svg-wire-flow" />
      <line x1="320" y1="248" x2="320" y2="294" stroke="${C.amber}" stroke-width="2.8" class="svg-wire-flow" />
      <path d="M400,248 V276 H536 V294" fill="none" stroke="${C.copper}" stroke-width="2.8" class="svg-wire-flow" />

      <!-- BOTTOM FIELD LAYER: 3 DEVICES -->
      <rect x="24" y="294" width="168" height="66" rx="10" fill="${C.panel}" stroke="${C.teal}" stroke-width="1.6" />
      <text x="108" y="319" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="11.5" font-weight="700">FIELD SENSORS</text>
      <text x="108" y="340" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10">NPN · Float · E-Stop</text>

      <rect x="236" y="294" width="168" height="66" rx="10" fill="${C.panel}" stroke="${C.amber}" stroke-width="1.6" />
      <text x="320" y="319" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="11.5" font-weight="700">VFD + 3Φ MOTOR</text>
      <text x="320" y="340" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10">Variable Speed Drive</text>

      <rect x="448" y="294" width="168" height="66" rx="10" fill="${C.panel}" stroke="${C.copper}" stroke-width="1.6" />
      <text x="532" y="319" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="11.5" font-weight="700">CONTACTOR / ATS</text>
      <text x="532" y="340" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10">Relays · Star-Delta</text>

      <rect x="20" y="378" width="600" height="30" rx="8" fill="${C.panel}" stroke="${C.green}" stroke-width="1.4" />
      <circle cx="38" cy="393" r="5" fill="${C.green}" />
      <text x="54" y="397" fill="${C.text}" font-family="${C.fontMono}" font-size="11.5" font-weight="700">UNIFIED FACTORY CONTROL: ONE PROFINET CABLE LINKS HMI, PLC &amp; DRIVES</text>
    `);
  }

  /* ==========================================================================
     21. FUTURE PROJECT ARCHITECTURE FLOWCHART (Slide 21 / Deck Slide 32)
     ========================================================================== */
  function diagramProjectArch() {
    return svgWrap(`
      <text x="24" y="24" fill="${C.muted}" font-family="${C.fontMono}" font-size="11" font-weight="600">SMART SOLAR-GRID HYBRID ATS + IOT PLC &amp; VFD ENERGY ARCHITECTURE</text>

      <!-- TOP: 3 ENERGY SOURCES -->
      <rect x="26" y="44" width="176" height="66" rx="10" fill="${C.panel}" stroke="${C.amber}" stroke-width="1.8" />
      <text x="114" y="69" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="11.5" font-weight="700">1. ROOF SOLAR PV</text>
      <text x="114" y="90" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10">Hybrid Inverter (Priority 1)</text>

      <rect x="232" y="44" width="176" height="66" rx="10" fill="${C.panel}" stroke="${C.teal}" stroke-width="1.8" />
      <text x="320" y="69" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="11.5" font-weight="700">2. UTILITY GRID</text>
      <text x="320" y="90" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10">400V 3Φ Mains (Priority 2)</text>

      <rect x="438" y="44" width="176" height="66" rx="10" fill="${C.panel}" stroke="${C.copper}" stroke-width="1.8" />
      <text x="526" y="69" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="11.5" font-weight="700">3. GENERATOR</text>
      <text x="526" y="90" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10">Auto-Crank Backup (P3)</text>

      <!-- Converging Flows to Smart 3-Source ATS -->
      <path d="M114,110 V134 H260 V154" fill="none" stroke="${C.amber}" stroke-width="2.6" class="svg-wire-flow" />
      <line x1="320" y1="110" x2="320" y2="154" stroke="${C.teal}" stroke-width="2.6" class="svg-wire-flow" />
      <path d="M526,110 V134 H380 V154" fill="none" stroke="${C.copper}" stroke-width="2.6" class="svg-wire-flow" />

      <!-- MIDDLE: SMART 3-SOURCE INTERLOCKED ATS + S7-1200 MASTER BRAIN -->
      <rect x="136" y="156" width="368" height="78" rx="12" fill="${C.panel}" stroke="${C.teal}" stroke-width="2.2" class="svg-coil-glow" />
      <text x="320" y="182" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="12.5" font-weight="700">SIEMENS S7-1200 + 3-SOURCE SMART ATS</text>
      <text x="320" y="203" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="10.5">Voltage/kWh Sensing · Zero-Backfeed Interlocks · Auto Load Shedding</text>
      <text x="320" y="222" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="9.5">MCB + 30mA RCCB Protection Bank Integrated</text>

      <!-- Outputs to VFD Motors, KTP HMI, and IoT Cloud -->
      <path d="M220,234 V266 H114 V288" fill="none" stroke="${C.copper}" stroke-width="2.8" class="svg-wire-flow" />
      <line x1="320" y1="234" x2="320" y2="288" stroke="${C.teal}" stroke-width="2.8" class="svg-wire-flow" />
      <path d="M420,234 V266 H526 V288" fill="none" stroke="${C.blue}" stroke-width="2.8" class="svg-wire-flow" />

      <rect x="26" y="288" width="176" height="72" rx="10" fill="${C.panel}" stroke="${C.copper}" stroke-width="1.8" />
      <text x="114" y="313" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="11.5" font-weight="700">SMART VFD MOTORS</text>
      <text x="114" y="333" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="10">Dynamic Hz Scaling</text>
      <text x="114" y="350" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="9.5">38% kWh Saved</text>

      <rect x="232" y="288" width="176" height="72" rx="10" fill="${C.panel}" stroke="${C.teal}" stroke-width="1.8" />
      <text x="320" y="313" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="11.5" font-weight="700">KTP700 LOCAL HMI</text>
      <text x="320" y="333" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="10">Live Source &amp; Cost</text>
      <text x="320" y="350" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="9.5">Manual Override</text>

      <rect x="438" y="288" width="176" height="72" rx="10" fill="${C.panel}" stroke="${C.blue}" stroke-width="1.8" />
      <text x="526" y="313" text-anchor="middle" fill="${C.blue}" font-family="${C.fontMono}" font-size="11.5" font-weight="700">IOT MQTT CLOUD</text>
      <text x="526" y="333" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="10">Phone kWh &amp; Faults</text>
      <text x="526" y="350" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="9.5">24/7 Remote View</text>

      <rect x="20" y="378" width="600" height="30" rx="8" fill="${C.panel}" stroke="${C.amber}" stroke-width="1.4" />
      <circle cx="38" cy="393" r="5" fill="${C.amber}" />
      <text x="54" y="397" fill="${C.text}" font-family="${C.fontMono}" font-size="11.5" font-weight="700">ALL 5 ATTACHMENT MODULES UNIFIED: SAFETY + MOTORS + ATS + VFD + PLC/HMI</text>
    `);
  }

  /* ==========================================================================
     22. LIVE AUTOMATED PROCESS LOOP: SOLAR → GRID → GENERATOR (Slide 22 / 33)
     ========================================================================== */
  function diagramProjectProcess() {
    return svgWrap(`
      <text x="24" y="24" fill="${C.muted}" font-family="${C.fontMono}" font-size="11" font-weight="600">AUTONOMOUS 3-TIER ENERGY FAILOVER &amp; VFD ECO-SCALING LOOP</text>

      <!-- Source 1: Solar Priority -->
      <g class="loop-3a">
        <rect x="26" y="48" width="176" height="106" rx="12" fill="rgba(251,191,36,0.18)" stroke="${C.amber}" stroke-width="2.4" />
        <text x="114" y="76" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="13" font-weight="700">☀ SOLAR PRIORITY</text>
        <text x="114" y="100" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="11">PV Supply: 100%</text>
        <text x="114" y="120" text-anchor="middle" fill="${C.green}" font-family="${C.fontMono}" font-size="10.5" font-weight="700">● ACTIVE · FREE ENERGY</text>
        <path d="M114,154 V212 H320 V244" fill="none" stroke="${C.amber}" stroke-width="4" class="svg-wire-flow" />
      </g>

      <!-- Source 2: Grid Backup -->
      <g class="loop-3b">
        <rect x="232" y="48" width="176" height="106" rx="12" fill="rgba(45,212,191,0.18)" stroke="${C.teal}" stroke-width="2.4" />
        <text x="320" y="76" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="13" font-weight="700">⚡ GRID BACKUP</text>
        <text x="320" y="100" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="11">Solar Low / Night</text>
        <text x="320" y="120" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="10.5" font-weight="700">● SEAMLESS ATS ACTIVE</text>
        <line x1="320" y1="154" x2="320" y2="244" stroke="${C.teal}" stroke-width="4" class="svg-wire-flow" />
      </g>

      <!-- Source 3: Generator Eco Mode -->
      <g class="loop-3c">
        <rect x="438" y="48" width="176" height="106" rx="12" fill="rgba(249,115,22,0.2)" stroke="${C.copper}" stroke-width="2.4" />
        <text x="526" y="76" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="13" font-weight="700">⚙ GEN ECO-MODE</text>
        <text x="526" y="100" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="11">Grid Outage Detected</text>
        <text x="526" y="120" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="10.5" font-weight="700">● ACTIVE + VFD 38Hz</text>
        <path d="M526,154 V212 H320 V244" fill="none" stroke="${C.copper}" stroke-width="4" class="svg-wire-flow" />
      </g>

      <!-- Dimmed Base Frames so all 3 stay readable when inactive -->
      <rect x="26" y="48" width="176" height="106" rx="12" fill="none" stroke="${C.border}" stroke-width="1.2" />
      <rect x="232" y="48" width="176" height="106" rx="12" fill="none" stroke="${C.border}" stroke-width="1.2" />
      <rect x="438" y="48" width="176" height="106" rx="12" fill="none" stroke="${C.border}" stroke-width="1.2" />

      <!-- BOTTOM SMART PLANT LOAD + DYNAMIC VFD STATUS -->
      <rect x="64" y="246" width="512" height="114" rx="14" fill="${C.panel}" stroke="${C.border}" stroke-width="1.8" />
      <text x="320" y="272" text-anchor="middle" fill="${C.text}" font-family="${C.fontMono}" font-size="13" font-weight="700">S7-1200 PLANT LOAD &amp; VFD OPTIMIZER BUS</text>

      <!-- Live Telemetry Readouts synced with 3 Modes -->
      <g class="badge-3a">
        <rect x="92" y="288" width="214" height="54" rx="8" fill="#0F141D" stroke="${C.amber}" />
        <text x="199" y="311" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="12" font-weight="700">VFD SPEED: 50.0 Hz</text>
        <text x="199" y="330" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10">Full Production · Zero Bill</text>

        <rect x="334" y="288" width="214" height="54" rx="8" fill="#0F141D" stroke="${C.green}" />
        <text x="441" y="311" text-anchor="middle" fill="${C.green}" font-family="${C.fontMono}" font-size="12" font-weight="700">FUEL BURN: 0.0 L/hr</text>
        <text x="441" y="330" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10">Carbon-Free Daytime Run</text>
      </g>

      <g class="badge-3b">
        <rect x="92" y="288" width="214" height="54" rx="8" fill="#0F141D" stroke="${C.teal}" />
        <text x="199" y="311" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="12" font-weight="700">VFD SPEED: 44.0 Hz</text>
        <text x="199" y="330" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10">Demand-Matched · -32% kW</text>

        <rect x="334" y="288" width="214" height="54" rx="8" fill="#0F141D" stroke="${C.teal}" />
        <text x="441" y="311" text-anchor="middle" fill="${C.teal}" font-family="${C.fontMono}" font-size="12" font-weight="700">ATS TRANSFER: &lt;0.5s</text>
        <text x="441" y="330" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10">Zero Production Interruption</text>
      </g>

      <g class="badge-3c">
        <rect x="92" y="288" width="214" height="54" rx="8" fill="#0F141D" stroke="${C.copper}" />
        <text x="199" y="311" text-anchor="middle" fill="${C.copper}" font-family="${C.fontMono}" font-size="12" font-weight="700">VFD ECO: 38.0 Hz</text>
        <text x="199" y="330" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10">PLC Auto-Throttles Pumps</text>

        <rect x="334" y="288" width="214" height="54" rx="8" fill="#0F141D" stroke="${C.amber}" />
        <text x="441" y="311" text-anchor="middle" fill="${C.amber}" font-family="${C.fontMono}" font-size="12" font-weight="700">DIESEL SAVED: 42%</text>
        <text x="441" y="330" text-anchor="middle" fill="${C.muted}" font-family="${C.fontMono}" font-size="10">IoT Alert Sent to Engineer</text>
      </g>

      ${statusFooter([
        { cls: 'badge-3a', color: C.amber, text: 'STAGE 1/3 (DAY): SOLAR PV PRIORITY POWERS PLANT AT FULL 50Hz · ZERO BILL' },
        { cls: 'badge-3b', color: C.teal, text: 'STAGE 2/3 (NIGHT): ATS SWITCHES TO UTILITY GRID · VFD MATCHES DEMAND' },
        { cls: 'badge-3c', color: C.copper, text: 'STAGE 3/3 (OUTAGE): GENERATOR ACTIVE · PLC SCALES VFD TO 38Hz SAVING 42% FUEL' }
      ])}
    `);
  }

  /* Registry lookup */
  const REGISTRY = {
    'safety-loto': diagramSafetyLoto,
    'single-phase': diagramSinglePhase,
    'mcb-rccb': diagramMcbRccb,
    'staircase': diagramStaircase,
    'motor-terminals': diagramMotorTerminals,
    'dol-starter': diagramDolStarter,
    'fwd-rev': diagramFwdRev,
    'star-delta': diagramStarDelta,
    'relay-hold': diagramRelayHold,
    'priority-relay': diagramPriorityRelay,
    'ats-system': diagramAtsSystem,
    'one-pb-estop': diagramOnePbEstop,
    'timer-14pin': diagramTimer14Pin,
    'traffic-counter': diagramTrafficCounter,
    'vfd-arch': diagramVfdArch,
    'vfd-energy': diagramVfdEnergy,
    'plc-scan': diagramPlcScan,
    'plc-conveyor': diagramPlcConveyor,
    'plc-tank': diagramPlcTank,
    'hmi-scada': diagramHmiScada,
    'project-arch': diagramProjectArch,
    'project-process': diagramProjectProcess
  };

  window.DECK_APP.renderDiagramSvg = function (diagramId) {
    const fn = REGISTRY[diagramId];
    return fn ? fn() : '';
  };
})();

