/* React */
import { useState } from 'react';

/* Components */
import HeaderADM from '../components/header/header_adm.tsx';
import Footer from '../components/footer/footer.tsx';
import Carousel_image from '../components/carousel/carousel_image.tsx';
import CardPictureLayout from '../components/card_pictures/card_picture_layout.tsx';
import FilterADM from '../components/filter/filter-adm.tsx';
import { ScrollToTopButton } from '../components/scroll_up/scroll.tsx';
import ExitEditLogin from '../components/pop-up/exit_or_edit_login.tsx';

export default function HomeADM() {
  const [ isPopupOpen, setIsPopupOpen ] = useState<boolean>(false)

  function handlePopup(){
      setIsPopupOpen((isPopupOpen) => !isPopupOpen)
  }

  return (
    <div>
      <HeaderADM open={ handlePopup }/>

      <main className='px-20 py-5'>
        {/*Carousel*/}
        <Carousel_image />
        {/*Filter*/}
        <FilterADM
          clear={"Limpar Filtro"}
          year={"Ano"}
          category={"Categoria"}
        />
      
        {/* Cards Pictures */}
        <section className='columns-3 gap-5 space-y-5'>
          <CardPictureLayout />
        </section>
        
        {isPopupOpen && <ExitEditLogin exit={handlePopup} />}

        <ScrollToTopButton />
      </main>

      <Footer />
    </div>
  );
}