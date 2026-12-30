/** Ambient cross-disciplinary engineering field, deliberately not biomedical-only. */
export function HeroBackdrop() {
  return (
    <div className="hero-atmosphere" aria-hidden="true">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="ambient ambient-three" />
      <div className="hero-engineering-glow" />
      <div className="hero-architecture-arc" />
      <svg className="hero-topology" viewBox="0 0 1600 860" preserveAspectRatio="xMidYMid slice" fill="none">
        <defs>
          <linearGradient id="topologyLine" x1="110" y1="590" x2="1430" y2="350" gradientUnits="userSpaceOnUse">
            <stop stopColor="#9C80D9" stopOpacity="0" />
            <stop offset=".27" stopColor="#E7B2FB" stopOpacity=".36" />
            <stop offset=".62" stopColor="#D6A4F4" stopOpacity=".22" />
            <stop offset="1" stopColor="#E9AEF0" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="topologyNode"><stop stopColor="#FFE6FF" /><stop offset="1" stopColor="#BE7EED" stopOpacity="0" /></radialGradient>
        </defs>
        <g stroke="url(#topologyLine)" strokeWidth="1.05">
          <path d="M-100 642 C150 546 222 638 386 531 S677 466 845 501 1119 410 1298 427 1518 349 1730 378" />
          <path d="M-120 673 C137 559 244 668 402 554 S684 488 852 521 1133 433 1307 450 1521 369 1729 392" opacity=".66" />
          <path d="M-105 699 C140 595 249 688 426 584 S688 516 882 548 1123 467 1322 485 1569 393 1709 430" opacity=".45" />
          <path d="M-20 301 C221 355 245 225 421 283 S700 344 876 283 1105 227 1325 260 1473 172 1620 208" opacity=".42" />
        </g>
        <g stroke="url(#topologyLine)" strokeWidth=".75" strokeDasharray="2 9">
          <path d="M142 137 C266 115 323 180 404 222 S606 286 680 202" />
          <path d="M1198 102 C1274 133 1308 201 1434 181 S1593 241 1673 268" />
          <path d="M1183 582 C1270 521 1380 563 1450 511 S1597 497 1650 465" />
        </g>
        {[[192,140],[376,220],[620,216],[1143,445],[1302,448],[1442,181],[1210,584]].map(([x,y],i) =>
          <circle key={i} cx={x} cy={y} r="5.7" fill="url(#topologyNode)" opacity=".55" />)}
      </svg>
      <div className="hero-data-fragment hero-data-fragment-left"><span/><span/><span/><span/><span/></div>
      <div className="hero-data-fragment hero-data-fragment-right"><span/><span/><span/><span/><span/></div>
      <svg className="hero-health-signal" viewBox="0 0 400 110" fill="none">
        <path d="M0 59H112L133 59 145 46 160 77 177 15 194 94 207 54 218 59H289" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M329 83C298 58 290 48 290 33C290 13 315 11 329 28C343 11 368 13 368 33C368 48 360 58 329 83Z" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" />
        <path d="M329 36V58M318 47H340" stroke="currentColor" strokeWidth="1.25" opacity=".7" />
      </svg>
      <canvas className="hero-flow-canvas" />
      <div className="hero-grain" />
    </div>
  );
}
