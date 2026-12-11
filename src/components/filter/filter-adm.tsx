import { HiArrowDownRight, HiMagnifyingGlass } from "react-icons/hi2";
import { CgAddR } from "react-icons/cg";

type filter = {
    clear: string,
    year: string,
    category: string,
}

export default function FilterADM({clear, year, category}: filter){
    return(
          <div className="flex justify-between h-7 mx-auto my-5  px-3 gap-2 rounded-lg"> 
            <div className="w-1/3 p-4 gap-2 bg-gray-300 rounded-full flex items-center">
              <HiMagnifyingGlass className="text-gray-500" />
              <input placeholder="Search..." className="w-full bg-transparent border-none focus:outline-none" />  
            </div>

            <section className="flex gap-4">
              <div className="justify-between px-8 py-4 bg-[#272152] gap-2 flex items-center text-gray-700 rounded-full cursor-pointer">
                <span className="text-white">Publicar</span>
                <CgAddR className="text-white" />
              </div>

              <div className="flex px-8 py-4 items-center bg-gray-300 text-gray-700 rounded-full cursor-pointer">
                {clear}
              </div>
              
              <div className="justify-between p-4 bg-gray-300 gap-16 flex items-center text-gray-700 rounded-full cursor-pointer">
                {year} 
                <HiArrowDownRight />
              </div>
              
              <div className="justify-between p-4 bg-gray-300 gap-10 flex items-center text-gray-700 rounded-full cursor-pointer">
                 {category} <HiArrowDownRight /></div>
            </section>
          </div>
    );
}