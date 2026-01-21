import { Link } from "react-router-dom";

export default function ChatPage() {
  return (
    <div className="relative h-screen w-full overflow-hidden bg-[#d0f0fe]">
      {/* right side background */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center opacity-70"
        style={{ backgroundImage: "url(/assets/ai_friend_bg.png)" }}
      />

      {/* left chat panel */}
      <div className="absolute left-0 top-0 z-20 h-full w-[58%] min-w-[320px] bg-sky-300">
        <div className="flex items-center justify-between px-6 py-4 text-white/90">
          <Link to="/" className="text-2xl">
            ☰
          </Link>
          <div className="text-xl">Сегодня</div>
          <div className="text-2xl">≡</div>
        </div>

        <div className="px-6 py-6 space-y-6">
          <div className="h-24 w-72 rounded-3xl bg-white/70" />
          <div className="h-28 w-96 rounded-3xl bg-white/70" />
          <div className="h-20 w-[70%] rounded-3xl bg-white/70" />
          <div className="h-16 w-80 rounded-3xl bg-white/70" />
        </div>
      </div>

      {/* right side blurred area with sun */}
      <div className="absolute right-0 top-0 z-10 h-full w-[42%] bg-black/10 backdrop-blur-md" />
      <div className="absolute right-[14%] top-1/2 -translate-y-1/2 z-30 opacity-80">
        <SunMini />
      </div>

      {/* bottom-right red circle */}
      <Link
        to="/sos"
        className="absolute -bottom-14 -right-14 z-40 h-44 w-44 rounded-full bg-red-600 shadow-[0_0_60px_rgba(255,0,0,0.25)] flex items-center justify-center"
        aria-label="SOS"
      >
        <div className="h-7 w-20 rounded-lg bg-white shadow-[0_8px_20px_rgba(0,0,0,0.18)]" />
      </Link>
    </div>
  );
}

function SunMini() {
  return (
    <div className="relative h-52 w-52 rounded-full bg-yellow-400 shadow-[0_0_70px_rgba(255,223,0,0.35)]">
      <div className="absolute left-1/2 top-[38%] -translate-x-1/2 flex gap-10">
        <div className="h-14 w-6 rounded-full bg-white/80" />
        <div className="h-14 w-6 rounded-full bg-white/80" />
      </div>
      <div className="absolute left-1/2 top-[62%] -translate-x-1/2 w-0 h-0 border-l-[12px] border-r-[12px] border-t-[16px] border-transparent border-t-white/80" />
    </div>
  );
}
