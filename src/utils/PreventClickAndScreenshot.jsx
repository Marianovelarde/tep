import { useEffect } from 'react';
import { toast } from 'react-hot-toast';

export default function PreventClickAndScreenshot({ children }) {
  const alertMsg = () => {
    toast.dismiss(); // Evitar que los toasts se acumulen
    toast.error('Esta deshabilitada la copia de contenido en esta página', {
      position: 'bottom-center',
      style: {
        background: '#555555',
        color: '#ffffff',
        fontWeight: 600,
        letterSpacing: '.5px',
      },
    });
  };

  useEffect(() => {
    let overlay = null;

    const handleContextMenu = (event) => {
      event.preventDefault();
      alertMsg();
    };

    const handleKeyDown = (event) => {
      const { ctrlKey, key, shiftKey } = event;

      // Si se presiona "Print Screen", mostrar un overlay
      if (key === 'PrintScreen') {
        event.preventDefault();
        // Mostrar una capa sobre la pantalla
        overlay = document.createElement('div');
        overlay.style.position = 'fixed';
        overlay.style.top = 0;
        overlay.style.left = 0;
        overlay.style.width = '100vw';
        overlay.style.height = '100vh';
        overlay.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
        overlay.style.zIndex = 9999;
        document.body.appendChild(overlay);
        alertMsg();
      }

      // Bloquear combinaciones comunes para copiar/guardar contenido
      if (
        (ctrlKey && (key === 'p' || key === 'c')) ||  
        (ctrlKey && shiftKey && key === 's')         
      ) {
        event.preventDefault();
        alertMsg();
      }
    };

    const handleKeyUp = (event) => {
      // Eliminar la capa de overlay cuando se suelta la tecla Print Screen
      if (event.key === 'PrintScreen' && overlay) {
        document.body.removeChild(overlay);
        overlay = null;
      }
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('keyup', handleKeyUp);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  return <>{children}</>;
}
