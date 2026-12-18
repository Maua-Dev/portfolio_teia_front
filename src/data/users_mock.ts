/* img */
import logo_teia from "../assets/logo/logo_teia_criativa.png";
import Vitor_Soller from "../assets/Cards/member/3.jpg"

/* Interface */
export interface UsersADMProps{
    name: string;
    email: string;
    instagram: string;
    url_img: string;
}

/* Mock Repository */
export const usersADM : UsersADMProps[] = [
    {
        name: "Teia Criativa!",
        email: "teia.criativa@maua.br",
        instagram: "teiacriativa.maua",
        url_img: logo_teia
    },
    {
        name: "Vitor Soller",
        email: "vitorSoller@maua.br",
        instagram: "smile.maua",
        url_img: Vitor_Soller
    }
]
