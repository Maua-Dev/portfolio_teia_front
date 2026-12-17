/* Components */
import Header from '../components/header/header.tsx';
import Footer from '../components/footer/footer.tsx';

/* Import icons */
import { 
    GoFileMedia,
    GoUpload,
    GoTag,
    GoPersonAdd    
} from "react-icons/go";


export default function NewProcjects() {
    return (
        <div>
            <Header />
            
            <main className="px-20 py-5">
                {/* Banner */}
                <section className="relative w-full h-[350px] flex justify-center items-center py-8 bg-[#E3E3E3] rounded-xl cursor-pointer">
                    <GoFileMedia className="text-[160px] text-[#D4D4D4]" />
                    <GoUpload className="absolute text-3xl text-black" />
                </section>
                <section className="flex w-full my-10 gap-5">
                    <div className="relative w-1/3 aspect-square flex justify-center items-center bg-[#E3E3E3] rounded-xl cursor-pointer">
                        <GoFileMedia className="text-[160px] text-[#D4D4D4]" />
                        <GoUpload className="absolute text-3xl text-black" />
                    </div>
                    <div className="flex flex-col w-2/3 gap-5">
                        <input
                            type="text"
                            placeholder="Insira o título do projeto aqui..."
                            className="w-2/3 px-5 py-4 bg-[#F5F5F5] border border-[#E3E3E3] rounded-xl outline-none"
                        />
                        <textarea
                            placeholder="Insira a descrição do projeto aqui..."
                            className="w-full flex-1 p-5 bg-[#F5F5F5] border border-[#E3E3E3] rounded-xl outline-none resize-none"
                        />
                    </div>
                </section>
                <section className="flex flex-col items-center my-10 gap-5">
                    <div className="relative w-2/5 h-[350px] flex justify-center items-center bg-[#E3E3E3] rounded-xl cursor-pointer">
                        <GoFileMedia className="text-[160px] text-[#D4D4D4]" />
                        <GoUpload className="absolute text-3xl text-black" />
                    </div>
                    <div className="w-2/5 flex justify-start gap-5">
                        <button
                            type="button"
                            className="w-fit flex items-center gap-2 px-5 py-2 bg-white border border-gray-400 rounded-full text-sm text-gray-800 hover:bg-gray-50 transition cursor-pointer"
                        >
                            <GoTag className="text-lg text-black" />
                            <span>Adicionar tag</span>
                        </button>
                        <button
                            type="button"
                            className="w-fit flex items-center gap-2 px-5 py-2 bg-white border border-gray-400 rounded-full text-sm text-gray-800 hover:bg-gray-50 transition cursor-pointer"
                        >
                            <GoPersonAdd className="text-lg text-black" />
                            <span>Membros Participantes</span>
                        </button>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    )
}