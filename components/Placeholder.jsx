// Construction-themed SVG illustration generator
const PH_SVGS = {
  hero: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" width="100%" height="100%">
      <defs>
        <linearGradient id="hBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#3D3228"/><stop offset="50%" stop-color="#4A3C2F"/><stop offset="100%" stop-color="#2E2520"/>
        </linearGradient>
        <linearGradient id="hWin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#F5C518" stop-opacity="0.3"/><stop offset="100%" stop-color="#D4A017" stop-opacity="0.05"/>
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#hBg)"/>
      <!-- Window with warm light -->
      <rect x="220" y="30" width="150" height="120" rx="2" fill="url(#hWin)" stroke="#5A4A3A" stroke-width="3"/>
      <line x1="295" y1="30" x2="295" y2="150" stroke="#5A4A3A" stroke-width="2"/>
      <line x1="220" y1="90" x2="370" y2="90" stroke="#5A4A3A" stroke-width="2"/>
      <!-- Light rays from window -->
      <polygon points="220,150 120,500 280,500 370,150" fill="#F5C518" opacity="0.04"/>
      <polygon points="250,150 200,500 350,500 310,150" fill="#F5C518" opacity="0.03"/>
      <!-- Subfloor -->
      <rect x="0" y="350" width="400" height="150" fill="#2A2218" opacity="0.5"/>
      <line x1="0" y1="350" x2="400" y2="350" stroke="#3D3228" stroke-width="2"/>
      <!-- Workbench/island -->
      <rect x="60" y="310" width="280" height="14" rx="1" fill="#6B5540"/>
      <rect x="60" y="310" width="280" height="4" fill="#7D6348"/>
      <rect x="80" y="324" width="12" height="76" fill="#5A4835"/>
      <rect x="308" y="324" width="12" height="76" fill="#5A4835"/>
      <!-- Cross braces on workbench -->
      <line x1="92" y1="324" x2="308" y2="400" stroke="#5A4835" stroke-width="4"/>
      <line x1="308" y1="324" x2="92" y2="400" stroke="#5A4835" stroke-width="4"/>
      <!-- Lumber on bench -->
      <rect x="90" y="280" width="220" height="10" rx="1" fill="#8B7355" transform="rotate(-2, 200, 285)"/>
      <rect x="100" y="270" width="200" height="8" rx="1" fill="#7D6348" transform="rotate(1, 200, 274)"/>
      <!-- Measuring tape on bench -->
      <rect x="260" y="300" width="28" height="28" rx="3" fill="#F5C518"/>
      <rect x="264" y="304" width="20" height="20" rx="1" fill="#E0B000"/>
      <line x1="274" y1="304" x2="274" y2="324" stroke="#333" stroke-width="0.5"/>
      <line x1="264" y1="314" x2="284" y2="314" stroke="#333" stroke-width="0.5"/>
      <!-- Hammer -->
      <rect x="310" y="280" width="6" height="40" rx="2" fill="#8B7355" transform="rotate(15, 313, 300)"/>
      <rect x="304" y="276" width="18" height="10" rx="1" fill="#666" transform="rotate(15, 313, 281)"/>
      <!-- Carpenter silhouette -->
      <ellipse cx="170" cy="230" rx="18" ry="22" fill="#2A2218"/>
      <rect x="152" y="250" width="36" height="50" rx="6" fill="#3D3228"/>
      <!-- Arms reaching to bench -->
      <path d="M155,270 Q130,290 100,300" stroke="#3D3228" stroke-width="14" fill="none" stroke-linecap="round"/>
      <path d="M185,270 Q210,285 230,295" stroke="#3D3228" stroke-width="14" fill="none" stroke-linecap="round"/>
      <!-- Legs -->
      <rect x="158" y="298" width="14" height="55" rx="4" fill="#2A2218"/>
      <rect x="178" y="298" width="14" height="55" rx="4" fill="#2A2218"/>
      <!-- Hard hat -->
      <path d="M150,218 Q170,195 190,218" fill="#F5C518" stroke="#E0B000" stroke-width="1"/>
      <rect x="145" y="216" width="50" height="4" rx="2" fill="#F5C518"/>
      <!-- Wood shavings on floor -->
      <path d="M50,420 Q55,415 60,420 Q65,425 70,420" stroke="#7D6348" stroke-width="1" fill="none" opacity="0.4"/>
      <path d="M80,440 Q85,435 90,440 Q95,445 100,440" stroke="#7D6348" stroke-width="1" fill="none" opacity="0.3"/>
      <path d="M120,430 Q125,425 130,430 Q135,435 140,430" stroke="#7D6348" stroke-width="1" fill="none" opacity="0.35"/>
      <!-- Dust particles in light -->
      <circle cx="200" cy="250" r="1" fill="#F5C518" opacity="0.15"/>
      <circle cx="240" cy="280" r="0.8" fill="#F5C518" opacity="0.1"/>
      <circle cx="260" cy="230" r="1.2" fill="#F5C518" opacity="0.12"/>
      <circle cx="180" cy="310" r="0.6" fill="#F5C518" opacity="0.08"/>
    </svg>`,

  kitchen: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="100%" height="100%">
      <defs>
        <linearGradient id="kWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#E8E0D4"/><stop offset="100%" stop-color="#D8D0C4"/>
        </linearGradient>
        <linearGradient id="kFloor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#C4A882"/><stop offset="100%" stop-color="#B89870"/>
        </linearGradient>
        <linearGradient id="kCounter" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#4A4A4A"/><stop offset="100%" stop-color="#3A3A3A"/>
        </linearGradient>
      </defs>
      <!-- Wall -->
      <rect width="400" height="190" fill="url(#kWall)"/>
      <!-- Floor -->
      <rect y="190" width="400" height="110" fill="url(#kFloor)"/>
      <!-- Floor planks -->
      <line x1="0" y1="217" x2="400" y2="217" stroke="#B09060" stroke-width="0.5" opacity="0.3"/>
      <line x1="0" y1="244" x2="400" y2="244" stroke="#B09060" stroke-width="0.5" opacity="0.3"/>
      <line x1="0" y1="271" x2="400" y2="271" stroke="#B09060" stroke-width="0.5" opacity="0.3"/>
      <!-- Backsplash -->
      <rect x="0" y="100" width="400" height="30" fill="#D4CCC0" opacity="0.5"/>
      <line x1="50" y1="100" x2="50" y2="130" stroke="#C8C0B4" stroke-width="0.5"/>
      <line x1="100" y1="100" x2="100" y2="130" stroke="#C8C0B4" stroke-width="0.5"/>
      <line x1="150" y1="100" x2="150" y2="130" stroke="#C8C0B4" stroke-width="0.5"/>
      <line x1="200" y1="100" x2="200" y2="130" stroke="#C8C0B4" stroke-width="0.5"/>
      <line x1="250" y1="100" x2="250" y2="130" stroke="#C8C0B4" stroke-width="0.5"/>
      <line x1="300" y1="100" x2="300" y2="130" stroke="#C8C0B4" stroke-width="0.5"/>
      <line x1="350" y1="100" x2="350" y2="130" stroke="#C8C0B4" stroke-width="0.5"/>
      <!-- Upper cabinets -->
      <rect x="20" y="20" width="80" height="70" rx="2" fill="#5A4835" stroke="#4A3825" stroke-width="1"/>
      <rect x="85" y="20" width="80" height="70" rx="2" fill="#5A4835" stroke="#4A3825" stroke-width="1"/>
      <rect x="150" y="20" width="80" height="70" rx="2" fill="#5A4835" stroke="#4A3825" stroke-width="1"/>
      <!-- Cabinet handles -->
      <line x1="55" y1="55" x2="65" y2="55" stroke="#C4A882" stroke-width="2" stroke-linecap="round"/>
      <line x1="120" y1="55" x2="130" y2="55" stroke="#C4A882" stroke-width="2" stroke-linecap="round"/>
      <line x1="185" y1="55" x2="195" y2="55" stroke="#C4A882" stroke-width="2" stroke-linecap="round"/>
      <!-- Window between cabinets -->
      <rect x="240" y="20" width="140" height="70" rx="2" fill="#A8D0E0" opacity="0.6" stroke="#4A3825" stroke-width="2"/>
      <line x1="310" y1="20" x2="310" y2="90" stroke="#4A3825" stroke-width="1.5"/>
      <line x1="240" y1="55" x2="380" y2="55" stroke="#4A3825" stroke-width="1.5"/>
      <!-- Lower cabinets -->
      <rect x="20" y="130" width="360" height="60" rx="1" fill="#4A3825"/>
      <rect x="20" y="130" width="80" height="3" fill="#5A4835"/>
      <rect x="105" y="130" width="80" height="3" fill="#5A4835"/>
      <rect x="190" y="130" width="80" height="3" fill="#5A4835"/>
      <rect x="275" y="130" width="105" height="3" fill="#5A4835"/>
      <!-- Countertop -->
      <rect x="15" y="126" width="370" height="8" rx="1" fill="url(#kCounter)"/>
      <!-- Sink -->
      <rect x="200" y="120" width="60" height="10" rx="2" fill="#555" stroke="#666" stroke-width="0.5"/>
      <!-- Faucet -->
      <rect x="228" y="105" width="4" height="18" rx="2" fill="#C0A060"/>
      <path d="M230,105 Q230,95 240,95 L248,95" stroke="#C0A060" stroke-width="3" fill="none" stroke-linecap="round"/>
      <!-- Island -->
      <rect x="80" y="170" width="240" height="10" rx="1" fill="#6B5540"/>
      <rect x="80" y="170" width="240" height="3" fill="#7D6348"/>
      <rect x="95" y="180" width="10" height="50" fill="#5A4835"/>
      <rect x="295" y="180" width="10" height="50" fill="#5A4835"/>
      <!-- Island seating stools -->
      <ellipse cx="140" cy="195" rx="12" ry="4" fill="#8B7355"/>
      <line x1="134" y1="198" x2="132" y2="220" stroke="#6B5540" stroke-width="2"/>
      <line x1="146" y1="198" x2="148" y2="220" stroke="#6B5540" stroke-width="2"/>
      <ellipse cx="200" cy="195" rx="12" ry="4" fill="#8B7355"/>
      <line x1="194" y1="198" x2="192" y2="220" stroke="#6B5540" stroke-width="2"/>
      <line x1="206" y1="198" x2="208" y2="220" stroke="#6B5540" stroke-width="2"/>
      <ellipse cx="260" cy="195" rx="12" ry="4" fill="#8B7355"/>
      <line x1="254" y1="198" x2="252" y2="220" stroke="#6B5540" stroke-width="2"/>
      <line x1="266" y1="198" x2="268" y2="220" stroke="#6B5540" stroke-width="2"/>
      <!-- Pendant lights -->
      <line x1="140" y1="0" x2="140" y2="130" stroke="#333" stroke-width="0.5"/>
      <path d="M134,130 L146,130 L144,140 L136,140 Z" fill="#F5C518" opacity="0.8"/>
      <line x1="200" y1="0" x2="200" y2="130" stroke="#333" stroke-width="0.5"/>
      <path d="M194,130 L206,130 L204,140 L196,140 Z" fill="#F5C518" opacity="0.8"/>
      <line x1="260" y1="0" x2="260" y2="130" stroke="#333" stroke-width="0.5"/>
      <path d="M254,130 L266,130 L264,140 L256,140 Z" fill="#F5C518" opacity="0.8"/>
    </svg>`,

  "kitchen-walnut": `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="100%" height="100%">
      <defs>
        <linearGradient id="wkWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#F0E8DC"/><stop offset="100%" stop-color="#E0D8CC"/>
        </linearGradient>
        <linearGradient id="wkFloor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#8B7355"/><stop offset="100%" stop-color="#7D6348"/>
        </linearGradient>
      </defs>
      <rect width="400" height="180" fill="url(#wkWall)"/>
      <rect y="180" width="400" height="120" fill="url(#wkFloor)"/>
      <!-- Subway tile backsplash -->
      <rect x="0" y="95" width="400" height="40" fill="#E8E0D4"/>
      <g opacity="0.3">
        <line x1="0" y1="109" x2="400" y2="109" stroke="#D0C8BC" stroke-width="0.5"/>
        <line x1="0" y1="123" x2="400" y2="123" stroke="#D0C8BC" stroke-width="0.5"/>
        <line x1="50" y1="95" x2="50" y2="109" stroke="#D0C8BC" stroke-width="0.5"/>
        <line x1="100" y1="109" x2="100" y2="123" stroke="#D0C8BC" stroke-width="0.5"/>
        <line x1="150" y1="95" x2="150" y2="109" stroke="#D0C8BC" stroke-width="0.5"/>
        <line x1="200" y1="109" x2="200" y2="123" stroke="#D0C8BC" stroke-width="0.5"/>
        <line x1="250" y1="95" x2="250" y2="109" stroke="#D0C8BC" stroke-width="0.5"/>
        <line x1="300" y1="109" x2="300" y2="123" stroke="#D0C8BC" stroke-width="0.5"/>
        <line x1="350" y1="95" x2="350" y2="109" stroke="#D0C8BC" stroke-width="0.5"/>
      </g>
      <!-- Walnut upper cabinets -->
      <rect x="30" y="15" width="70" height="75" rx="2" fill="#5C4033" stroke="#4A3228" stroke-width="1"/>
      <rect x="105" y="15" width="70" height="75" rx="2" fill="#5C4033" stroke="#4A3228" stroke-width="1"/>
      <rect x="180" y="15" width="70" height="75" rx="2" fill="#5C4033" stroke="#4A3228" stroke-width="1"/>
      <!-- Glass-front cabinet -->
      <rect x="260" y="15" width="110" height="75" rx="2" fill="#4A3825"/>
      <rect x="265" y="20" width="50" height="30" rx="1" fill="#D4C8B8" opacity="0.4"/>
      <rect x="325" y="20" width="40" height="30" rx="1" fill="#D4C8B8" opacity="0.4"/>
      <rect x="265" y="55" width="50" height="30" rx="1" fill="#D4C8B8" opacity="0.4"/>
      <rect x="325" y="55" width="40" height="30" rx="1" fill="#D4C8B8" opacity="0.4"/>
      <!-- Handles -->
      <circle cx="70" cy="52" r="3" fill="#C0A060"/>
      <circle cx="145" cy="52" r="3" fill="#C0A060"/>
      <circle cx="220" cy="52" r="3" fill="#C0A060"/>
      <!-- Soapstone countertop -->
      <rect x="15" y="125" width="370" height="12" rx="1" fill="#3D3D3D"/>
      <rect x="15" y="125" width="370" height="2" fill="#505050"/>
      <!-- Lower walnut cabinets -->
      <rect x="15" y="137" width="370" height="55" rx="1" fill="#4A3825"/>
      <line x1="90" y1="137" x2="90" y2="192" stroke="#3D3020" stroke-width="1"/>
      <line x1="175" y1="137" x2="175" y2="192" stroke="#3D3020" stroke-width="1"/>
      <line x1="260" y1="137" x2="260" y2="192" stroke="#3D3020" stroke-width="1"/>
      <!-- Island with soapstone -->
      <rect x="70" y="165" width="260" height="14" rx="2" fill="#4A3825"/>
      <rect x="70" y="165" width="260" height="3" fill="#5C4033"/>
      <!-- Marble bowl on island -->
      <ellipse cx="200" cy="162" rx="20" ry="6" fill="#E8E0D4"/>
      <ellipse cx="200" cy="159" rx="18" ry="4" fill="#F0E8DC"/>
      <!-- Orange in bowl -->
      <circle cx="195" cy="156" r="5" fill="#E8A050"/>
      <circle cx="205" cy="157" r="4" fill="#D09040"/>
      <circle cx="200" cy="154" r="4" fill="#E8A858"/>
      <!-- Pendant lights -->
      <line x1="120" y1="0" x2="120" y2="130" stroke="#333" stroke-width="0.5"/>
      <path d="M110,130 L130,130 L128,142 L112,142 Z" fill="#2A2A2A"/>
      <circle cx="120" cy="143" r="3" fill="#F5C518" opacity="0.6"/>
      <line x1="280" y1="0" x2="280" y2="130" stroke="#333" stroke-width="0.5"/>
      <path d="M270,130 L290,130 L288,142 L272,142 Z" fill="#2A2A2A"/>
      <circle cx="280" cy="143" r="3" fill="#F5C518" opacity="0.6"/>
    </svg>`,

  "kitchen-open": `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="100%" height="100%">
      <defs>
        <linearGradient id="koWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#F5F0E8"/><stop offset="100%" stop-color="#EAE4D8"/>
        </linearGradient>
        <linearGradient id="koFloor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#B8A080"/><stop offset="100%" stop-color="#A89070"/>
        </linearGradient>
      </defs>
      <rect width="400" height="170" fill="url(#koWall)"/>
      <rect y="170" width="400" height="130" fill="url(#koFloor)"/>
      <!-- Large windows on back wall -->
      <rect x="20" y="20" width="100" height="80" rx="1" fill="#A8D0E0" opacity="0.4" stroke="#EAE4D8" stroke-width="4"/>
      <rect x="130" y="20" width="100" height="80" rx="1" fill="#A8D0E0" opacity="0.4" stroke="#EAE4D8" stroke-width="4"/>
      <rect x="240" y="20" width="140" height="80" rx="1" fill="#A8D0E0" opacity="0.4" stroke="#EAE4D8" stroke-width="4"/>
      <!-- White shaker cabinets -->
      <rect x="15" y="115" width="100" height="55" rx="1" fill="#F5F0E8" stroke="#E0D8CC" stroke-width="1"/>
      <rect x="125" y="115" width="100" height="55" rx="1" fill="#F5F0E8" stroke="#E0D8CC" stroke-width="1"/>
      <rect x="245" y="115" width="140" height="55" rx="1" fill="#F5F0E8" stroke="#E0D8CC" stroke-width="1"/>
      <!-- Cabinet panels -->
      <rect x="22" y="122" width="40" height="40" rx="1" fill="#EDE6DA"/>
      <rect x="68" y="122" width="40" height="40" rx="1" fill="#EDE6DA"/>
      <rect x="132" y="122" width="40" height="40" rx="1" fill="#EDE6DA"/>
      <rect x="178" y="122" width="40" height="40" rx="1" fill="#EDE6DA"/>
      <rect x="252" y="122" width="60" height="40" rx="1" fill="#EDE6DA"/>
      <rect x="322" y="122" width="55" height="40" rx="1" fill="#EDE6DA"/>
      <!-- Quartz countertop -->
      <rect x="10" y="110" width="380" height="8" rx="1" fill="#E8E0D4"/>
      <!-- Large island -->
      <rect x="50" y="148" width="300" height="16" rx="2" fill="#4A3825"/>
      <rect x="50" y="148" width="300" height="3" fill="#5C4033"/>
      <!-- Seating on island -->
      <ellipse cx="110" cy="170" rx="14" ry="5" fill="#8B7355"/>
      <line x1="104" y1="173" x2="100" y2="200" stroke="#6B5540" stroke-width="2"/>
      <line x1="116" y1="173" x2="120" y2="200" stroke="#6B5540" stroke-width="2"/>
      <ellipse cx="200" cy="170" rx="14" ry="5" fill="#8B7355"/>
      <line x1="194" y1="173" x2="190" y2="200" stroke="#6B5540" stroke-width="2"/>
      <line x1="206" y1="173" x2="210" y2="200" stroke="#6B5540" stroke-width="2"/>
      <ellipse cx="290" cy="170" rx="14" ry="5" fill="#8B7355"/>
      <line x1="284" y1="173" x2="280" y2="200" stroke="#6B5540" stroke-width="2"/>
      <line x1="296" y1="173" x2="300" y2="200" stroke="#6B5540" stroke-width="2"/>
      <!-- Pendant lights -->
      <line x1="110" y1="0" x2="110" y2="120" stroke="#333" stroke-width="0.5"/>
      <circle cx="110" cy="122" r="8" fill="#F5C518" opacity="0.2"/>
      <circle cx="110" cy="122" r="4" fill="#F5C518" opacity="0.5"/>
      <line x1="200" y1="0" x2="200" y2="120" stroke="#333" stroke-width="0.5"/>
      <circle cx="200" cy="122" r="8" fill="#F5C518" opacity="0.2"/>
      <circle cx="200" cy="122" r="4" fill="#F5C518" opacity="0.5"/>
      <line x1="290" y1="0" x2="290" y2="120" stroke="#333" stroke-width="0.5"/>
      <circle cx="290" cy="122" r="8" fill="#F5C518" opacity="0.2"/>
      <circle cx="290" cy="122" r="4" fill="#F5C518" opacity="0.5"/>
      <!-- Dining table in background -->
      <ellipse cx="340" cy="155" rx="30" ry="8" fill="#8B7355" opacity="0.6"/>
      <!-- Plant on windowsill -->
      <rect x="65" y="98" width="15" height="12" rx="2" fill="#C4A882"/>
      <circle cx="72" cy="92" r="8" fill="#5A7A4A" opacity="0.6"/>
      <circle cx="68" cy="88" r="5" fill="#6A8A5A" opacity="0.5"/>
    </svg>`,

  living: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="100%" height="100%">
      <defs>
        <linearGradient id="lWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#E8E0D4"/><stop offset="100%" stop-color="#DDD5C8"/>
        </linearGradient>
        <linearGradient id="lFloor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#B89870"/><stop offset="100%" stop-color="#A88860"/>
        </linearGradient>
      </defs>
      <rect width="400" height="175" fill="url(#lWall)"/>
      <rect y="175" width="400" height="125" fill="url(#lFloor)"/>
      <!-- Exposed beams -->
      <rect x="0" y="15" width="400" height="8" fill="#5A4835"/>
      <rect x="0" y="40" width="400" height="6" fill="#5A4835" opacity="0.7"/>
      <!-- Ceiling beam shadows -->
      <rect x="0" y="23" width="400" height="17" fill="#000" opacity="0.03"/>
      <!-- Fireplace -->
      <rect x="120" y="50" width="160" height="120" rx="2" fill="#D8D0C4" stroke="#C8C0B4" stroke-width="1"/>
      <rect x="140" y="100" width="120" height="70" rx="3" fill="#2A2A2A"/>
      <!-- Fire glow -->
      <rect x="145" y="155" width="110" height="15" rx="2" fill="#8B4513"/>
      <rect x="155" y="145" width="90" height="15" rx="2" fill="#A0522D"/>
      <ellipse cx="200" cy="135" rx="40" ry="12" fill="#CD853F" opacity="0.5"/>
      <!-- Mantle -->
      <rect x="115" y="48" width="170" height="6" rx="1" fill="#5A4835"/>
      <!-- Framed art above fireplace -->
      <rect x="170" y="20" width="60" height="25" rx="1" fill="#5A4835"/>
      <rect x="174" y="24" width="52" height="17" fill="#A8D0E0" opacity="0.3"/>
      <!-- Sofa -->
      <rect x="60" y="195" width="200" height="30" rx="5" fill="#6B5540"/>
      <rect x="60" y="180" width="200" height="25" rx="5" fill="#7D6348"/>
      <!-- Sofa cushions -->
      <rect x="68" y="183" width="55" height="20" rx="3" fill="#8B7355"/>
      <rect x="133" y="183" width="55" height="20" rx="3" fill="#8B7355"/>
      <rect x="198" y="183" width="55" height="20" rx="3" fill="#8B7355"/>
      <!-- Coffee table -->
      <rect x="120" y="240" width="100" height="6" rx="1" fill="#5A4835"/>
      <line x1="125" y1="246" x2="122" y2="265" stroke="#4A3825" stroke-width="3"/>
      <line x1="215" y1="246" x2="218" y2="265" stroke="#4A3825" stroke-width="3"/>
      <!-- Books on coffee table -->
      <rect x="140" y="234" width="20" height="6" rx="0.5" fill="#8B4513"/>
      <rect x="142" y="228" width="18" height="6" rx="0.5" fill="#2F4F4F"/>
      <!-- Rug -->
      <ellipse cx="170" cy="270" rx="100" ry="20" fill="#C4A882" opacity="0.3"/>
      <!-- Window -->
      <rect x="300" y="30" width="80" height="100" rx="1" fill="#A8D0E0" opacity="0.3" stroke="#DDD5C8" stroke-width="4"/>
    </svg>`,

  deck: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="100%" height="100%">
      <defs>
        <linearGradient id="dkSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#E8A87C"/><stop offset="40%" stop-color="#F5C518" stop-opacity="0.6"/><stop offset="100%" stop-color="#F0E0D0"/>
        </linearGradient>
        <linearGradient id="dkDeck" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#8B7355"/><stop offset="100%" stop-color="#A08868"/>
        </linearGradient>
      </defs>
      <!-- Sunset sky -->
      <rect width="400" height="160" fill="url(#dkSky)"/>
      <!-- Sun -->
      <circle cx="320" cy="80" r="30" fill="#F5C518" opacity="0.4"/>
      <circle cx="320" cy="80" r="18" fill="#F5C518" opacity="0.6"/>
      <!-- Clouds -->
      <ellipse cx="80" cy="40" rx="40" ry="12" fill="white" opacity="0.3"/>
      <ellipse cx="120" cy="35" rx="30" ry="10" fill="white" opacity="0.2"/>
      <!-- Trees in background -->
      <rect x="30" y="110" width="6" height="50" fill="#5A4835"/>
      <circle cx="33" cy="100" r="20" fill="#3A5A2A" opacity="0.6"/>
      <circle cx="25" cy="110" r="15" fill="#4A6A3A" opacity="0.5"/>
      <rect x="280" y="100" width="6" height="60" fill="#5A4835"/>
      <circle cx="283" cy="85" r="25" fill="#3A5A2A" opacity="0.6"/>
      <circle cx="270" cy="100" r="18" fill="#4A6A3A" opacity="0.5"/>
      <circle cx="295" cy="95" r="20" fill="#4A6A3A" opacity="0.5"/>
      <!-- Deck surface -->
      <rect y="160" width="400" height="140" fill="url(#dkDeck)"/>
      <!-- Deck boards -->
      <line x1="0" y1="180" x2="400" y2="180" stroke="#7A6345" stroke-width="0.5"/>
      <line x1="0" y1="200" x2="400" y2="200" stroke="#7A6345" stroke-width="0.5"/>
      <line x1="0" y1="220" x2="400" y2="220" stroke="#7A6345" stroke-width="0.5"/>
      <line x1="0" y1="240" x2="400" y2="240" stroke="#7A6345" stroke-width="0.5"/>
      <line x1="0" y1="260" x2="400" y2="260" stroke="#7A6345" stroke-width="0.5"/>
      <line x1="0" y1="280" x2="400" y2="280" stroke="#7A6345" stroke-width="0.5"/>
      <!-- Deck railing -->
      <rect x="0" y="145" width="400" height="4" fill="#5A4835"/>
      <rect x="20" y="120" width="6" height="28" fill="#5A4835"/>
      <rect x="100" y="120" width="6" height="28" fill="#5A4835"/>
      <rect x="180" y="120" width="6" height="28" fill="#5A4835"/>
      <rect x="260" y="120" width="6" height="28" fill="#5A4835"/>
      <rect x="340" y="120" width="6" height="28" fill="#5A4835"/>
      <rect x="385" y="120" width="6" height="28" fill="#5A4835"/>
      <!-- Outdoor furniture -->
      <rect x="100" y="180" width="60" height="8" rx="2" fill="#6B5540"/>
      <line x1="105" y1="188" x2="103" y2="200" stroke="#5A4835" stroke-width="3"/>
      <line x1="155" y1="188" x2="157" y2="200" stroke="#5A4835" stroke-width="3"/>
      <rect x="260" y="185" width="50" height="7" rx="2" fill="#6B5540"/>
      <line x1="265" y1="192" x2="263" y2="200" stroke="#5A4835" stroke-width="3"/>
      <line x1="305" y1="192" x2="307" y2="200" stroke="#5A4835" stroke-width="3"/>
      <!-- Grass beyond deck -->
      <rect y="200" width="400" height="100" fill="#4A6A3A" opacity="0.3"/>
    </svg>`,

  exterior: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="100%" height="100%">
      <defs>
        <linearGradient id="eSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#A8D0E0"/><stop offset="100%" stop-color="#D0E8F0"/>
        </linearGradient>
      </defs>
      <rect width="400" height="170" fill="url(#eSky)"/>
      <!-- Ground -->
      <rect y="170" width="400" height="130" fill="#7A9A5A" opacity="0.4"/>
      <!-- House body -->
      <rect x="80" y="70" width="240" height="110" fill="#F5F0E8" stroke="#E0D8CC" stroke-width="1"/>
      <!-- Roof -->
      <polygon points="60,70 200,20 340,70" fill="#5A4835"/>
      <polygon points="65,70 200,24 335,70" fill="#4A3825"/>
      <!-- Chimney -->
      <rect x="280" y="30" width="20" height="45" fill="#8B4513" stroke="#7A3A10" stroke-width="0.5"/>
      <!-- Siding lines -->
      <line x1="80" y1="85" x2="320" y2="85" stroke="#EAE4D8" stroke-width="0.5"/>
      <line x1="80" y1="100" x2="320" y2="100" stroke="#EAE4D8" stroke-width="0.5"/>
      <line x1="80" y1="115" x2="320" y2="115" stroke="#EAE4D8" stroke-width="0.5"/>
      <line x1="80" y1="130" x2="320" y2="130" stroke="#EAE4D8" stroke-width="0.5"/>
      <line x1="80" y1="145" x2="320" y2="145" stroke="#EAE4D8" stroke-width="0.5"/>
      <line x1="80" y1="160" x2="320" y2="160" stroke="#EAE4D8" stroke-width="0.5"/>
      <!-- Front door -->
      <rect x="170" y="100" width="50" height="80" rx="2" fill="#4A3825"/>
      <rect x="175" y="105" width="18" height="32" rx="1" fill="#5C4033"/>
      <rect x="207" y="105" width="18" height="32" rx="1" fill="#5C4033"/>
      <rect x="175" y="142" width="18" height="35" rx="1" fill="#5C4033"/>
      <rect x="207" y="142" width="18" height="35" rx="1" fill="#5C4033"/>
      <circle cx="214" cy="148" r="2" fill="#C0A060"/>
      <!-- Windows -->
      <rect x="100" y="90" width="40" height="35" rx="1" fill="#A8D0E0" opacity="0.4" stroke="#E0D8CC" stroke-width="3"/>
      <line x1="120" y1="90" x2="120" y2="125" stroke="#E0D8CC" stroke-width="1.5"/>
      <line x1="100" y1="107" x2="140" y2="107" stroke="#E0D8CC" stroke-width="1.5"/>
      <rect x="255" y="90" width="40" height="35" rx="1" fill="#A8D0E0" opacity="0.4" stroke="#E0D8CC" stroke-width="3"/>
      <line x1="275" y1="90" x2="275" y2="125" stroke="#E0D8CC" stroke-width="1.5"/>
      <line x1="255" y1="107" x2="295" y2="107" stroke="#E0D8CC" stroke-width="1.5"/>
      <!-- Porch -->
      <rect x="155" y="178" width="80" height="4" fill="#8B7355"/>
      <rect x="160" y="170" width="4" height="12" fill="#5A4835"/>
      <rect x="220" y="170" width="4" height="12" fill="#5A4835"/>
      <!-- Steps -->
      <rect x="165" y="182" width="60" height="6" fill="#A0A0A0" opacity="0.5"/>
      <rect x="172" y="188" width="46" height="6" fill="#A0A0A0" opacity="0.5"/>
      <!-- Bushes -->
      <circle cx="90" cy="170" r="15" fill="#4A6A3A" opacity="0.6"/>
      <circle cx="310" cy="170" r="15" fill="#4A6A3A" opacity="0.6"/>
      <!-- Path -->
      <path d="M200,194 L190,240 L210,240 L200,194" fill="#C0B8A8" opacity="0.4"/>
      <!-- Flowers -->
      <circle cx="155" cy="175" r="3" fill="#E8A0A0"/>
      <circle cx="160" cy="173" r="2.5" fill="#E8A050"/>
      <circle cx="245" cy="175" r="3" fill="#E8A0A0"/>
      <circle cx="240" cy="173" r="2.5" fill="#E8A050"/>
    </svg>`,

  powderroom: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="100%" height="100%">
      <defs>
        <linearGradient id="prWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#F0E8E0"/><stop offset="100%" stop-color="#E0D8D0"/>
        </linearGradient>
        <linearGradient id="prTile" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#D8D0C8"/><stop offset="100%" stop-color="#C8C0B8"/>
        </linearGradient>
      </defs>
      <!-- Wall -->
      <rect width="400" height="200" fill="url(#prWall)"/>
      <!-- Floor -->
      <rect y="200" width="400" height="100" fill="url(#prTile)"/>
      <!-- Herringbone floor pattern -->
      <g opacity="0.15">
        <line x1="0" y1="210" x2="400" y2="210" stroke="#8B7355" stroke-width="0.5"/>
        <line x1="0" y1="220" x2="400" y2="220" stroke="#8B7355" stroke-width="0.5"/>
        <line x1="0" y1="230" x2="400" y2="230" stroke="#8B7355" stroke-width="0.5"/>
        <line x1="0" y1="240" x2="400" y2="240" stroke="#8B7355" stroke-width="0.5"/>
        <line x1="0" y1="250" x2="400" y2="250" stroke="#8B7355" stroke-width="0.5"/>
        <line x1="0" y1="260" x2="400" y2="260" stroke="#8B7355" stroke-width="0.5"/>
        <line x1="0" y1="270" x2="400" y2="270" stroke="#8B7355" stroke-width="0.5"/>
        <line x1="0" y1="280" x2="400" y2="280" stroke="#8B7355" stroke-width="0.5"/>
        <line x1="0" y1="290" x2="400" y2="290" stroke="#8B7355" stroke-width="0.5"/>
      </g>
      <!-- Pedestal sink -->
      <ellipse cx="200" cy="150" rx="30" ry="10" fill="#F5F0E8" stroke="#E0D8CC" stroke-width="1"/>
      <rect x="195" y="155" width="10" height="50" fill="#F5F0E8" stroke="#E0D8CC" stroke-width="1"/>
      <ellipse cx="200" cy="210" rx="18" ry="5" fill="#E8E0D8" stroke="#D8D0C8" stroke-width="1"/>
      <!-- Faucet -->
      <rect x="198" y="135" width="4" height="18" rx="2" fill="#C0A060"/>
      <path d="M200,135 Q200,125 210,125 L215,125" stroke="#C0A060" stroke-width="3" fill="none" stroke-linecap="round"/>
      <!-- Mirror -->
      <rect x="150" y="30" width="100" height="80" rx="50" fill="#A8D0E0" opacity="0.15" stroke="#D8D0C8" stroke-width="2"/>
      <!-- Light above mirror -->
      <rect x="170" y="22" width="60" height="4" rx="2" fill="#F5F0E8" stroke="#D8D0C8" stroke-width="1"/>
      <!-- Towel bar -->
      <rect x="300" y="80" width="60" height="3" rx="1" fill="#C0A060"/>
      <!-- Towel -->
      <rect x="310" y="83" width="40" height="25" rx="2" fill="#F0E8E0" opacity="0.6"/>
      <!-- Wall art -->
      <rect x="60" y="50" width="50" height="60" rx="1" fill="#5A4835"/>
      <rect x="64" y="54" width="42" height="52" fill="#5A7A4A" opacity="0.3"/>
    </svg>`,

  "ba-dark": `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="100%" height="100%">
      <defs>
        <linearGradient id="bdBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#3A3228"/><stop offset="100%" stop-color="#2A2218"/>
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#bdBg)"/>
      <!-- Dark walls -->
      <rect x="0" y="0" width="400" height="200" fill="#2E2520"/>
      <!-- Low ceiling / bulkhead -->
      <rect x="0" y="0" width="400" height="40" fill="#1E1A15"/>
      <line x1="0" y1="40" x2="400" y2="40" stroke="#3A3228" stroke-width="2"/>
      <!-- Wood floor -->
      <rect y="200" width="400" height="100" fill="#3A2E22"/>
      <line x1="0" y1="220" x2="400" y2="220" stroke="#2E2520" stroke-width="0.5"/>
      <line x1="0" y1="240" x2="400" y2="240" stroke="#2E2520" stroke-width="0.5"/>
      <line x1="0" y1="260" x2="400" y2="260" stroke="#2E2520" stroke-width="0.5"/>
      <line x1="0" y1="280" x2="400" y2="280" stroke="#2E2520" stroke-width="0.5"/>
      <!-- Small window -->
      <rect x="300" y="60" width="70" height="50" rx="1" fill="#4A4A4A" stroke="#3A3228" stroke-width="3"/>
      <!-- Old dark cabinets -->
      <rect x="20" y="100" width="120" height="100" rx="1" fill="#3A3028"/>
      <rect x="20" y="100" width="58" height="48" rx="1" fill="#4A4038"/>
      <rect x="82" y="100" width="58" height="48" rx="1" fill="#4A4038"/>
      <rect x="20" y="152" width="58" height="48" rx="1" fill="#4A4038"/>
      <rect x="82" y="152" width="58" height="48" rx="1" fill="#4A4038"/>
      <!-- Soffit -->
      <rect x="150" y="40" width="100" height="20" fill="#2A2218"/>
      <!-- Old sink -->
      <rect x="280" y="170" width="60" height="30" rx="3" fill="#4A4A4A"/>
      <!-- Dim lighting -->
      <circle cx="200" cy="50" r="20" fill="#F5C518" opacity="0.05"/>
      <circle cx="200" cy="45" r="8" fill="#F5C518" opacity="0.1"/>
      <!-- Door to garage (visible through opening) -->
      <rect x="170" y="80" width="50" height="120" rx="1" fill="#2A2520"/>
      <line x1="170" y1="100" x2="220" y2="100" stroke="#3A3228" stroke-width="0.5"/>
      <line x1="170" y1="120" x2="220" y2="120" stroke="#3A3228" stroke-width="0.5"/>
      <line x1="170" y1="140" x2="220" y2="140" stroke="#3A3228" stroke-width="0.5"/>
    </svg>`,

  "ba-after": `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="100%" height="100%">
      <defs>
        <linearGradient id="baWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#F5F0E8"/><stop offset="100%" stop-color="#EAE4D8"/>
        </linearGradient>
        <linearGradient id="baFloor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#C4A882"/><stop offset="100%" stop-color="#B89870"/>
        </linearGradient>
      </defs>
      <rect width="400" height="180" fill="url(#baWall)"/>
      <rect y="180" width="400" height="120" fill="url(#baFloor)"/>
      <!-- High ceiling, no bulkhead -->
      <!-- Walnut cabinets -->
      <rect x="20" y="30" width="100" height="90" rx="2" fill="#5C4033" stroke="#4A3228" stroke-width="1"/>
      <rect x="25" y="35" width="40" height="40" rx="1" fill="#6B4D3A"/>
      <rect x="70" y="35" width="40" height="40" rx="1" fill="#6B4D3A"/>
      <rect x="25" y="80" width="40" height="35" rx="1" fill="#6B4D3A"/>
      <rect x="70" y="80" width="40" height="35" rx="1" fill="#6B4D3A"/>
      <line x1="60" y1="55" x2="68" y2="55" stroke="#C0A060" stroke-width="2" stroke-linecap="round"/>
      <!-- Counter -->
      <rect x="15" y="125" width="370" height="8" rx="1" fill="#4A4A4A"/>
      <rect x="15" y="125" width="370" height="2" fill="#606060"/>
      <!-- Lower cabinets -->
      <rect x="15" y="133" width="370" height="55" rx="1" fill="#4A3825"/>
      <!-- Island with walnut -->
      <rect x="70" y="160" width="260" height="14" rx="2" fill="#5C4033"/>
      <rect x="70" y="160" width="260" height="3" fill="#6B4D3A"/>
      <rect x="85" y="174" width="10" height="40" fill="#4A3825"/>
      <rect x="305" y="174" width="10" height="40" fill="#4A3825"/>
      <!-- Brass pendant lights -->
      <line x1="130" y1="0" x2="130" y2="135" stroke="#333" stroke-width="0.5"/>
      <circle cx="130" cy="138" r="6" fill="#C0A060" opacity="0.6"/>
      <circle cx="130" cy="138" r="3" fill="#F5C518" opacity="0.4"/>
      <line x1="270" y1="0" x2="270" y2="135" stroke="#333" stroke-width="0.5"/>
      <circle cx="270" cy="138" r="6" fill="#C0A060" opacity="0.6"/>
      <circle cx="270" cy="138" r="3" fill="#F5C518" opacity="0.4"/>
      <!-- Bright window -->
      <rect x="280" y="30" width="100" height="80" rx="1" fill="#A8D0E0" opacity="0.3" stroke="#EAE4D8" stroke-width="3"/>
      <!-- Plant on counter -->
      <rect x="350" y="115" width="15" height="12" rx="2" fill="#8B7355"/>
      <circle cx="357" cy="108" r="8" fill="#5A7A4A" opacity="0.6"/>
    </svg>`
};

// Keyword matching for scene selection
function pickScene(label) {
  if (!label) return 'hero';
  const l = label.toLowerCase();
  if (l.includes('hero') || l.includes('craftsman') || l.includes('afternoon')) return 'hero';
  if (l.includes('before') && !l.includes('after')) return 'ba-dark';
  if (l.includes('after') && (l.includes('open') || l.includes('walnut') || l.includes('kitchen'))) return 'ba-after';
  if (l.includes('walnut') && l.includes('soapstone')) return 'kitchen-walnut';
  if (l.includes('open') && (l.includes('kitchen') || l.includes('island'))) return 'kitchen-open';
  if (l.includes('kitchen')) return 'kitchen';
  if (l.includes('marble') || l.includes('master bath') || l.includes('bath')) return 'bathroom';
  if (l.includes('powder') || l.includes('powder room') || l.includes('pedestal')) return 'powderroom';
  if (l.includes('addition') || l.includes('exterior') || l.includes('farmhouse')) return 'exterior';
  if (l.includes('deck') || l.includes('wraparound')) return 'deck';
  if (l.includes('living') || l.includes('mid-century') || l.includes('restoration')) return 'living';
  return 'hero';
}

const Placeholder = ({ label, variant = "dim", style }) => {
  const sceneKey = pickScene(label);
  const svgContent = PH_SVGS[sceneKey] || PH_SVGS['hero'];
  const svgDataUri = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgContent.trim());

  return (
    <div className={`ph ${variant}`} style={style}>
      <img
        src={svgDataUri}
        alt={label || 'Project photo'}
        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        draggable={false}
      />
    </div>
  );
};

window.Placeholder = Placeholder;
