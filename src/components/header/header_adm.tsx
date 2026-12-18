/* React */
import { useNavigate } from "react-router-dom";

/* img */
import logo_teia from "../../assets/logo/logo_teia_criativa.png"

/* Mock Repository Props*/
import { usersADM, type UsersADMProps } from "../../data/users_mock";

/* Interfaces */
interface HeaderProps{
    open: () => void;
    user: UsersADMProps;
}

export default function HeaderADM({ open, user } : HeaderProps){
    const navigate = useNavigate();

    return(
        <header className="flex justify-between items-center h-[100px] px-10 border-b-2 border-white border-b-gray-300">
            <section className="flex justify-between items-center gap-6 h-[94px]">
                <img 
                    src={logo_teia} 
                    alt="logo_teia_criativa" 
                    onClick={() => navigate("/")} 
                    className="transition duration-300 ease-in-out hover:-translate-y-1 hover:scale-105 cursor-pointer max-h-full"
                />
                
                <div 
                    onClick={() => navigate("/")} 
                    className={`font-(family-name: --font-work-sans) transition duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 cursor-pointer 
                    ${ location.pathname === "/" ? "-translate-y-1" : "" }`}
                > 
                    Home 
                </div>
                
                <div 
                    onClick={() => navigate("/members")} 
                    className={`font-(family-name: --font-work-sans) transition duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 cursor-pointer 
                    ${ location.pathname === "/members" ? "-translate-y-1" : "" }`}
                > 
                    Membros 
                </div>
                
                <div onClick={() => navigate("/about")} 
                    className={`font-(family-name: --font-work-sans) transition duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 cursor-pointer 
                    ${ location.pathname === "/about" ? "-translate-y-1" : "" }`}
                > 
                    Sobre nós
                </div>
                
                <div 
                    onClick={() => navigate("/contact")} 
                    className={`font-(family-name: --font-work-sans) transition duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 cursor-pointer 
                    ${ location.pathname === "/contact" ? "-translate-y-1" : "" }`}
                > 
                    Contato
                </div>
                
                <div 
                    className="font-(family-name: --font-work-sans) transition duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 hover:bg-white-300 cursor-pointer"
                >
                    pt/en
                </div>
            </section>
            
            <section 
                className="flex items-center gap-3 cursor-pointer select-none"
                onClick={open}
            >
                <div className="w-11 h-11 rounded-full border border-gray-200 flex items-center justify-center shrink-0 overflow-hidden p-1.5">
                    <img
                    src={user.url_img}
                    alt="Logo da Teia Criativa"
                    className="w-full h-full brightness-0 object-contain"
                    />
                </div>

                <div className="flex flex-col leading-tight font-work-sans">
                    <span className="text-sm font-semibold text-[#5a5a5a]">
                        {user.name}
                    </span>
                    <span className="text-xs font-normal text-[#9e9e9e]">
                        {user.email}
                    </span>
                </div>
            </section>
        </header>
    );
};
