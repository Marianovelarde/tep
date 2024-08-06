// /Components/PaginasEjemplo.js

import { useEffect, useState } from 'react';
import { loadPages } from '@/Components/Libros/libro_A2-webp_fullHD';

export default function PaginasEjemplo_2() {
  const [pages, setPages] = useState({});

  useEffect(() => {
    const fetchPages = async () => {
      const loadedPages = await loadPages();
      setPages(loadedPages);
    };

    fetchPages();
  }, []);

  return (
    <>
      {Object.keys(pages).map((key, index) => (
        <img key={index} src={pages[key]} alt={`pagina ${index + 1}`} width={1200} />
      ))}
    </>
  );
}
