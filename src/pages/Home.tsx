import { useEffect, useMemo, useRef, useState } from "react";

const SOS_NUMBER = "+77000000000"; // change this

const CHAT_ANIM_MS = 320;
const SOS_ANIM_MS = 520;

export default function Home() {
  // We keep "mounted" + "visible" flags to allow smooth enter/exit animations
  // (so overlays can animate out before being unmounted).
  const [chatMounted, setChatMounted] = useState(false);
  const [chatVisible, setChatVisible] = useState(false);

  // SOS morph animation:
  // - we keep the red SOS element always mounted
  // - we mount/unmount only the dark backdrop so it can fade in/out
  // - the SOS element itself morphs from a circle to the "Экстренная помощь" pill
  const [sosBackdropMounted, setSosBackdropMounted] = useState(false);
  const [sosOpen, setSosOpen] = useState(false);

  // NEW: show SOS content only when the morph is (almost) finished
  const [sosContentVisible, setSosContentVisible] = useState(false);

  // prevent double timers
  const chatTimerRef = useRef<number | null>(null);
  const sosTimerRef = useRef<number | null>(null);
  const sosContentTimerRef = useRef<number | null>(null);

  const openChat = () => {
    // close SOS first
    closeSOS();
    if (chatTimerRef.current) window.clearTimeout(chatTimerRef.current);
    setChatMounted(true);
    // next frame -> trigger transition
    requestAnimationFrame(() => setChatVisible(true));
  };

  const closeChat = () => {
    if (chatTimerRef.current) window.clearTimeout(chatTimerRef.current);
    setChatVisible(false);
    chatTimerRef.current = window.setTimeout(() => {
      setChatMounted(false);
    }, CHAT_ANIM_MS);
  };

  const openSOS = () => {
    // close chat first
    closeChat();

    if (sosTimerRef.current) window.clearTimeout(sosTimerRef.current);
    if (sosContentTimerRef.current)
      window.clearTimeout(sosContentTimerRef.current);

    setSosBackdropMounted(true);
    setSosContentVisible(false);

    requestAnimationFrame(() => setSosOpen(true));

    // show text only after the button morph is nearly finished
    sosContentTimerRef.current = window.setTimeout(
      () => {
        setSosContentVisible(true);
      },
      Math.round(SOS_ANIM_MS * 0.78),
    );
  };

  const closeSOS = () => {
    if (sosTimerRef.current) window.clearTimeout(sosTimerRef.current);
    if (sosContentTimerRef.current)
      window.clearTimeout(sosContentTimerRef.current);

    // hide content immediately to avoid "squeezing through a hole"
    setSosContentVisible(false);

    setSosOpen(false);
    sosTimerRef.current = window.setTimeout(() => {
      setSosBackdropMounted(false);
    }, SOS_ANIM_MS);
  };

  // close overlays on Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeChat();
        closeSOS();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (chatTimerRef.current) window.clearTimeout(chatTimerRef.current);
      if (sosTimerRef.current) window.clearTimeout(sosTimerRef.current);
      if (sosContentTimerRef.current)
        window.clearTimeout(sosContentTimerRef.current);
    };
  }, []);

  // simple demo chat bubbles (replace with real chat later)
  const chatBubbles = useMemo(
    () => [
      { w: "w-72", h: "h-24" },
      { w: "w-96", h: "h-28" },
      { w: "w-[70%]", h: "h-20" },
      { w: "w-80", h: "h-16" },
    ],
    [],
  );

  return (
    <div className="grain relative h-screen w-full overflow-hidden bg-[#d0f0fe]">
      {/* background clouds image */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: "url(/assets/ai_friend_bg.png)" }}
      />

      {/* left sidebar */}
      <div className="absolute left-0 top-0 z-50 h-full w-16 bg-sky-400/50 backdrop-blur-sm">
        {/* BURGER -> OPEN CHAT (overlay, not navigation) */}
        <button
          type="button"
          onClick={() => {
            openChat();
          }}
          className="mt-4 ml-4 text-white text-2xl leading-none"
          aria-label="Открыть чат"
        >
          ☰
        </button>
      </div>

      {/* center SUN (do not block clicks) */}
      <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center">
        <Sun />
      </div>

      {/* SOS MORPH (SOS circle -> "Экстренная помощь" pill) */}
      <div
        className={
          "fixed z-[70] bg-red-600 shadow-[0_0_60px_rgba(255,0,0,0.35)] " +
          "transition-[left,top,width,height,border-radius,transform] duration-[520ms] ease-in-out " +
          "will-change-[left,top,width,height,border-radius,transform] select-none overflow-hidden"
        }
        style={{
          left: sosOpen ? "50%" : "calc(100% - 7.5rem)",
          top: sosOpen ? "50%" : "calc(100% - 7.5rem)",
          width: sosOpen ? "min(92vw, 760px)" : "11rem",
          height: sosOpen ? "7.5rem" : "11rem",
          borderRadius: sosOpen ? "36px" : "9999px",
          transform: sosOpen ? "translate(-50%, -50%)" : "translate(0, 0)",
        }}
        role="button"
        aria-label={sosOpen ? "Экстренная помощь" : "SOS"}
        tabIndex={0}
        onClick={() => {
          if (!sosOpen) openSOS();
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            if (!sosOpen) openSOS();
          }
        }}
      >
        {/* CLOSED CONTENT (white parallelepiped / stop sign) */}
        <div
          className={
            "absolute inset-0 flex items-center justify-center transition-opacity duration-[260ms] " +
            (sosOpen
              ? "opacity-0 pointer-events-none"
              : "opacity-100 pointer-events-auto")
          }
        >
          <div className="h-7 w-20 rounded-lg bg-white shadow-[0_8px_20px_rgba(0,0,0,0.18)]" />
        </div>

        {/* OPEN CONTENT ("Экстренная помощь") - appears only after morph is nearly complete */}
        <div
          className={
            "absolute inset-0 flex items-center justify-center transition-opacity duration-[220ms] " +
            (sosOpen && sosContentVisible
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none")
          }
        >
          {/* Back / close */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              closeSOS();
            }}
            className="absolute left-6 top-1/2 -translate-y-1/2 text-white/90 text-2xl"
            aria-label="Назад"
          >
            ←
          </button>

          {/* Panel content */}
          <div
            className="h-full w-full rounded-[36px] flex items-center justify-center gap-4 px-8 md:px-12"
            onClick={(e) => {
              // Prevent toggling/closing when interacting inside
              e.stopPropagation();
            }}
          >
            <div className="flex items-center justify-center gap-12">
              <div className="h-14 w-14 md:h-16 md:w-16 rounded-full bg-white flex items-center justify-center">
                <img
                  src="/assets/phone.png"
                  className="h-8 w-8 md:h-9 md:w-9"
                  alt="phone"
                />
              </div>

              {/* Text: smooth enter */}
              <div
                className={
                  "text-white text-2xl md:text-4xl font-semibold tracking-wide " +
                  "transition-all duration-[240ms] ease-out " +
                  (sosContentVisible
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 -translate-x-3")
                }
              >
                Экстренная помощь
              </div>
            </div>

            {/* Call button (ONLY triggers phone prompt when tapped) */}
          </div>
        </div>
      </div>

      {/* CHAT OVERLAY */}
      {chatMounted && (
        <div className="fixed inset-0 z-[60]">
          <button
            type="button"
            className={
              "absolute inset-0 bg-black/30 transition-opacity duration-[320ms] " +
              (chatVisible ? "opacity-100" : "opacity-0")
            }
            aria-label="Close chat"
            onClick={closeChat}
          />

          <div
            className={
              "absolute left-0 top-0 h-full w-[58%] min-w-[320px] max-w-[680px] bg-sky-300 shadow-2xl " +
              "transition-transform duration-[320ms] ease-out will-change-transform " +
              (chatVisible ? "translate-x-0" : "-translate-x-full")
            }
          >
            <div className="flex items-center justify-between px-6 py-4 text-white/90">
              <button
                type="button"
                onClick={closeChat}
                className="text-2xl"
                aria-label="Back"
              >
                ←
              </button>
              <div className="text-xl">Сегодня</div>
              <div className="text-2xl opacity-80">≡</div>
            </div>

            <div className="px-6 py-6 space-y-6">
              {chatBubbles.map((b, idx) => (
                <div
                  key={idx}
                  className={`${b.h} ${b.w} rounded-3xl bg-white/70`}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SOS BACKDROP (fades in/out) */}
      {sosBackdropMounted && (
        <button
          type="button"
          className={
            "fixed inset-0 z-[60] bg-black/30 transition-opacity duration-[520ms] " +
            (sosOpen
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none")
          }
          aria-label="Close SOS"
          onClick={closeSOS}
        />
      )}
    </div>
  );
}

function Sun() {
  return (
    <div className="relative">
      {/* glow */}
      <div className="absolute inset-0 rounded-full blur-2xl bg-yellow-300/40 scale-110" />
      {/* body */}
      <div className="relative h-56 w-56 md:h-72 md:w-72 rounded-full bg-yellow-400 shadow-[0_0_70px_rgba(255,223,0,0.55)]" />

      {/* eyes */}
      <div className="absolute left-1/2 top-[38%] -translate-x-1/2 flex gap-12">
        <div className="h-16 w-7 rounded-full bg-white/90" />
        <div className="h-16 w-7 rounded-full bg-white/90" />
      </div>

      {/* mouth */}
      <div className="absolute left-1/2 top-[62%] -translate-x-1/2 w-0 h-0 border-l-[14px] border-r-[14px] border-t-[18px] border-transparent border-t-white/90" />
    </div>
  );
}
