/* img */
import logo_teia from "../../assets/logo/logo_teia_criativa.png";

/* Interfaces */
interface LoggedInProps{
    open: () => void;
}

export default function LoggedIn({ open } : LoggedInProps) {
  return (
    <section 
      className="flex items-center gap-3 cursor-pointer select-none"
      onClick={open}
    >
      <div className="w-11 h-11 rounded-full border border-gray-200 flex items-center justify-center shrink-0 overflow-hidden p-1.5">
        <img
          src={logo_teia}
          alt="Logo da Teia Criativa"
          className="w-full h-full brightness-0 object-contain"
        />
      </div>

      <div className="flex flex-col leading-tight font-work-sans">
        <span className="text-sm font-semibold text-[#5a5a5a]">
          Teia Criativa
        </span>
        <span className="text-xs font-normal text-[#9e9e9e]">
          teia.criativa@maua.br
        </span>
      </div>
    </section>
  );
}