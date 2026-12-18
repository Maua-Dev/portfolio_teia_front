import { GoArrowUp } from 'react-icons/go';

export function ScrollToTopButton() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' }); // scroll up
  };

  return (
    // 'mt-[300px]' sets the height at which it begins from the top
    // 'sticky bottom-6' makes it stick to the screen and stop automatically before the footer
    <button
      type="button"
      onClick={scrollToTop}
      className="sticky bottom-6 z-50 ml-auto mr-6 mt-[300px] flex items-center gap-2 rounded-full bg-[#272152] px-4 py-2 text-white cursor-pointer"
    >
      <span>Ir para o topo</span>
      
      <GoArrowUp className="font-bold" />
    </button>
  );
}