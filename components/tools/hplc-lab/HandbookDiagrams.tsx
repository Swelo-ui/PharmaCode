// Crisp 3D-style schematic diagrams matching the Universal HPLC stack for the Handbook.
export default function HandbookDiagram({ id, hindi }: { id: string; hindi: boolean }) {
  const t = (en: string, hn: string) => (hindi ? hn : en)
  return (
    <figure className="hb-diagram">
      {id === 'principle' && (
        <svg viewBox="0 0 640 240" role="img" aria-label={t('HPLC 3D flow diagram', 'HPLC 3D flow diagram')}>
          <defs>
            <linearGradient id="hd-body" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f3f7f9" />
              <stop offset="1" stopColor="#cfdbe2" />
            </linearGradient>
          </defs>
          {/* Bottles A & B */}
          <rect x="34" y="18" width="44" height="58" rx="8" fill="#bce6f5" stroke="#1b6da8" strokeWidth="1.5" />
          <rect x="47" y="10" width="18" height="10" rx="2" fill="#1968be" />
          <text x="56" y="54" textAnchor="middle" fontSize="13" fontWeight="700" fill="#113452">A</text>
          <rect x="90" y="18" width="44" height="58" rx="8" fill="#a8e8e2" stroke="#068e94" strokeWidth="1.5" />
          <rect x="103" y="10" width="18" height="10" rx="2" fill="#068e94" />
          <text x="112" y="54" textAnchor="middle" fontSize="13" fontWeight="700" fill="#074247">B</text>
          {/* Modules */}
          {[
            [18, 92, 132, 34, t('Vacuum Degasser', 'Vacuum Degasser')],
            [176, 92, 108, 42, t('Binary Pump', 'Binary Pump')],
            [304, 92, 106, 42, t('Autosampler', 'Autosampler')],
            [430, 92, 92, 42, t('Column Oven', 'Column Oven')],
            [430, 158, 108, 42, t('UV / PDA', 'UV / PDA')],
          ].map(([x, y, w, h, label]) => (
            <g key={String(label)}>
              <rect x={Number(x)} y={Number(y)} width={Number(w)} height={Number(h)} rx="7" fill="url(#hd-body)" stroke="#899fab" strokeWidth="1.5" />
              <rect x={Number(x) + 6} y={Number(y) + 6} width={14} height={4} rx="2" fill="#14c8ad" />
              <text x={Number(x) + Number(w) / 2} y={Number(y) + Number(h) / 2 + 5} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#17364b">{label}</text>
            </g>
          ))}
          {/* Waste */}
          <rect x="562" y="156" width="54" height="62" rx="8" fill="#f7dca8" stroke="#c9861d" strokeWidth="1.5" />
          <rect x="577" y="147" width="24" height="10" rx="2" fill="#e99e30" />
          <text x="589" y="192" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#6b3e00">WASTE</text>
          {/* Flow tubing */}
          <path d="M56 76 V92 M112 76 V92 M150 110 H176 M284 113 H304 M410 113 H430 M476 134 V158 M538 179 H562" fill="none" stroke="#00897b" strokeWidth="3" strokeLinecap="round" />
          {/* Purge bypass dashed */}
          <path d="M230 134 V206 H562" fill="none" stroke="#e99e30" strokeWidth="2" strokeDasharray="5 4" />
          <text x="340" y="222" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#9a6408">{t('Purge bypass (during priming)', 'Purge bypass (priming ke waqt)')}</text>
        </svg>
      )}
      {id === 'startup' && (
        <svg viewBox="0 0 640 205" role="img" aria-label={t('Solvent tray and submerged filters', 'Solvent tray aur submerged filters')}>
          <rect x="58" y="26" width="110" height="145" rx="16" fill="#d9f1fb" stroke="#1b6da8" strokeWidth="2" />
          <rect x="64" y="64" width="98" height="101" rx="10" fill="#6dc5e8" opacity="0.65" />
          <rect x="92" y="12" width="42" height="18" rx="4" fill="#1968be" />
          <line x1="113" y1="30" x2="113" y2="152" stroke="#426275" strokeWidth="4" />
          <rect x="103" y="148" width="20" height="14" rx="4" fill="#dce5eb" stroke="#426275" />
          <text x="113" y="114" textAnchor="middle" fontSize="18" fontWeight="800" fill="#0d3556">A · H₂O</text>

          <rect x="218" y="26" width="110" height="145" rx="16" fill="#d4f4f0" stroke="#068e94" strokeWidth="2" />
          <rect x="224" y="64" width="98" height="101" rx="10" fill="#31c8bd" opacity="0.6" />
          <rect x="252" y="12" width="42" height="18" rx="4" fill="#068e94" />
          <line x1="273" y1="30" x2="273" y2="152" stroke="#426275" strokeWidth="4" />
          <rect x="263" y="148" width="20" height="14" rx="4" fill="#dce5eb" stroke="#426275" />
          <text x="273" y="114" textAnchor="middle" fontSize="15" fontWeight="800" fill="#054549">B · ACN/MeOH</text>

          <path d="M113 12 Q230 -4 395 62" fill="none" stroke="#1968be" strokeWidth="3.5" />
          <path d="M273 12 Q340 4 395 88" fill="none" stroke="#068e94" strokeWidth="3.5" />
          <rect x="395" y="42" width="190" height="68" rx="10" fill="#eaf1f5" stroke="#7d95a6" strokeWidth="2" />
          <text x="490" y="72" textAnchor="middle" fontSize="13" fontWeight="700" fill="#17364b">{t('Vacuum Degasser', 'Vacuum Degasser')}</text>
          <text x="490" y="92" textAnchor="middle" fontSize="11" fill="#4f6b7e">{t('Click A & B on 3D tray', '3D tray par A aur B click karo')}</text>
          <text x="193" y="192" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#2d5268">{t('Keep inlet filters submerged in solvent', 'Inlet filters solvent mein doobe rakho')}</text>
        </svg>
      )}
      {id === 'prime' && (
        <svg viewBox="0 0 640 190" role="img" aria-label={t('Purge valve open vs closed', 'Purge valve open vs closed')}>
          <rect x="24" y="22" width="276" height="146" rx="10" fill="#fff7e8" stroke="#e2b45a" strokeWidth="1.5" />
          <text x="162" y="44" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#8b5908">{t('OPEN · Priming bypass', 'KHULA · Priming bypass')}</text>
          <rect x="44" y="74" width="66" height="44" rx="6" fill="#dce5eb" stroke="#6d8496" />
          <text x="77" y="100" textAnchor="middle" fontSize="11" fontWeight="700" fill="#17364b">Pump</text>
          <circle cx="162" cy="96" r="18" fill="#1968be" />
          <line x1="150" y1="96" x2="174" y2="96" stroke="#fff" strokeWidth="4" />
          <path d="M110 96 H144 M162 114 V142 H256" fill="none" stroke="#d98212" strokeWidth="3.5" />
          <text x="234" y="135" textAnchor="middle" fontSize="11" fontWeight="700" fill="#8b5908">{t('To waste', 'Waste mein')}</text>

          <rect x="340" y="22" width="276" height="146" rx="10" fill="#edf9f6" stroke="#7ac4b7" strokeWidth="1.5" />
          <text x="478" y="44" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#00665b">{t('CLOSED · Analytical run', 'BAND · Analytical run')}</text>
          <rect x="360" y="74" width="66" height="44" rx="6" fill="#dce5eb" stroke="#6d8496" />
          <text x="393" y="100" textAnchor="middle" fontSize="11" fontWeight="700" fill="#17364b">Pump</text>
          <circle cx="478" cy="96" r="18" fill="#068e94" />
          <line x1="478" y1="84" x2="478" y2="108" stroke="#fff" strokeWidth="4" />
          <path d="M426 96 H460 M496 96 H588" fill="none" stroke="#00897b" strokeWidth="3.5" />
          <text x="556" y="86" textAnchor="middle" fontSize="11" fontWeight="700" fill="#00665b">{t('To column', 'Column mein')}</text>
        </svg>
      )}
      {id === 'column' && (
        <svg viewBox="0 0 640 190" role="img" aria-label={t('Column and IN/OUT fittings', 'Column aur IN/OUT fittings')}>
          <rect x="64" y="26" width="512" height="132" rx="12" fill="#edf3f6" stroke="#96abbb" strokeWidth="1.5" />
          <path d="M84 92 H182" stroke="#1968be" strokeWidth="5" />
          <path d="M458 92 H556" stroke="#068e94" strokeWidth="5" />
          {/* IN fitting */}
          <rect x="172" y="74" width="26" height="36" rx="4" fill="#1968be" />
          <text x="185" y="132" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1968be">{t('Inlet ferrule', 'Inlet ferrule')}</text>
          {/* Column */}
          <rect x="198" y="70" width="244" height="44" rx="10" fill="#d3dee6" stroke="#536e82" strokeWidth="2" />
          <rect x="242" y="72" width="156" height="40" fill="#ffffff" opacity="0.9" />
          <path d="M275 92 H360 M348 84 L362 92 L348 100" fill="none" stroke="#00796e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <text x="320" y="60" textAnchor="middle" fontSize="12" fontWeight="700" fill="#17364b">{t('C18 / C8 Column · Match flow arrow', 'C18 / C8 Column · Flow arrow milao')}</text>
          {/* OUT fitting */}
          <rect x="442" y="74" width="26" height="36" rx="4" fill="#068e94" />
          <text x="455" y="132" textAnchor="middle" fontSize="11" fontWeight="700" fill="#068e94">{t('Outlet ferrule', 'Outlet ferrule')}</text>
          <text x="320" y="176" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#2d5268">{t('Zero pressure required before opening or tightening fittings', 'Fitting kholne ya kasne se pehle pressure 0 bar hona chahiye')}</text>
        </svg>
      )}
      {id === 'sampler' && (
        <svg viewBox="0 0 640 190" role="img" aria-label={t('Manual vial loading diagram', 'Vials haath se lagane ka diagram')}>
          <rect x="38" y="106" width="160" height="44" rx="8" fill="#18384e" />
          <rect x="103" y="54" width="30" height="54" rx="5" fill="#dff6ff" stroke="#1b6da8" strokeWidth="2" />
          <rect x="101" y="44" width="34" height="12" rx="3" fill="#1968be" />
          <text x="118" y="133" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">{t('Prep Tray', 'Prep Tray')}</text>
          <path d="M148 70 Q245 14 352 68" fill="none" stroke="#00897b" strokeWidth="3" strokeDasharray="6 4" />
          <polygon points="354,68 342,60 344,74" fill="#00897b" />
          <text x="250" y="28" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#006b60">{t('Drag & drop or tap', 'Drag karo ya tap karo')}</text>
          <rect x="268" y="96" width="268" height="54" rx="8" fill="#dce6ec" stroke="#6f8799" strokeWidth="1.5" />
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <g key={n}>
              <rect x={278 + (n - 1) * 42} y="106" width="34" height="34" rx="5" fill={n === 3 ? '#00796e' : '#172e41'} />
              <text x={295 + (n - 1) * 42} y="128" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">{n}</text>
            </g>
          ))}
          <rect x="554" y="88" width="48" height="62" rx="8" fill="#d9eef0" stroke="#068e94" strokeWidth="2" />
          <text x="578" y="124" textAnchor="middle" fontSize="10" fontWeight="700" fill="#066569">WASH</text>
        </svg>
      )}
      {id === 'gradient' && (
        <svg viewBox="0 0 640 185" role="img" aria-label={t('Gradient composition vs time', 'Gradient %B vs time')}>
          <path d="M68 24 V148 H592" fill="none" stroke="#365368" strokeWidth="2" />
          <path d="M68 118 H134 L486 38 H580" fill="none" stroke="#00897b" strokeWidth="3.5" />
          <path d="M68 118 L420 38" fill="none" stroke="#7898ad" strokeWidth="2" strokeDasharray="5 4" />
          <text x="150" y="108" fontSize="11" fill="#4f6d80">{t('Dwell delay', 'Dwell delay')}</text>
          <text x="320" y="170" textAnchor="middle" fontSize="12" fontWeight="600" fill="#234257">{t('Run time (min)', 'Run time (min)')}</text>
          <text x="36" y="86" textAnchor="middle" fontSize="12" fontWeight="600" fill="#234257" transform="rotate(-90 36 86)">% B</text>
        </svg>
      )}
      {id === 'uv' && (
        <svg viewBox="0 0 640 185" role="img" aria-label={t('UV vs PDA detector diagram', 'UV vs PDA detector diagram')}>
          <rect x="28" y="24" width="276" height="136" rx="10" fill="#f3f8fa" stroke="#8ea6b7" strokeWidth="1.5" />
          <text x="166" y="48" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#17364b">UV-Vis ({t('Single λ', 'Ek λ')})</text>
          <circle cx="72" cy="96" r="16" fill="#41e4ff" opacity="0.65" stroke="#008294" />
          <line x1="88" y1="96" x2="152" y2="96" stroke="#00a5b5" strokeWidth="3" />
          <rect x="152" y="74" width="38" height="44" rx="6" fill="#b4ecef" stroke="#00796e" />
          <line x1="190" y1="96" x2="254" y2="96" stroke="#00a5b5" strokeWidth="3" />
          <rect x="254" y="80" width="26" height="32" rx="4" fill="#17364b" />

          <rect x="336" y="24" width="276" height="136" rx="10" fill="#eefaf8" stroke="#66bdb0" strokeWidth="1.5" />
          <text x="474" y="48" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#00665b">PDA ({t('Full 200–400 nm', 'Full 200–400 nm')})</text>
          <path d="M380 132 Q420 58 456 98 T540 128" fill="none" stroke="#00796e" strokeWidth="3" />
          <path d="M370 136 H572" stroke="#537282" strokeWidth="1.5" />
          <text x="474" y="150" textAnchor="middle" fontSize="11" fill="#3a6060">{t('Spectrum captured at every time point', 'Har time point par poora spectrum')}</text>
        </svg>
      )}
      {id === 'pressure' && (
        <svg viewBox="0 0 640 180" role="img" aria-label={t('Particle size vs backpressure', 'Particle size vs backpressure')}>
          {[
            ['5 µm · 1 mL/min', 105, '#00897b'],
            ['5 µm · 2 mL/min', 210, '#2d72ad'],
            ['2.5 µm · 1 mL/min', 400, '#c74837'],
          ].map(([label, val, color], i) => (
            <g key={String(label)} transform={`translate(0,${28 + i * 44})`}>
              <text x="180" y="20" textAnchor="end" fontSize="12" fontWeight="600" fill="#17364b">{label}</text>
              <rect x="196" y="6" width={Number(val) * 0.92} height="22" rx="5" fill={String(color)} />
              <text x={206 + Number(val) * 0.92} y="21" fontSize="12" fontWeight="700" fill="#17364b">{val} bar</text>
            </g>
          ))}
        </svg>
      )}
      {id === 'peaks' && (
        <svg viewBox="0 0 640 185" role="img" aria-label={t('Peak anatomy and resolution', 'Peak anatomy aur resolution')}>
          <path d="M52 146 H598" stroke="#365368" strokeWidth="2" />
          <path d="M52 146 H102 Q112 132 122 146 H222 Q256 32 290 146 H356 Q396 42 436 146 H598" fill="none" stroke="#00897b" strokeWidth="3" />
          <text x="112" y="124" textAnchor="middle" fontSize="11" fill="#526d80">t₀</text>
          <text x="256" y="28" textAnchor="middle" fontSize="12" fontWeight="700" fill="#17364b">tR₁</text>
          <text x="396" y="38" textAnchor="middle" fontSize="12" fontWeight="700" fill="#17364b">tR₂</text>
          <path d="M256 76 H396" stroke="#1968be" strokeWidth="2" strokeDasharray="4 3" />
          <text x="326" y="70" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1968be">Rs</text>
        </svg>
      )}
      {id === 'calibration' && (
        <svg viewBox="0 0 640 185" role="img" aria-label={t('Calibration curve', 'Calibration curve')}>
          <path d="M84 22 V150 H560" stroke="#365368" strokeWidth="2" />
          <line x1="84" y1="142" x2="520" y2="34" stroke="#00897b" strokeWidth="2.8" />
          {[[136, 129], [230, 106], [344, 78], [468, 47]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="6" fill="#17364b" />
          ))}
          <path d="M84 90 H294 V150" stroke="#d98212" strokeWidth="2" strokeDasharray="5 4" fill="none" />
          <circle cx="294" cy="90" r="6" fill="#e99e30" />
          <text x="310" y="94" fontSize="11.5" fontWeight="700" fill="#8b5908">{t('Unknown assay', 'Unknown assay')}</text>
          <text x="320" y="172" textAnchor="middle" fontSize="12" fill="#234257">{t('Concentration (mg/L)', 'Concentration (mg/L)')}</text>
        </svg>
      )}
      {id === 'faults' && (
        <svg viewBox="0 0 640 185" role="img" aria-label={t('Common fault trace symptoms', 'Common fault ke symptoms')}>
          {[
            [18, t('Normal', 'Normal'), 'M30 132 H150 M72 132 Q84 42 96 132', '#00897b'],
            [172, t('Air / Ripple', 'Air / Ripple'), 'M184 128 Q196 112 208 134 T232 120 T256 138 T280 124 T304 134', '#d98212'],
            [326, t('Carryover (Blank)', 'Carryover (Blank)'), 'M338 132 H458 M396 132 Q408 86 420 132', '#c74837'],
            [480, t('Worn Column', 'Worn Column'), 'M492 132 H612 M514 132 Q536 74 590 132', '#7a52a8'],
          ].map(([x, title, d, color]) => (
            <g key={String(title)}>
              <rect x={Number(x)} y="18" width="142" height="148" rx="10" fill="#f7fafb" stroke="#d5e2e8" />
              <text x={Number(x) + 71} y="40" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#17364b">{title}</text>
              <path d={String(d)} fill="none" stroke={String(color)} strokeWidth="2.6" />
            </g>
          ))}
        </svg>
      )}
      {id === 'shutdown' && (
        <svg viewBox="0 0 640 140" role="img" aria-label={t('5-step safe shutdown', '5-step safe shutdown')}>
          {[
            t('1. Wash', '1. Wash'),
            t('2. Rinse', '2. Rinse'),
            t('3. Pump off', '3. Pump off'),
            t('4. Lamp off', '4. Lamp off'),
            t('5. Power off', '5. Power off'),
          ].map((label, i) => (
            <g key={label} transform={`translate(${18 + i * 124},42)`}>
              <rect width="108" height="54" rx="9" fill={i === 4 ? '#17364b' : '#edf9f6'} stroke={i === 4 ? '#17364b' : '#6cbdb0'} strokeWidth="1.5" />
              <text x="54" y="32" textAnchor="middle" fontSize="12" fontWeight="700" fill={i === 4 ? '#ffffff' : '#005b52'}>{label}</text>
              {i < 4 && <path d="M108 27 H124" stroke="#00796e" strokeWidth="2.5" />}
            </g>
          ))}
        </svg>
      )}
    </figure>
  )
}
