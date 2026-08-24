// High-resolution SVG data-URIs for instant previewing and templates

export const createDarkDashboardSvg = (): string => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800">
    <defs>
      <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#090d16"/>
        <stop offset="100%" stop-color="#0f172a"/>
      </linearGradient>
      <linearGradient id="chartGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#3b82f6" stop-opacity="0.4"/>
        <stop offset="100%" stop-color="#1d4ed8" stop-opacity="0.0"/>
      </linearGradient>
      <linearGradient id="cardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#1e293b" stop-opacity="0.7"/>
        <stop offset="100%" stop-color="#0f172a" stop-opacity="0.9"/>
      </linearGradient>
      <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="6" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over"/>
      </filter>
    </defs>

    <!-- Main Background -->
    <rect width="1200" height="800" fill="url(#bgGrad)"/>

    <!-- Left Sidebar -->
    <rect x="0" y="0" width="240" height="800" fill="#0b1120" stroke="#1e293b" stroke-width="1"/>
    
    <!-- Logo -->
    <circle cx="50" cy="50" r="18" fill="#3b82f6"/>
    <path d="M44 42 C 44 42, 54 44, 54 52 C 54 58, 46 58, 46 58" stroke="#ffffff" stroke-width="4" stroke-linecap="round" fill="none"/>
    <text x="80" y="56" fill="#ffffff" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="20" font-weight="bold">beehive</text>

    <!-- Nav Items -->
    <g transform="translate(24, 110)">
      <!-- Active Item -->
      <rect x="0" y="0" width="192" height="42" rx="10" fill="#1e3a8a" fill-opacity="0.6" stroke="#3b82f6" stroke-opacity="0.4"/>
      <circle cx="20" cy="21" r="5" fill="#60a5fa"/>
      <text x="42" y="26" fill="#93c5fd" font-family="sans-serif" font-size="14" font-weight="600">Dashboard</text>

      <g transform="translate(0, 56)">
        <circle cx="20" cy="21" r="5" fill="#64748b"/>
        <text x="42" y="26" fill="#94a3b8" font-family="sans-serif" font-size="14">View site</text>
      </g>
      <g transform="translate(0, 112)">
        <circle cx="20" cy="21" r="5" fill="#64748b"/>
        <text x="42" y="26" fill="#94a3b8" font-family="sans-serif" font-size="14">Stats</text>
      </g>
      <g transform="translate(0, 168)">
        <circle cx="20" cy="21" r="5" fill="#64748b"/>
        <text x="42" y="26" fill="#94a3b8" font-family="sans-serif" font-size="14">Subscribers</text>
      </g>
      <g transform="translate(0, 224)">
        <circle cx="20" cy="21" r="5" fill="#64748b"/>
        <text x="42" y="26" fill="#94a3b8" font-family="sans-serif" font-size="14">Explore</text>
        <rect x="130" y="10" width="50" height="22" rx="11" fill="#1e293b"/>
        <text x="144" y="25" fill="#38bdf8" font-family="sans-serif" font-size="10" font-weight="bold">NEW</text>
      </g>
    </g>

    <!-- Sidebar Bottom Promo Card -->
    <g transform="translate(24, 620)">
      <rect x="0" y="0" width="192" height="130" rx="16" fill="url(#cardGrad)" stroke="#334155"/>
      <circle cx="34" cy="34" r="16" fill="#3b82f6" fill-opacity="0.3"/>
      <text x="28" y="40" fill="#60a5fa" font-family="sans-serif" font-size="18">✦</text>
      <text x="60" y="32" fill="#f8fafc" font-family="sans-serif" font-size="13" font-weight="bold">Pro Newsletter</text>
      <text x="60" y="48" fill="#94a3b8" font-family="sans-serif" font-size="11">Unlock AI Analytics</text>
      <rect x="16" y="75" width="160" height="36" rx="10" fill="#2563eb"/>
      <text x="60" y="98" fill="#ffffff" font-family="sans-serif" font-size="13" font-weight="600">Upgrade Plan</text>
    </g>

    <!-- Top Header -->
    <g transform="translate(280, 40)">
      <text x="0" y="24" fill="#ffffff" font-family="sans-serif" font-size="24" font-weight="bold">Hi Siddiq 👋</text>
      <text x="0" y="48" fill="#94a3b8" font-family="sans-serif" font-size="14">Here's your publication performance overview</text>

      <!-- Action Button -->
      <rect x="740" y="5" width="140" height="40" rx="10" fill="#2563eb"/>
      <text x="765" y="30" fill="#ffffff" font-family="sans-serif" font-size="14" font-weight="600">+ New post</text>
    </g>

    <!-- Stats Cards -->
    <g transform="translate(280, 130)">
      <!-- Card 1 -->
      <rect x="0" y="0" width="420" height="110" rx="16" fill="url(#cardGrad)" stroke="#1e293b"/>
      <text x="24" y="35" fill="#94a3b8" font-family="sans-serif" font-size="13" font-weight="500">Active Subscribers</text>
      <text x="24" y="75" fill="#ffffff" font-family="sans-serif" font-size="32" font-weight="bold">13,041</text>
      <rect x="140" y="52" width="60" height="24" rx="6" fill="#065f46" fill-opacity="0.4"/>
      <text x="148" y="68" fill="#34d399" font-family="sans-serif" font-size="12" font-weight="bold">+12%</text>

      <!-- Card 2 -->
      <rect x="450" y="0" width="430" height="110" rx="16" fill="url(#cardGrad)" stroke="#1e293b"/>
      <text x="474" y="35" fill="#94a3b8" font-family="sans-serif" font-size="13" font-weight="500">Total Net Revenue</text>
      <text x="474" y="75" fill="#ffffff" font-family="sans-serif" font-size="32" font-weight="bold">Rp 27,860,000</text>
      <rect x="730" y="52" width="60" height="24" rx="6" fill="#065f46" fill-opacity="0.4"/>
      <text x="738" y="68" fill="#34d399" font-family="sans-serif" font-size="12" font-weight="bold">+24%</text>
    </g>

    <!-- Main Chart Card -->
    <g transform="translate(280, 265)">
      <rect x="0" y="0" width="880" height="340" rx="20" fill="url(#cardGrad)" stroke="#1e293b"/>
      <text x="30" y="45" fill="#ffffff" font-family="sans-serif" font-size="18" font-weight="600">Revenue Growth</text>
      <text x="730" y="45" fill="#38bdf8" font-family="sans-serif" font-size="13">Last 30 Days ▾</text>

      <!-- Grid lines -->
      <line x1="30" y1="90" x2="850" y2="90" stroke="#334155" stroke-dasharray="4" stroke-opacity="0.5"/>
      <line x1="30" y1="160" x2="850" y2="160" stroke="#334155" stroke-dasharray="4" stroke-opacity="0.5"/>
      <line x1="30" y1="230" x2="850" y2="230" stroke="#334155" stroke-dasharray="4" stroke-opacity="0.5"/>
      <line x1="30" y1="290" x2="850" y2="290" stroke="#334155" stroke-dasharray="4" stroke-opacity="0.5"/>

      <!-- Smooth Area and Line Chart -->
      <path d="M 50 240 Q 120 180, 200 230 T 360 140 T 520 210 T 680 110 T 830 150 L 830 290 L 50 290 Z" fill="url(#chartGrad)"/>
      <path d="M 50 240 Q 120 180, 200 230 T 360 140 T 520 210 T 680 110 T 830 150" fill="none" stroke="#3b82f6" stroke-width="4" stroke-linecap="round" filter="url(#glow)"/>

      <!-- Tooltip Node -->
      <circle cx="680" cy="110" r="7" fill="#60a5fa" stroke="#ffffff" stroke-width="3"/>
      <rect x="620" y="48" width="120" height="42" rx="8" fill="#1e293b" stroke="#3b82f6"/>
      <text x="635" y="74" fill="#ffffff" font-family="sans-serif" font-size="13" font-weight="bold">Rp 3,450,000</text>
    </g>

    <!-- Bottom Mini Cards -->
    <g transform="translate(280, 630)">
      <rect x="0" y="0" width="420" height="130" rx="16" fill="url(#cardGrad)" stroke="#1e293b"/>
      <text x="24" y="35" fill="#94a3b8" font-family="sans-serif" font-size="13">Publication visits</text>
      <text x="24" y="70" fill="#ffffff" font-family="sans-serif" font-size="26" font-weight="bold">18,175</text>
      <text x="24" y="98" fill="#34d399" font-family="sans-serif" font-size="12">↑ +8.4% this week</text>

      <rect x="450" y="0" width="430" height="130" rx="16" fill="url(#cardGrad)" stroke="#1e293b"/>
      <text x="474" y="35" fill="#94a3b8" font-family="sans-serif" font-size="13">Page views</text>
      <text x="474" y="70" fill="#ffffff" font-family="sans-serif" font-size="26" font-weight="bold">66,742</text>
      <text x="474" y="98" fill="#34d399" font-family="sans-serif" font-size="12">↑ +14.2% this week</text>
    </g>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

export const createLightDashboardSvg = (): string => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800">
    <defs>
      <linearGradient id="lightBg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="100%" stop-color="#f8fafc"/>
      </linearGradient>
      <linearGradient id="lightChartGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#3b82f6" stop-opacity="0.25"/>
        <stop offset="100%" stop-color="#ffffff" stop-opacity="0.0"/>
      </linearGradient>
      <filter id="softShadow" x="-10%" y="-10%" width="120%" height="120%">
        <feDropShadow dx="0" dy="4" stdDeviation="12" flood-color="#0f172a" flood-opacity="0.06"/>
      </filter>
    </defs>

    <!-- Canvas -->
    <rect width="1200" height="800" fill="url(#lightBg)"/>

    <!-- Left Nav -->
    <rect x="0" y="0" width="240" height="800" fill="#ffffff" stroke="#f1f5f9" stroke-width="1"/>
    
    <!-- Logo -->
    <circle cx="50" cy="50" r="18" fill="#2563eb"/>
    <path d="M44 42 C 44 42, 54 44, 54 52 C 54 58, 46 58, 46 58" stroke="#ffffff" stroke-width="4" stroke-linecap="round" fill="none"/>
    <text x="80" y="56" fill="#0f172a" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="20" font-weight="bold">beehive</text>

    <!-- Dropdown item -->
    <g transform="translate(20, 100)">
      <rect x="0" y="0" width="200" height="46" rx="12" fill="#f8fafc" stroke="#e2e8f0"/>
      <circle cx="24" cy="23" r="12" fill="#0f172a"/>
      <text x="48" y="28" fill="#0f172a" font-family="sans-serif" font-size="13" font-weight="600">Daily Newsletter</text>
      <text x="175" y="27" fill="#64748b" font-family="sans-serif" font-size="12">⇅</text>
    </g>

    <!-- Menu Links -->
    <g transform="translate(20, 170)">
      <rect x="0" y="0" width="200" height="42" rx="10" fill="#eff6ff"/>
      <circle cx="20" cy="21" r="5" fill="#2563eb"/>
      <text x="42" y="26" fill="#1d4ed8" font-family="sans-serif" font-size="14" font-weight="600">Home</text>

      <g transform="translate(0, 52)">
        <circle cx="20" cy="21" r="5" fill="#94a3b8"/>
        <text x="42" y="26" fill="#475569" font-family="sans-serif" font-size="14">Stats</text>
      </g>
      <g transform="translate(0, 104)">
        <circle cx="20" cy="21" r="5" fill="#94a3b8"/>
        <text x="42" y="26" fill="#475569" font-family="sans-serif" font-size="14">Subscribers</text>
      </g>
      <g transform="translate(0, 156)">
        <circle cx="20" cy="21" r="5" fill="#94a3b8"/>
        <text x="42" y="26" fill="#475569" font-family="sans-serif" font-size="14">Monetize</text>
        <text x="130" y="25" fill="#10b981" font-family="sans-serif" font-size="11" font-weight="bold">Rp 23.5M</text>
      </g>
      <g transform="translate(0, 208)">
        <circle cx="20" cy="21" r="5" fill="#94a3b8"/>
        <text x="42" y="26" fill="#475569" font-family="sans-serif" font-size="14">Settings</text>
      </g>
    </g>

    <!-- Main Header -->
    <g transform="translate(280, 45)">
      <text x="0" y="24" fill="#0f172a" font-family="sans-serif" font-size="26" font-weight="800">Hi Siddiq 👋</text>
      <text x="0" y="50" fill="#64748b" font-family="sans-serif" font-size="14">Here's your publication performance</text>
    </g>

    <!-- Top Overview Cards -->
    <g transform="translate(280, 120)">
      <!-- Box 1 -->
      <rect x="0" y="0" width="420" height="115" rx="16" fill="#ffffff" stroke="#e2e8f0" filter="url(#softShadow)"/>
      <text x="24" y="36" fill="#64748b" font-family="sans-serif" font-size="13" font-weight="600">Active subscribers</text>
      <text x="24" y="80" fill="#0f172a" font-family="sans-serif" font-size="34" font-weight="800">13,041</text>
      <rect x="150" y="55" width="56" height="24" rx="6" fill="#dcfce7"/>
      <text x="158" y="71" fill="#15803d" font-family="sans-serif" font-size="12" font-weight="bold">+12%</text>

      <!-- Box 2 -->
      <rect x="450" y="0" width="430" height="115" rx="16" fill="#ffffff" stroke="#e2e8f0" filter="url(#softShadow)"/>
      <text x="474" y="36" fill="#64748b" font-family="sans-serif" font-size="13" font-weight="600">Total revenue</text>
      <text x="474" y="80" fill="#0f172a" font-family="sans-serif" font-size="34" font-weight="800">Rp 27,860,000</text>
    </g>

    <!-- Large White Chart -->
    <g transform="translate(280, 260)">
      <rect x="0" y="0" width="880" height="340" rx="20" fill="#ffffff" stroke="#e2e8f0" filter="url(#softShadow)"/>
      
      <text x="32" y="44" fill="#0f172a" font-family="sans-serif" font-size="17" font-weight="700">Revenue ▾</text>
      <text x="750" y="44" fill="#64748b" font-family="sans-serif" font-size="13">1 Apr 2024</text>

      <!-- Subtle Guide lines -->
      <line x1="32" y1="90" x2="848" y2="90" stroke="#f1f5f9" stroke-width="1.5"/>
      <line x1="32" y1="160" x2="848" y2="160" stroke="#f1f5f9" stroke-width="1.5"/>
      <line x1="32" y1="230" x2="848" y2="230" stroke="#f1f5f9" stroke-width="1.5"/>

      <!-- Smooth Area -->
      <path d="M 50 250 Q 120 200, 220 240 T 400 160 T 560 220 T 700 130 T 830 160 L 830 290 L 50 290 Z" fill="url(#lightChartGrad)"/>
      <path d="M 50 250 Q 120 200, 220 240 T 400 160 T 560 220 T 700 130 T 830 160" fill="none" stroke="#2563eb" stroke-width="4.5" stroke-linecap="round"/>

      <!-- Pointer Point -->
      <circle cx="700" cy="130" r="8" fill="#2563eb" stroke="#ffffff" stroke-width="3"/>
      <rect x="715" y="105" width="130" height="38" rx="8" fill="#1e293b"/>
      <text x="730" y="129" fill="#ffffff" font-family="sans-serif" font-size="12" font-weight="bold">Rp 3,450,000</text>
    </g>

    <!-- Bottom Stats -->
    <g transform="translate(280, 625)">
      <rect x="0" y="0" width="420" height="135" rx="16" fill="#ffffff" stroke="#e2e8f0" filter="url(#softShadow)"/>
      <text x="24" y="36" fill="#64748b" font-family="sans-serif" font-size="13">Publication visits</text>
      <text x="24" y="75" fill="#0f172a" font-family="sans-serif" font-size="28" font-weight="bold">18,175</text>
      <text x="130" y="72" fill="#15803d" font-family="sans-serif" font-size="12" font-weight="600">+8%</text>

      <rect x="450" y="0" width="430" height="135" rx="16" fill="#ffffff" stroke="#e2e8f0" filter="url(#softShadow)"/>
      <text x="474" y="36" fill="#64748b" font-family="sans-serif" font-size="13">Page views</text>
      <text x="474" y="75" fill="#0f172a" font-family="sans-serif" font-size="28" font-weight="bold">66,742</text>
      <text x="590" y="72" fill="#15803d" font-family="sans-serif" font-size="12" font-weight="600">+14%</text>
    </g>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

export const createMobileAppSvg = (): string => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 860" width="420" height="860">
    <defs>
      <linearGradient id="mobileBg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#0f172a"/>
        <stop offset="100%" stop-color="#020617"/>
      </linearGradient>
      <linearGradient id="cardGradPurple" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#6366f1"/>
        <stop offset="100%" stop-color="#4f46e5"/>
      </linearGradient>
    </defs>
    
    <rect width="420" height="860" fill="url(#mobileBg)"/>

    <!-- Status Bar -->
    <text x="32" y="38" fill="#ffffff" font-family="sans-serif" font-size="14" font-weight="bold">9:41</text>
    <circle cx="360" cy="34" r="5" fill="#ffffff"/>
    <circle cx="375" cy="34" r="5" fill="#ffffff"/>
    <rect x="388" y="28" width="18" height="12" rx="3" fill="#ffffff"/>

    <!-- App Header -->
    <g transform="translate(24, 70)">
      <circle cx="24" cy="24" r="24" fill="#334155"/>
      <text x="16" y="32" fill="#ffffff" font-family="sans-serif" font-size="20">🧑‍💻</text>
      <text x="60" y="20" fill="#94a3b8" font-family="sans-serif" font-size="13">Welcome back,</text>
      <text x="60" y="42" fill="#ffffff" font-family="sans-serif" font-size="18" font-weight="bold">Alex Rivera</text>
      <circle cx="340" cy="24" r="20" fill="#1e293b"/>
      <text x="333" y="30" fill="#ffffff" font-family="sans-serif" font-size="16">🔔</text>
    </g>

    <!-- Credit / Balance Card -->
    <g transform="translate(24, 150)">
      <rect x="0" y="0" width="372" height="210" rx="24" fill="url(#cardGradPurple)"/>
      <text x="28" y="45" fill="#c7d2fe" font-family="sans-serif" font-size="14" font-weight="500">Total Portfolio</text>
      <text x="28" y="90" fill="#ffffff" font-family="sans-serif" font-size="34" font-weight="bold">$48,290.50</text>
      <text x="28" y="125" fill="#a7f3d0" font-family="sans-serif" font-size="14" font-weight="bold">▲ +$2,410 (12.4%)</text>
      <text x="28" y="178" fill="#e0e7ff" font-family="sans-serif" font-size="13" font-family="monospace">•••• 8839</text>
      <circle cx="330" cy="170" r="16" fill="#ffffff" fill-opacity="0.2"/>
      <circle cx="315" cy="170" r="16" fill="#ffffff" fill-opacity="0.3"/>
    </g>

    <!-- Action Buttons -->
    <g transform="translate(24, 385)">
      <rect x="0" y="0" width="80" height="70" rx="16" fill="#1e293b"/>
      <text x="28" y="35" fill="#38bdf8" font-family="sans-serif" font-size="20">↑</text>
      <text x="22" y="58" fill="#94a3b8" font-family="sans-serif" font-size="12">Send</text>

      <rect x="97" y="0" width="80" height="70" rx="16" fill="#1e293b"/>
      <text x="125" y="35" fill="#34d399" font-family="sans-serif" font-size="20">↓</text>
      <text x="110" y="58" fill="#94a3b8" font-family="sans-serif" font-size="12">Receive</text>

      <rect x="194" y="0" width="80" height="70" rx="16" fill="#1e293b"/>
      <text x="222" y="35" fill="#fbbf24" font-family="sans-serif" font-size="20">⇄</text>
      <text x="212" y="58" fill="#94a3b8" font-family="sans-serif" font-size="12">Swap</text>

      <rect x="291" y="0" width="80" height="70" rx="16" fill="#1e293b"/>
      <text x="319" y="35" fill="#ec4899" font-family="sans-serif" font-size="20">✦</text>
      <text x="312" y="58" fill="#94a3b8" font-family="sans-serif" font-size="12">Earn</text>
    </g>

    <!-- Transactions List -->
    <g transform="translate(24, 480)">
      <text x="0" y="20" fill="#ffffff" font-family="sans-serif" font-size="18" font-weight="bold">Recent Activity</text>
      
      <!-- Item 1 -->
      <g transform="translate(0, 40)">
        <rect x="0" y="0" width="372" height="65" rx="16" fill="#1e293b" fill-opacity="0.6"/>
        <circle cx="32" cy="32" r="18" fill="#2563eb" fill-opacity="0.3"/>
        <text x="24" y="38" fill="#60a5fa" font-family="sans-serif" font-size="16">🛒</text>
        <text x="64" y="28" fill="#ffffff" font-family="sans-serif" font-size="15" font-weight="600">Apple Store</text>
        <text x="64" y="48" fill="#64748b" font-family="sans-serif" font-size="12">Gadgets • Today</text>
        <text x="280" y="38" fill="#f87171" font-family="sans-serif" font-size="15" font-weight="bold">-$1,299.00</text>
      </g>

      <!-- Item 2 -->
      <g transform="translate(0, 115)">
        <rect x="0" y="0" width="372" height="65" rx="16" fill="#1e293b" fill-opacity="0.6"/>
        <circle cx="32" cy="32" r="18" fill="#059669" fill-opacity="0.3"/>
        <text x="24" y="38" fill="#34d399" font-family="sans-serif" font-size="16">💼</text>
        <text x="64" y="28" fill="#ffffff" font-family="sans-serif" font-size="15" font-weight="600">Stripe Payout</text>
        <text x="64" y="48" fill="#64748b" font-family="sans-serif" font-size="12">Salary • Yesterday</text>
        <text x="280" y="38" fill="#34d399" font-family="sans-serif" font-size="15" font-weight="bold">+$4,850.00</text>
      </g>

      <!-- Item 3 -->
      <g transform="translate(0, 190)">
        <rect x="0" y="0" width="372" height="65" rx="16" fill="#1e293b" fill-opacity="0.6"/>
        <circle cx="32" cy="32" r="18" fill="#d97706" fill-opacity="0.3"/>
        <text x="24" y="38" fill="#fbbf24" font-family="sans-serif" font-size="16">☕</text>
        <text x="64" y="28" fill="#ffffff" font-family="sans-serif" font-size="15" font-weight="600">Blue Bottle Cafe</text>
        <text x="64" y="48" fill="#64748b" font-family="sans-serif" font-size="12">Food • 21 Oct</text>
        <text x="310" y="38" fill="#f87171" font-family="sans-serif" font-size="15" font-weight="bold">-$12.50</text>
      </g>
    </g>

    <!-- Bottom Nav -->
    <g transform="translate(24, 770)">
      <rect x="0" y="0" width="372" height="60" rx="20" fill="#0b1120" stroke="#1e293b"/>
      <circle cx="50" cy="30" r="15" fill="#3b82f6" fill-opacity="0.2"/>
      <text x="43" y="35" fill="#3b82f6" font-family="sans-serif" font-size="16">⌂</text>
      <text x="135" y="35" fill="#64748b" font-family="sans-serif" font-size="16">📊</text>
      <text x="225" y="35" fill="#64748b" font-family="sans-serif" font-size="16">💳</text>
      <text x="315" y="35" fill="#64748b" font-family="sans-serif" font-size="16">⚙</text>
    </g>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

export const createCodeEditorSvg = (): string => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 650" width="1000" height="650">
    <rect width="1000" height="650" fill="#1e1e2e"/>
    
    <!-- Code Lines -->
    <g transform="translate(30, 40)" font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" font-size="16">
      <text x="0" y="25" fill="#6c7086">01</text>
      <text x="40" y="25" fill="#cba6f7">import</text>
      <text x="105" y="25" fill="#cdd6f4">{</text>
      <text x="120" y="25" fill="#f9e2af">createMockupStudio</text>
      <text x="290" y="25" fill="#cdd6f4">}</text>
      <text x="310" y="25" fill="#cba6f7">from</text>
      <text x="360" y="25" fill="#a6e3a1">'@screenhance/core'</text>
      <text x="560" y="25" fill="#cdd6f4">;</text>

      <text x="0" y="65" fill="#6c7086">02</text>
      <text x="0" y="105" fill="#6c7086">03</text>
      <text x="40" y="105" fill="#cba6f7">export const</text>
      <text x="160" y="105" fill="#89b4fa">generateShowcase</text>
      <text x="320" y="105" fill="#89dceb">=</text>
      <text x="340" y="105" fill="#cba6f7">async</text>
      <text x="395" y="105" fill="#cdd6f4">() =&gt; {</text>

      <text x="0" y="145" fill="#6c7086">04</text>
      <text x="70" y="145" fill="#cba6f7">const</text>
      <text x="125" y="145" fill="#f38ba8">studio</text>
      <text x="185" y="145" fill="#89dceb">=</text>
      <text x="205" y="145" fill="#89b4fa">createMockupStudio</text>
      <text x="375" y="145" fill="#cdd6f4">({</text>

      <text x="0" y="185" fill="#6c7086">05</text>
      <text x="100" y="185" fill="#fab387">theme</text>
      <text x="155" y="185" fill="#cdd6f4">:</text>
      <text x="175" y="185" fill="#a6e3a1">'screenhance-vibrant-cobalt'</text>
      <text x="440" y="185" fill="#cdd6f4">,</text>

      <text x="0" y="225" fill="#6c7086">06</text>
      <text x="100" y="225" fill="#fab387">layout</text>
      <text x="165" y="225" fill="#cdd6f4">:</text>
      <text x="185" y="225" fill="#a6e3a1">'dual-overlap'</text>
      <text x="325" y="225" fill="#cdd6f4">,</text>

      <text x="0" y="265" fill="#6c7086">07</text>
      <text x="100" y="265" fill="#fab387">shadow</text>
      <text x="165" y="265" fill="#cdd6f4">:</text>
      <text x="185" y="265" fill="#a6e3a1">'floating-3d-glow'</text>
      <text x="365" y="265" fill="#cdd6f4">,</text>

      <text x="0" y="305" fill="#6c7086">08</text>
      <text x="100" y="305" fill="#fab387">exportResolution</text>
      <text x="260" y="305" fill="#cdd6f4">:</text>
      <text x="280" y="305" fill="#fab387">4096</text>
      <text x="320" y="305" fill="#cdd6f4">,</text>

      <text x="0" y="345" fill="#6c7086">09</text>
      <text x="70" y="345" fill="#cdd6f4">});</text>

      <text x="0" y="385" fill="#6c7086">10</text>
      <text x="70" y="385" fill="#cba6f7">return await</text>
      <text x="195" y="385" fill="#f38ba8">studio</text>
      <text x="250" y="385" fill="#cdd6f4">.</text>
      <text x="260" y="385" fill="#89b4fa">renderUltraHD</text>
      <text x="385" y="385" fill="#cdd6f4">();</text>

      <text x="0" y="425" fill="#6c7086">11</text>
      <text x="40" y="425" fill="#cdd6f4">};</text>
    </g>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

export const SAMPLE_PRESETS = [
  {
    id: 'sample-dark',
    name: 'Dark Analytics (Reference)',
    url: createDarkDashboardSvg(),
    theme: 'dark',
  },
  {
    id: 'sample-light',
    name: 'Light Analytics (Reference)',
    url: createLightDashboardSvg(),
    theme: 'light',
  },
  {
    id: 'sample-mobile',
    name: 'Mobile Fintech UI',
    url: createMobileAppSvg(),
    theme: 'dark',
  },
  {
    id: 'sample-code',
    name: 'Code IDE Editor',
    url: createCodeEditorSvg(),
    theme: 'dark',
  },
];
