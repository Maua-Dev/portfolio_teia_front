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
import EditLogin from '../components/pop-up/edit_login.tsx';

/* Mock Repository */
import { usersADM } from "../data/users_mock.ts"

export default function HomeADM() {
  const [ isPopupOpen, setIsPopupOpen ] = useState<boolean>(false)
  const [ isPopupEditOpen, setIsPopupEditOpen ] = useState<boolean>(false)

  const currentUser = usersADM[1]; // edit in the future

  // functions
  function handlePopupExitEdit(){
      setIsPopupOpen((isPopupOpen) => !isPopupOpen)
  }

  function handlePopupEdit(){
      setIsPopupEditOpen((isPopupEditOpen) => !isPopupEditOpen)
  }

  return (
    <div>
      <HeaderADM open={ handlePopupExitEdit } user={ currentUser } />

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
        
        {isPopupOpen && <ExitEditLogin exit={handlePopupExitEdit} edit={handlePopupEdit}/>}

        {isPopupEditOpen && <EditLogin exitPopup={handlePopupEdit} user={ currentUser } />}

        <ScrollToTopButton />
      </main>

      <Footer />
    </div>
  );
}