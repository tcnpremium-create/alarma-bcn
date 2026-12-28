import { useEffect, useId, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import "./securityTrackingDemo.css";

const DURATION = 8800;

export default function SecurityTrackingDemo() {
  const instance = useId().replace(/:/g, "");
  const prefix = `security-demo-${instance}`;
  const rootRef = useRef(null);
  const worldRef = useRef(null);
  const cameraRef = useRef(null);
  const personRef = useRef(null);
  const targetRef = useRef(null);
  const beamRef = useRef(null);
  const animationsRef = useRef([]);
  const autoStartedRef = useRef(false);
  const [mode, setMode] = useState("ready");
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(null);
  const [supported, setSupported] = useState(false);
  const running = mode === "playing" && inView && pageVisible;

  useEffect(() => {
    const root = rootRef.current;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    setSupported(typeof root?.animate === "function");
    setReducedMotion(preference.matches);
    setPageVisible(!document.hidden);
    const onPreference = event => {
      setReducedMotion(event.matches);
      if (event.matches) setMode(current => current === "playing" ? "paused" : current);
    };
    const onVisibility = () => setPageVisible(!document.hidden);
    if (preference.addEventListener) preference.addEventListener("change", onPreference);
    else preference.addListener(onPreference);
    document.addEventListener("visibilitychange", onVisibility);
    let observer;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting && entry.intersectionRatio >= .12), { threshold: .12 });
      observer.observe(root);
    } else setInView(true);
    return () => {
      observer?.disconnect();
      if (preference.removeEventListener) preference.removeEventListener("change", onPreference);
      else preference.removeListener(onPreference);
      document.removeEventListener("visibilitychange", onVisibility);
      animationsRef.current.forEach(animation => { animation.onfinish = null; animation.cancel(); });
      animationsRef.current = [];
    };
  }, []);

  useEffect(() => {
    if (supported && reducedMotion === false && inView && pageVisible && mode === "ready" && !autoStartedRef.current) {
      autoStartedRef.current = true;
      setMode("playing");
    }
  }, [supported, reducedMotion, inView, pageVisible, mode]);

  useEffect(() => {
    if (!supported) return;
    if (mode === "playing" && animationsRef.current.length === 0) {
      const animate = (element, frames, options = {}) => element.animate(frames, { duration: DURATION, fill: "both", easing: "linear", ...options });
      const master = animate(worldRef.current, [
        { transform: "scale(1)", offset: 0 },
        { transform: "scale(1)", offset: .56, easing: "cubic-bezier(.22,.7,.25,1)" },
        { transform: "scale(1.48)", offset: .82 },
        { transform: "scale(1.48)", offset: 1 },
      ]);
      const animations = [master,
        animate(cameraRef.current, [
          { transform: "rotate(-10deg)", offset: 0 },
          { transform: "rotate(-6deg)", offset: .25 },
          { transform: "rotate(2deg)", offset: .43, easing: "ease-out" },
          { transform: "rotate(11deg)", offset: .67 },
          { transform: "rotate(11deg)", offset: 1 },
        ]),
        animate(personRef.current, [
          { transform: "translate(692px, 232px)", opacity: 0, offset: 0 },
          { transform: "translate(665px, 232px)", opacity: 1, offset: .13 },
          { transform: "translate(566px, 241px)", opacity: 1, offset: .40 },
          { transform: "translate(505px, 246px)", opacity: 1, offset: .63 },
          { transform: "translate(505px, 246px)", opacity: 1, offset: 1 },
        ]),
        animate(targetRef.current, [
          { opacity: 0, offset: 0 }, { opacity: 0, offset: .37 },
          { opacity: 1, offset: .43 }, { opacity: 1, offset: 1 },
        ]),
        animate(beamRef.current, [
          { opacity: .14, transform: "rotate(-7deg)", offset: 0 },
          { opacity: .20, transform: "rotate(-3deg)", offset: .28 },
          { opacity: .50, transform: "rotate(6deg)", offset: .50 },
          { opacity: .25, transform: "rotate(9deg)", offset: .68 },
          { opacity: .17, transform: "rotate(9deg)", offset: 1 },
        ]),
      ];
      rootRef.current.querySelectorAll(".securityDemo27-limb").forEach((limb, index) => {
        const direction = index % 2 ? -1 : 1;
        animations.push(animate(limb, [
          { transform: "rotate(0deg)", offset: 0 },
          ...[.10, .18, .26, .34, .42, .50, .58].map((offset, step) => ({ transform: `rotate(${direction * (step % 2 ? -12 : 12)}deg)`, offset })),
          { transform: "rotate(0deg)", offset: .65 },
          { transform: "rotate(0deg)", offset: 1 },
        ]));
      });
      const start = document.timeline.currentTime;
      animations.forEach(animation => { animation.startTime = start; });
      animationsRef.current = animations;
      master.onfinish = () => {
        master.onfinish = null;
        animationsRef.current.forEach(animation => animation.pause());
        setMode("complete");
      };
    }
    animationsRef.current.forEach(animation => {
      if (running) animation.play();
      else animation.pause();
    });
  }, [mode, running, supported]);

  const handleControl = () => {
    autoStartedRef.current = true;
    if (mode === "playing") setMode("paused");
    else if (mode === "paused") setMode("playing");
    else {
      animationsRef.current.forEach(animation => { animation.onfinish = null; animation.cancel(); });
      animationsRef.current = [];
      setMode("playing");
    }
  };
  const controlLabel = mode === "playing" ? "Pausar demostración" : mode === "paused" ? "Reanudar demostración" : mode === "complete" ? "Repetir demostración" : "Reproducir demostración";
  const ControlIcon = mode === "playing" ? Pause : mode === "complete" ? RotateCcw : Play;

  return (
    <div ref={rootRef} className="securityDemo27" data-mode={mode} data-running={running} data-reduced={reducedMotion === true}>
      <p className="securityDemo27-sr" id={`${prefix}-description`}>Demostración visual: una silueta entra en una zona, la cámara orienta el objetivo hacia ella y amplía la imagen. Las funciones de seguimiento y zoom dependen del equipo instalado.</p>
      <div className="securityDemo27-art" role="img" aria-label="Cámara de seguridad siguiendo una silueta y ampliando la zona" aria-describedby={`${prefix}-description`}>
        <div className="securityDemo27-halo" />
        <div className="securityDemo27-sceneViewport">
          <svg className="securityDemo27-scene" viewBox="0 0 760 420" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
            <defs>
              <linearGradient id={`${prefix}-ground`} x1="435" y1="222" x2="435" y2="420" gradientUnits="userSpaceOnUse"><stop stopColor="#192833" /><stop offset="1" stopColor="#080e15" /></linearGradient>
              <linearGradient id={`${prefix}-wall`} x1="359" y1="94" x2="705" y2="263" gradientUnits="userSpaceOnUse"><stop stopColor="#1d2c37" /><stop offset="1" stopColor="#0b131e" /></linearGradient>
              <linearGradient id={`${prefix}-side`} x1="273" y1="81" x2="398" y2="265" gradientUnits="userSpaceOnUse"><stop stopColor="#101c27" /><stop offset="1" stopColor="#080e16" /></linearGradient>
              <linearGradient id={`${prefix}-glass`} x1="510" y1="127" x2="607" y2="232" gradientUnits="userSpaceOnUse"><stop stopColor="#2c5261" /><stop offset=".40" stopColor="#152b37" /><stop offset="1" stopColor="#0b1722" /></linearGradient>
              <linearGradient id={`${prefix}-beam`} x1="208" y1="153" x2="615" y2="288" gradientUnits="userSpaceOnUse"><stop stopColor="#91e4f1" stopOpacity="0" /><stop offset=".35" stopColor="#91e4f1" stopOpacity=".3" /><stop offset="1" stopColor="#91e4f1" stopOpacity="0" /></linearGradient>
              <linearGradient id={`${prefix}-person`} x1="-13" y1="27" x2="14" y2="68" gradientUnits="userSpaceOnUse"><stop stopColor="#94aab8" /><stop offset=".45" stopColor="#647a8b" /><stop offset="1" stopColor="#3a5062" /></linearGradient>
              <radialGradient id={`${prefix}-light`} cx="0" cy="0" r="1" gradientTransform="translate(559 244) rotate(90) scale(82 128)" gradientUnits="userSpaceOnUse"><stop stopColor="#78d8e9" stopOpacity=".13" /><stop offset="1" stopColor="#78d8e9" stopOpacity="0" /></radialGradient>
            </defs>
            <g ref={worldRef} className="securityDemo27-world">
              <path d="M225 278L583 205L760 295V420H104Z" fill={`url(#${prefix}-ground)`} />
              <g stroke="#87b5c6" strokeOpacity=".09" strokeWidth="1">
                <path d="M152 372L702 244M238 420L748 288M362 420L760 333M516 420L760 374" />
                <path d="M317 256L513 420M391 242L659 420M465 224L760 382M227 278L383 420" />
              </g>
              <path d="M287 105L390 82L390 256L287 283Z" fill={`url(#${prefix}-side)`} />
              <path d="M390 82L706 128V264L390 256Z" fill={`url(#${prefix}-wall)`} />
              <path d="M287 105L390 82L706 128" stroke="#9ab4c2" strokeOpacity=".24" strokeWidth="2" />
              <path d="M390 83V254M707 128V264" stroke="#6e8d9f" strokeOpacity=".18" />
              <path d="M299 122L376 105V245L299 263Z" fill="#08101a" stroke="#5d8093" strokeOpacity=".18" />
              <g stroke="#7291a5" strokeOpacity=".13"><path d="M307 125V254M319 123V251M331 120V248M343 118V245M355 115V242M367 113V239" /></g>
              <path d="M485 118L616 138V249L485 245Z" fill="#07111b" stroke="#87acbb" strokeOpacity=".3" />
              <path d="M493 127L608 144V241L493 237Z" fill={`url(#${prefix}-glass)`} />
              <path d="M550 136V238" stroke="#93b8c5" strokeOpacity=".35" />
              <path d="M500 129L566 140L500 213Z" fill="#b9eff7" fillOpacity=".035" />
              <path d="M546 187V209M556 188V210" stroke="#bed9e1" strokeOpacity=".6" strokeWidth="2" strokeLinecap="round" />
              <path d="M478 117L624 139" stroke="#b4eaf3" strokeOpacity=".58" strokeWidth="2" />
              <path d="M642 156L675 161V214L642 210Z" fill="#10212d" stroke="#7897a7" strokeOpacity=".14" />
              <path d="M407 117L459 124V191L407 188Z" fill="#10212d" stroke="#7897a7" strokeOpacity=".14" />
              <ellipse cx="559" cy="260" rx="127" ry="61" fill={`url(#${prefix}-light)`} />
              <path d="M350 288L654 248L728 335L390 397Z" fill="#75c9df" fillOpacity=".018" stroke="#6eb5cb" strokeOpacity=".33" strokeDasharray="5 8" />
              <path d="M651 249L726 334" stroke="#75c9df" strokeOpacity=".55" strokeWidth="2" />
              <g ref={beamRef} className="securityDemo27-beam"><path d="M205 145L650 220L601 330Z" fill={`url(#${prefix}-beam)`} /><path d="M205 145L615 280" stroke="#9be7f3" strokeOpacity=".25" strokeWidth="1" /></g>
              <g ref={personRef} className="securityDemo27-person">
                <ellipse cx="2" cy="95" rx="24" ry="7" fill="#000" fillOpacity=".45" />
                <g transform="translate(-7 54)"><path className="securityDemo27-limb" d="M0 0L-1 35L-8 39" stroke="#4f6577" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" /></g>
                <g transform="translate(7 54)"><path className="securityDemo27-limb" d="M0 0L3 35L10 39" stroke="#71899a" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" /></g>
                <path d="M-8 22C-15 25-16 32-14 40L-11 60C-5 65 6 65 12 60L15 38C17 29 10 23 5 22Z" fill={`url(#${prefix}-person)`} />
                <path d="M-4 18V25H5V18" fill="#8399a8" />
                <ellipse cx="1" cy="11" rx="10" ry="12" fill="#8fa6b6" />
                <path d="M-3 1C-11 3-10 13-7 18" stroke="#bed4df" strokeOpacity=".3" strokeWidth="2" />
                <g transform="translate(-12 29)"><path className="securityDemo27-limb" d="M0 0L-7 23L-6 34" stroke="#738a9b" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" /></g>
                <g transform="translate(13 29)"><path className="securityDemo27-limb" d="M0 0L6 22L5 34" stroke="#526a7c" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" /></g>
                <g ref={targetRef} className="securityDemo27-target" stroke="#f59388" strokeWidth="1.7" strokeLinecap="square">
                  <path d="M-29 12V-8H-12M13-8H31V12M31 78V101H13M-12 101H-29V78" />
                  <path d="M-35 47H-29M31 47H37" strokeOpacity=".55" />
                </g>
              </g>
            </g>
          </svg>
        </div>
        <div className="securityDemo27-cameraGlow" />
        <div ref={cameraRef} className="securityDemo27-cameraHead">
          <img src="/images/ptz-security-demo.webp" width="1254" height="1254" alt="" decoding="async" fetchPriority="high" draggable="false" />
        </div>
      </div>
      <div className="securityDemo27-footer">
        <span className="securityDemo27-caption">Demostración</span>
        <button type="button" className="securityDemo27-control" aria-label={controlLabel} aria-describedby={`${prefix}-description`} title={controlLabel} onClick={handleControl} disabled={!supported}>
          <ControlIcon size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
