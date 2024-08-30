import axios from "axios";
import { toast } from "react-hot-toast";



// Modo de uso:
// Implementar en nuestros componentes execises modal useParams() de la siguiente manera:
// const { unit, book } = useParams();
// Mediante destructuring, obtendremos libro y unidad de donde estamos enviando dicho ejercicio.
// Adicionalmente, deberemos pasar un id que corresponderá al número de ejercicio que estamos enviando.
// Importaremos la función "SendExcerciseService"
// Y la aplicaremos al submit de formulario pasándole dichos parámetros.
// Ejemplo :
// function sendResponses() {
//   SendExcerciseService(book, unit, 1, responsesForm);
// }
// Esto disparará una función asincrónica que enviará el formulario lleno a backend.

async function SendExcerciseService(book, unit, id, exercises) {
    console.log('Se dispara');

    const url = "https://tu-backend-api.com/endpoint"; // Cambia esto a la URL correcta de tu backend
    const isComplete = Object.values(exercises).every(value => value !== '');

    if (isComplete) {
        try {
            const response = await axios.post(`${url}/${unit}`, {
                id,
                ...exercises
            });

            toast.success('Respuesta enviada exitosamente!');
            console.log("Data:", response.data);
        } catch (error) {
            console.error("Error:", error);
            toast.error("¡Auch! Algo salió mal..");
        }
    } else {
        toast.error('Todos los campos son obligatorios');
    }
}

export default SendExcerciseService;