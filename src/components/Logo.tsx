import { useEffect, useRef, useState } from "react";

const HOVER_WORDS = [
  "-студия",
  "ворчество",
  "ехнологии",
  "актичность",
  "рансформация",
  "еплота",
  "очность",
];

const SWITCH_MS = 450;
const EASE = "cubic-bezier(0.7, 0, 0.2, 1)";
const BARREL_LINE_HEIGHT = 1.2;

function BarrelWord({ text, active, style }: { text: string; active: boolean; style: React.CSSProperties }) {
  // Mount at translateY(100%) (below), then next frame allow transitions
  // and animate to 0 (visible). When `active` flips to false, transition to
  // translateY(-100%) (up and out).
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);
  const translate = !mounted ? "100%" : active ? "0%" : "-100%";
  return (
    <span
      style={{
        ...style,
        display: "block",
        transform: `translateY(${translate})`,
        transition: mounted ? `transform ${SWITCH_MS}ms ${EASE}` : "none",
        willChange: "transform",
      }}
    >
      {text}
    </span>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  const [wordIndex, setWordIndex] = useState(HOVER_WORDS.length - 1);
  const [active, setActive] = useState(false);

  const activeRef = useRef(false);
  const hoverCountRef = useRef(0);
  const handleEnter = () => {
    if (activeRef.current) return;
    activeRef.current = true;
    // On each new hover, advance to the next word and remount the slot
    // so it starts from below again.
    hoverCountRef.current += 1;
    setWordIndex((i) => (i + 1) % HOVER_WORDS.length);
    setActive(true);
  };
  const handleLeave = () => {
    if (!activeRef.current) return;
    activeRef.current = false;
    setActive(false);
  };

  const logoHeight = className.includes("h-10") ? "40px" : className.includes("h-8") ? "32px" : "1em";
  const currentWord = HOVER_WORDS[wordIndex];
  // Rotate snowflake once per hover, same easing as barrel.
  const rotation = hoverCountRef.current * 45;

  return (
    <span
      className={`td-logo relative inline-flex items-end overflow-visible align-bottom ${active ? "td-logo--active" : ""}`}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onFocus={handleEnter}
      onBlur={handleLeave}
    >

      <svg
        viewBox="0 0 859 412"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        fill="none"
        aria-label="Студия Т — на главную"
        role="img"
      >
        <path
          d="M658.213 76.8312C687.9 64.9437 719.205 59 753.209 59C823.916 59 859 94.6623 859 166.527V330.25C859 342.677 855.222 347 842.807 347H813.121C800.707 347 796.389 342.677 796.389 330.25V168.689C796.389 133.567 779.117 116.276 744.033 116.276C727.841 116.276 710.569 119.518 691.678 126.002C695.456 136.268 697.615 149.777 697.615 166.527V330.25C697.615 342.677 693.297 347 680.883 347H651.736C639.322 347 635.004 342.677 635.004 330.25V168.689C635.004 133.567 617.192 116.276 582.109 116.276C566.456 116.276 552.423 118.437 538.929 122.76C536.23 123.841 534.611 126.002 534.611 129.244V330.25C534.611 342.677 530.833 347 518.418 347H488.732C476.318 347 472 342.677 472 330.25V108.171C472 90.8799 476.318 84.3959 493.05 77.3715C522.736 64.9437 555.661 59 591.285 59C619.891 59 642.021 64.9437 658.213 76.8312Z"
          fill="currentColor"
        />
        <path
          style={{
            transformOrigin: "206px 206px",
            transform: `rotate(${rotation}deg)`,
            transition: `transform ${SWITCH_MS}ms ${EASE}`,
          }}

          d="M174.659 0L172.833 2.43068V109.381L178.919 135.51L175.876 136.726L159.445 111.811L85.808 38.2832L80.9394 38.8909L41.9911 77.7817L37.7312 84.4661L113.194 159.817L133.276 171.971L137.536 178.047L107.716 172.578L0.608567 173.186L0 237.599L108.934 238.814L130.233 233.345H136.928L136.319 236.991L113.802 250.968L42.5997 321.457L37.7312 328.142L80.9394 372.501L84.5908 373.717L160.053 298.973L173.442 277.097L177.702 274.667L178.919 279.528L172.833 301.404V409.569L174.659 411.392L236.124 412L239.167 409.569V303.227L233.081 278.92L233.69 275.274L236.124 274.667L248.904 294.72L326.192 373.109L329.843 373.717L373.66 329.965L374.269 326.926L303.675 255.829L291.504 246.106L275.681 236.991L274.464 233.953L282.375 233.345L303.066 238.814L411.391 238.206L412 175.617L410.174 172.578H304.284L275.072 178.655L274.464 176.224L300.632 158.602L374.269 85.0737L373.66 81.4277L330.452 38.2832L327.409 37.6755L248.904 116.673L238.558 134.903L234.298 137.941L233.081 133.687L239.167 109.988V2.43068L237.95 0H174.659Z"
          fill="currentColor"
        />
      </svg>
      <span
        aria-hidden="true"
        className="td-logo__barrel pointer-events-none absolute left-full overflow-hidden"
        style={{
          fontFamily: '"Panton", "TT Firs Neue", Helvetica, Arial, sans-serif',
          fontWeight: 700,
          fontSize: `calc(${logoHeight} * 1.4)`,
          lineHeight: BARREL_LINE_HEIGHT,
          letterSpacing: "-0.02em",
          color: "currentColor",
          opacity: 0.35,
          height: `calc(${logoHeight} + 8px)`,
          bottom: "-10px",
          marginLeft: "2px",
          whiteSpace: "nowrap",
          display: "flex",
          alignItems: "center",
          paddingBottom: "12px",
        }}
      >
        {hoverCountRef.current > 0 && (
          <BarrelWord
            key={hoverCountRef.current}
            text={currentWord}
            active={active}
            style={{
              lineHeight: BARREL_LINE_HEIGHT,
              whiteSpace: "nowrap",
              marginTop: "-4.5px",
            }}
          />
        )}


      </span>





    </span>
  );
}


