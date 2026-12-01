const accent = "#0f766e";
const accentSoft = "#e3f4f1";
const ink = "#14202b";
const muted = "#6b7684";
const line = "#e7eaef";
const surface = "#f3f5f8";

function Sparkle({ cx, cy, s, fill }) {
  return <path d={`M${cx},${cy - s} Q${cx},${cy} ${cx + s},${cy} Q${cx},${cy} ${cx},${cy + s} Q${cx},${cy} ${cx - s},${cy} Q${cx},${cy} ${cx},${cy - s} Z`} fill={fill} />;
}

function StatusBar() {
  return (
    <g fill={ink}>
      <text x="76" y="54" fontSize="21" fontWeight="600" textAnchor="middle">
        9:41
      </text>
      {[6, 9, 12, 15].map((h, i) => (
        <rect key={i} x={314 + i * 6} y={50 - h} width="4" height={h} rx="1" />
      ))}
      <g stroke={ink} strokeWidth="2.6" fill="none" strokeLinecap="round">
        <path d="M345,41 Q356,32 367,41" />
        <path d="M349.5,45.5 Q356,40 362.5,45.5" />
      </g>
      <circle cx="356" cy="49" r="2.2" />
      <rect x="375" y="38" width="29" height="14" rx="4" fill="none" stroke={ink} strokeOpacity="0.4" strokeWidth="1.6" />
      <rect x="377.5" y="40.5" width="21" height="9" rx="2" />
      <rect x="405.5" y="42.5" width="2.5" height="5" rx="1" fillOpacity="0.4" />
    </g>
  );
}

function Phone({ x, y, id, children }) {
  return (
    <g transform={`translate(${x},${y})`}>
      <rect x="26" y="40" width="388" height="880" rx="64" fill="rgba(10,5,4,0.6)" filter="url(#bidr-phone-shadow)" />
      <rect x="-3" y="170" width="5" height="46" rx="2" fill="#24272c" />
      <rect x="-3" y="236" width="5" height="76" rx="2" fill="#24272c" />
      <rect x="438" y="214" width="5" height="104" rx="2" fill="#24272c" />
      <rect x="0" y="0" width="440" height="900" rx="66" fill={`url(#bidr-bezel-${id})`} />
      <rect x="1.5" y="1.5" width="437" height="897" rx="64.5" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1.5" />
      <rect x="12" y="12" width="416" height="876" rx="55" fill="#ffffff" />
      <rect x="164" y="28" width="112" height="34" rx="17" fill="#0b0c0e" />
      <StatusBar />
      {children}
      <rect x="160" y="868" width="120" height="6" rx="3" fill={ink} />
    </g>
  );
}

function Bubble({ y, width, lines, fromUser }) {
  const height = 56 + (lines.length - 1) * 31;
  const x = fromUser ? 404 - width : 66;
  const fill = fromUser ? accent : surface;

  return (
    <g>
      <rect x={x} y={y} width={width} height={height} rx="22" fill={fill} />
      <rect x={fromUser ? x + width - 22 : x} y={y + height - 22} width="22" height="22" rx="6" fill={fill} />
      {lines.map((text, i) => (
        <text key={i} x={x + 20} y={y + 37 + i * 31} fill={fromUser ? "#ffffff" : ink} fontSize="23" fontWeight={fromUser ? 600 : 400}>
          {text}
        </text>
      ))}
      {!fromUser && (
        <g>
          <circle cx="42" cy={y + height - 14} r="14" fill={accent} />
          <Sparkle cx={42} cy={y + height - 14} s={7} fill="#ffffff" />
        </g>
      )}
    </g>
  );
}

function ToggleRow({ y, label, on, last }) {
  return (
    <g>
      <text x="50" y={y + 7} fill={ink} fontSize="21">
        {label}
      </text>
      <rect x="330" y={y - 17} width="60" height="34" rx="17" fill={on ? accent : "#d9dee4"} />
      <circle cx={on ? 373 : 347} cy={y} r="13" fill="#ffffff" />
      {!last && <line x1="50" x2="412" y1={y + 28} y2={y + 28} stroke={line} strokeWidth="1.5" />}
    </g>
  );
}

function DetailRow({ y, label, value }) {
  return (
    <g>
      <text x="48" y={y} fill={muted} fontSize="19">
        {label}
      </text>
      <text x="392" y={y} fill={ink} fontSize="19" fontWeight="600" textAnchor="end">
        {value}
      </text>
    </g>
  );
}

function ChatPhone() {
  return (
    <>
      <path d="M44,112 l-10,12 l10,12" stroke={ink} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="90" cy="124" r="24" fill={accent} />
      <Sparkle cx={90} cy={124} s={11} fill="#ffffff" />
      <text x="126" y="118" fill={ink} fontSize="22" fontWeight="700">
        BIDR Assistant
      </text>
      <circle cx="131" cy="140" r="5" fill="#22a06b" />
      <text x="143" y="146" fill={muted} fontSize="17">
        Online
      </text>
      <line x1="12" x2="428" y1="168" y2="168" stroke={line} strokeWidth="1.5" />

      <Bubble y={192} width={276} lines={["My kitchen tap won’t", "stop leaking"]} fromUser />
      <Bubble y={299} width={270} lines={["Is it the spout, or", "under the sink?"]} />
      <Bubble y={406} width={196} lines={["Under the sink"]} fromUser />
      <Bubble y={482} width={258} lines={["Got it! Here’s the", "request I drafted:"]} />

      <rect x="66" y="585" width="300" height="108" rx="18" fill="#ffffff" stroke={line} strokeWidth="2" />
      <rect x="82" y="603" width="4" height="72" rx="2" fill={accent} />
      <text x="100" y="622" fill={accent} fontSize="14" fontWeight="700" letterSpacing="1.5">
        PLUMBING
      </text>
      <text x="100" y="651" fill={ink} fontSize="20" fontWeight="700">
        Fix leaking kitchen tap
      </text>
      <text x="100" y="677" fill={muted} fontSize="16">
        Under the sink · This week
      </text>

      <rect x="66" y="709" width="156" height="40" rx="20" fill={accentSoft} />
      <text x="144" y="735" fill={accent} fontSize="17" fontWeight="700" textAnchor="middle">
        Review & post
      </text>
      <rect x="232" y="709" width="76" height="40" rx="20" fill="#ffffff" stroke={line} strokeWidth="2" />
      <text x="270" y="735" fill={ink} fontSize="17" fontWeight="600" textAnchor="middle">
        Edit
      </text>

      <rect x="28" y="796" width="384" height="56" rx="28" fill={surface} />
      <text x="56" y="831" fill={muted} fontSize="19">
        Message BIDR Assistant
      </text>
      <circle cx="384" cy="824" r="21" fill={accent} />
      <path d="M384,834 l0,-19 m-8,8 l8,-8 l8,8" stroke="#ffffff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

function ReviewPhone() {
  return (
    <>
      <path d="M44,112 l-10,12 l10,12" stroke={ink} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <text x="220" y="132" fill={ink} fontSize="23" fontWeight="700" textAnchor="middle">
        Review request
      </text>
      {[0, 1, 2].map((i) => (
        <rect key={i} x={28 + i * 130} y="160" width="124" height="6" rx="3" fill={accent} />
      ))}

      <rect x="28" y="190" width="384" height="222" rx="22" fill="#ffffff" stroke={line} strokeWidth="2" />
      <rect x="48" y="210" width="52" height="52" rx="14" fill={accentSoft} />
      <path d="M74,222 C74,222 62,237 62,245 a12,12 0 0 0 24,0 C86,237 74,222 74,222 Z" fill={accent} />
      <text x="116" y="233" fill={ink} fontSize="21" fontWeight="700">
        Fix leaking kitchen tap
      </text>
      <text x="116" y="258" fill={muted} fontSize="17">
        Plumbing · Halifax, NS
      </text>
      <line x1="48" x2="392" y1="282" y2="282" stroke={line} strokeWidth="1.5" />
      <DetailRow y={318} label="Where" value="Under the sink" />
      <DetailRow y={352} label="When" value="This week" />
      <DetailRow y={386} label="Budget" value="Flexible" />

      <rect x="28" y="428" width="384" height="56" rx="16" fill="#e8f6ee" />
      <path d="M58,442 l14,5 v9 c0,8 -6,13 -14,16 c-8,-3 -14,-8 -14,-16 v-9 Z" fill="#1f8a5b" />
      <path d="M52,457 l4,4 l8,-8" stroke="#ffffff" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <text x="84" y="463" fill="#1f6e4a" fontSize="19" fontWeight="600">
        Passed AI moderation
      </text>

      <text x="36" y="526" fill={muted} fontSize="14" fontWeight="700" letterSpacing="1.5">
        SHARE WITH PROVIDERS
      </text>
      <rect x="28" y="540" width="384" height="168" rx="18" fill="#ffffff" stroke={line} strokeWidth="2" />
      <ToggleRow y={568} label="Name" on />
      <ToggleRow y={624} label="Phone number" on />
      <ToggleRow y={680} label="Email" on={false} last />
      <text x="36" y="738" fill={muted} fontSize="16">
        Providers only see the details you choose.
      </text>

      <rect x="28" y="790" width="384" height="62" rx="31" fill={accent} />
      <text x="220" y="828" fill="#ffffff" fontSize="22" fontWeight="700" textAnchor="middle">
        Post request
      </text>
    </>
  );
}

export default function BidrPhonesScreen() {
  return (
    <svg
      viewBox="102 30 1396 960"
      role="img"
      aria-label="Illustration of two phone screens: an AI assistant chat turning a job description into a structured service request"
      style={{ display: "block", width: "100%", height: "100%", overflow: "visible", fontFamily: "var(--font-sans), system-ui, sans-serif" }}
    >
      <defs>
        <filter id="bidr-phone-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="22" />
        </filter>
        {["chat", "review"].map((id) => (
          <linearGradient key={id} id={`bidr-bezel-${id}`} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#3a3e45" />
            <stop offset="45%" stopColor="#16181c" />
            <stop offset="100%" stopColor="#2a2d33" />
          </linearGradient>
        ))}
      </defs>

      <Phone x={300} y={50} id="chat">
        <ChatPhone />
      </Phone>
      <Phone x={860} y={70} id="review">
        <ReviewPhone />
      </Phone>
    </svg>
  );
}
