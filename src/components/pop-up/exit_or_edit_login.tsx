/* img */
import teia_logo from "../../assets/logo/logo_teia_criativa.png";

/* Interface */
interface ExitEditLoginProps{
    exit: () => void;
    edit: () => void;
}

export default function ExitEditLogin({ exit, edit } : ExitEditLoginProps) {
    return (
        <section className="fixed top-1 right-10 z-50 flex flex-col gap-5 w-[400px] bg-white rounded-2xl border border-gray-800 px-6 py-5 shadow-lg font-work-sans">
            <div className="flex items-center gap-3">
                <div className="w-11 h-11 shrink-0 flex items-center justify-center">
                <img
                    src={teia_logo}
                    alt="Logo da Teia Criativa"
                    className="w-full h-full brightness-0 object-contain"
                />
                </div>

                <span className="text-xl font-medium text-[#5a5a5a] leading-none">
                    Teia Criativa!
                </span>
            </div>


            <div className="flex items-center gap-3 w-full">
                <button
                    type="button"
                    className="flex-1 py-2.5 px-4 rounded-full bg-[#e2e2e2] hover:bg-[#d4d4d4] text-[#5a5a5a] text-sm font-medium transition cursor-pointer"
                    onClick={exit}
                >
                    Sair
                </button>

                <button
                    type="button"
                    className="flex-1 py-2.5 px-4 rounded-full bg-[#191638] hover:bg-[#25214f] text-white text-sm font-medium transition cursor-pointer"
                    onClick={() => {
                        edit();
                        exit();
                    }}
                >
                    Editar
                </button>
            </div>
        </section>
  );
}