import axios from "axios";
import { toast } from "react-hot-toast";



// Modo de uso:
// Implementar en nuestros componentes exercises de la siguiente manera:
//importarciones: 

// import { useParams } from 'react-router-dom'
// import { SendExercisesHandler } from '../../../utils/SendExercisesHandler'

// Desestructurar propiedades recibidas por params y crear constante con numero de ejercicio que estén haciendo
// const { unit, book } = useParams();
// const numExercise= 4;

//Luego del return de "Component", abrazar a todas las etiquetas con un componente "Box",
//Este deberá recibir las siguiente propiedades: component='form', id:'form', onSubmit={(e)=> SendExercisesHandler(e, book, unit, numExcercise, answers)}

//Con todas estas indicasiones y pasando su objeto con las propiedades valor llenas, debiera de mostrarles
//en pantalla "Ouch, hubo un problema". Esto es debido, a que aún no hemos conectado con backend.
// Esto disparará una función asincrónica que enviará el formulario lleno a backend.
//En caso de que alguna prop,valor esté vacía, una "Toast" aparecerá en pantalla, señalandoles que "Todos los campos son obligatorios" (Cualquiera de estos dos mensajes, son buena señal de que incorporaron bien la funcion).

async function SendExerciseService(book, unit, id, exercises) {
    console.log('Se dispara');
    console.log(book, unit, id, exercises);
    const url = "https://tu-backend-api.com/endpoint"; // Cambia esto a la URL correcta de tu backend
    const isComplete = Object.values(exercises).every(value => value !== ''|| value !== null);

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

export default SendExerciseService;
