import { Link, useNavigate } from "react-router-dom";

const SOS_NUMBER = "+77000000000"; // change this

export default function SOSPage() {
  const navigate = useNavigate();

  const close = () => {
    // go back if possible, otherwise go home
    if (window.history.length > 1) navigate(-1);
    else navigate("/");
  };

  return (
    <div className="grain relative h-screen w-full overflow-hidden bg-[#d0f0fe]">
      <div
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: "url(/assets/ai_friend_bg.png)" }}
      />

      {/* sidebar/back stays clickable */}
      <div className="absolute left-0 top-0 z-50 h-full w-16 bg-sky-400/50 backdrop-blur-sm"></div>

      {/* BACKDROP: click anywhere to close */}
      <div
        className="absolute inset-0 z-30 flex items-center justify-center px-6"
        onClick={close}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Escape") close();
        }}
      >
        {/* CARD: stop click from closing when user clicks the button */}
        <a
          href={`tel:${SOS_NUMBER}`}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-2xl rounded-[36px] bg-red-600 p-10 shadow-[0_0_60px_rgba(255,0,0,0.25)] flex items-center justify-center gap-6"
        >
          <div className="h-20 w-20 rounded-full bg-white flex items-center justify-center">
            <img src="/assets/phone.png" className="h-10 w-10" alt="phone" />
          </div>
          <div className="text-white text-3xl md:text-4xl font-semibold tracking-wide">
            Экстренная помощь
          </div>
        </a>
      </div>
    </div>
  );
}
