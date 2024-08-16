// /Components/Libros/libro_A1-webp_fullHD/index.js

export const loadPages = async () => {
    const pages = {};
    for (let i = 1; i <= 135; i++) {
      const pageNumber = i.toString().padStart(3, '0');
      pages[`page${pageNumber}`] = (await import(`./page-${pageNumber}.webp`)).default;
    }
    return pages;
  };
  