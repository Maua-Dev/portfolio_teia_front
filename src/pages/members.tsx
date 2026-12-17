/*  Components  */
import Banner from "../components/banner/banner";
import Filter from "../components/filter/filter";
import CardMambersLayout from "../components/card_members/card_members_layout";
import Header from '../components/header/header.tsx';
import Footer from '../components/footer/footer.tsx';

/* images */
import member_banner from '../assets/members_banner/members_banner.png';

export default function Members() {
  return (
      <div>
        <Header />

        <main className='px-20 py-5'>
          <Banner
            image={member_banner}
            altText="Members banner"
          />
          {/*Filter*/}
          <Filter
            clear={"Limpar Filtro"}
            year={"Ano"}
            category={"Categoria"}
          />
          <CardMambersLayout />
        
        </main>

        <Footer />
      </div>
  );
}