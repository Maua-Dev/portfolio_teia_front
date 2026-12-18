/* Icons React */
import { GoX, GoPencil } from "react-icons/go";
import { CiMail, CiInstagram } from "react-icons/ci";

/* Mock Repository Props*/
import type { UsersADMProps } from "../../data/users_mock";

/* Interface */
interface EditLoginProps{
  exitPopup: () => void;
  user: UsersADMProps;
}

export default function EditLogin({ exitPopup, user } : EditLoginProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 font-work-sans">
      <section className="flex flex-col gap-10 w-full max-w-[780px] rounded-3xl border border-gray-800 bg-white px-8 py-7 shadow-xl">
        <div className="flex justify-end">
          <button
            type="button"
            aria-label="Fechar"
            className="text-2xl text-[#8e8e8e] hover:text-[#141414] transition cursor-pointer"
            onClick={exitPopup}
          >
            <GoX />
          </button>
        </div>

        <section className="flex flex-col md:flex-row items-start justify-between gap-8">
          <section className="flex flex-col gap-10 ">
            <div className="w-fit rounded-full border border-gray-500 px-4 py-1 text-sm font-medium text-[#5a5a5a]">
              Bem Vindo!
            </div>

            <section className="flex items-center gap-2.5">
              <div className="text-3xl font-bold text-[#141414] leading-none">
                {user.name}
              </div>
              <GoPencil className="text-lg text-[#6e6e6e] cursor-pointer" />
            </section>

            <div className="flex flex-col gap-2 mt-10 text-sm">
              <div className="flex items-center gap-2">
                <CiMail className="text-lg text-[#5a5a5a] shrink-0" />
                <span className="text-[#5a5a5a]">Email:</span>
                <span className="font-medium text-[#3b3b3b]">
                  {user.email}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <CiInstagram className="text-lg text-[#5a5a5a] shrink-0" />
                <span className="text-[#5a5a5a]">Instagram:</span>
                <span className="text-[#8e8e8e]">{user.instagram}</span>
              </div>
            </div>
          </section>

          <section className="flex flex-col items-center gap-2.5 self-center md:self-start md:mr-6">
            <div className="w-36 h-36 rounded-full border border-gray-800 flex items-center justify-center p-6 overflow-hidden">
              <img
                src={user.url_img}
                alt="Logo teia criativa"
                className="w-full h-full object-contain brightness-0"
              />
            </div>

            <div className="flex items-center gap-1.5 text-sm text-[#5a5a5a] cursor-pointer">
              editar foto
              <GoPencil className="text-sm" />
            </div>
          </section>
        </section>

        <section className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            className="w-44 py-2.5 px-5 rounded-full bg-[#f6a5a8] hover:bg-[#ee9296] text-white text-sm font-medium transition cursor-pointer"
            onClick={exitPopup}
          >
            Cancelar
          </button>

          <button
            type="button"
            className="w-44 py-2.5 px-5 rounded-full bg-[#241f42] text-white text-sm font-medium transition cursor-pointer hover:bg-[#191638] hover:opacity-50"
            onClick={() => {
              exitPopup();
            }}
          >
            Salvar
          </button>
        </section>
      </section>
    </div>
  );
}