/* Components */
import Carousel_image from '../components/carousel/carousel_image.tsx';
import CardPictureLayout from '../components/card_pictures/card_picture_layout.tsx';
import FilterADM from '../components/filter/filter-adm.tsx';
import { ScrollToTopButton } from '../components/scroll_up/scroll.tsx';

export default function HomeADM() {
  return (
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

      <ScrollToTopButton />
    </main>
  );
}