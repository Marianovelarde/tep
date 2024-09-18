# Bienvenidos al back de TEP! <!-- omit in toc -->

# Índice de Contenidos <!-- omit in toc -->
- [Consideraciones para que el proyecto funcione correctamente](#consideraciones-para-que-el-proyecto-funcione-correctamente)
- [Endpoints Libro A1](#endpoints-libro-a1)
  - [Ejemplos de uso](#ejemplos-de-uso)
    - [GET todas las respuestas de un ejercicio --\> http://localhost:3000/api/bookAnswers/a1/1/3](#get-todas-las-respuestas-de-un-ejercicio----httplocalhost3000apibookanswersa113)
    - [GET una respuesta en particular --\> http://localhost:3000/api/bookAnswers/a1/2/4/1](#get-una-respuesta-en-particular----httplocalhost3000apibookanswersa1241)
    - [POST múltiples respuestas --\> http://localhost:3000/api/studentAnswers](#post-múltiples-respuestas----httplocalhost3000apistudentanswers)
    - [POST una única respuesta --\> http://localhost:3000/api/studentAnswers](#post-una-única-respuesta----httplocalhost3000apistudentanswers)
    - [PATCH actualizar una respuesta--\> http://localhost:3000/api/studentAnswers/66ccb0d33dfc324e947700ce](#patch-actualizar-una-respuesta---httplocalhost3000apistudentanswers66ccb0d33dfc324e947700ce)
  - [En el caso de los ejercicios que son para desarrollar:](#en-el-caso-de-los-ejercicios-que-son-para-desarrollar)
    - [POST guardar la respuesta --\> http://localhost:3000/api/studentAnswers](#post-guardar-la-respuesta----httplocalhost3000apistudentanswers)
    - [PATCH actualizar el campo 'isCorrect' --\> http://localhost:3000/api/studentAnswers/66ccb673add5f2c103de98dc](#patch-actualizar-el-campo-iscorrect----httplocalhost3000apistudentanswers66ccb673add5f2c103de98dc)
- [Manejo de errores](#manejo-de-errores)


# Consideraciones para que el proyecto funcione correctamente

- Crear en la raiz del proyecto un archivo .env

- En el directorio raiz se encuentra un archivo .env.example que detalla las variables de entorno a tener en cuenta para levantar el proyecto


# Endpoints Libro A1

| Método | URL                                      | Descripción                                                              | Parámetros                                      | Cuerpo de la Solicitud                  |
|--------|------------------------------------------|--------------------------------------------------------------------------|------------------------------------------------|-----------------------------------------|
| GET    | `/api/bookAnswers/:book/:chapter/:exerciseNum`                      | Muestra todas las respuestas correctas del ejercicio y unidad especificados                      | `book`: Libro,  `chapter`: N° de Unidad, `exerciseNum`: N° de ejercicio                                            | N/A                                     |
| GET    | `/api/bookAnswers/:book/:chapter/:exerciseNum/:answerNum`               | Muestra una sola respuesta correcta      | `book`: Libro, `chapter`: N° de Unidad, `exerciseNum`: N° de ejercicio, `answerNum`: N° de respuesta            | N/A                                     | 
| GET    | `/api/studentAnswers/:student_id`               | Muestra todas las respuestas del estudiante      | `student_id`: ID del estudiante            | N/A                                     | 
|POST    | `/api/studentAnswers`               | Guarda la/s respuesta/s del estudiante.    | N/A            |         `book`: Libro (obligatorio), `chapter`: N° de Unidad (obligatorio), `exerciseNum`: N° de ejercicio (obligatorio), `answerNum`: N° de respuesta (opcional: si se envía una sola respuesta), `studentAnswer`: Respuesta* (opcional, si se envía una sola respuesta), `studentAnswers`: Respuestas** (opcional, si se envían múltiples respuestas)                             |
|PATCH    | `/api/studentAnswers/:id`               | Actualiza la respuesta del estudiante      | `id`: Id de la respuesta           |         Json especificando el o los campos que se quieren actualizar                             |
|DELETE    | `/api/studentAnswers/:book/:chapter/:exerciseNum`               | Elimina todas las respuestas de un ejercicio    | `book`: Libro, `chapter`: N° de Unidad, `exerciseNum`: N° de ejercicio          |         N/A                             |

*Código de ejemplo para el body (única respuesta)
```json
{
  "book": "a1",
  "chapter": "2",
  "exerciseNum": "4",
  "answerNum": "1",
  "studentAnswer": "he"
}

```

**Código de ejemplo para el body (múltiples respuestas)

```json
{
  "book": "a1",
  "chapter": "1",
  "exerciseNum": "3",
  "studentAnswers": {
      "1": "informal",
      "2": "formal",
      "3": "informal",
      "4": "informal"
    }
}

```
## Ejemplos de uso
### GET todas las respuestas de un ejercicio --> http://localhost:3000/api/bookAnswers/a1/1/3

Respuesta:
```json
{
  "error": false,
  "data": [
    {
      "_id": "66be037713270ad489c4e822",
      "book": "a1",
      "chapter": "1",
      "exerciseNum": "3",
      "answerNum": "1",
      "answer": "Informal"
    },
    {
      "_id": "66be037713270ad489c4e823",
      "book": "a1",
      "chapter": "1",
      "exerciseNum": "3",
      "answerNum": "2",
      "answer": "Formal"
    },
    {
      "_id": "66be037713270ad489c4e824",
      "book": "a1",
      "chapter": "1",
      "exerciseNum": "3",
      "answerNum": "3",
      "answer": "Informal"
    },
    {
      "_id": "66be037713270ad489c4e825",
      "book": "a1",
      "chapter": "1",
      "exerciseNum": "3",
      "answerNum": "4",
      "answer": "Informal"
    }
  ]
}
```

### GET una respuesta en particular --> http://localhost:3000/api/bookAnswers/a1/2/4/1

Respuesta:

```json
{
  "error": false,
  "data": {
    "_id": "66be037713270ad489c4e855",
    "book": "a1",
    "chapter": "2",
    "exerciseNum": "4",
    "answerNum": "1",
    "answer": "He"
  }
}
```
### POST múltiples respuestas --> http://localhost:3000/api/studentAnswers

*Código de ejemplo para el body*

```json
{
  "book": "a1",
  "chapter": "1",
  "exerciseNum": "3",
  "studentAnswers": {
      "1": "informal",
      "2": "formal",
      "3": "informal",
      "4": "informal"
    }
}
```

*Respuesta:*

```json
{
  "error": false,
  "data": [
    {
      "_id": "66db3d08d12377a45ac41b3e",
      "student_id": "2",//Es solo un ejemplo para pruebas, oportunamente será el ID proveniente del token
      "book": "a1",
      "chapter": "1",
      "exerciseNum": "3",
      "answerNum": "1",
      "studentAnswer": "informal",
      "created_at": "2024-09-06T17:34:00.094Z",
      "updated_at": "2024-09-06T17:34:00.131Z",
      "isCorrect": true
    },
    {
      "_id": "66db3d08d12377a45ac41b3f",
      "student_id": "2",//Es solo un ejemplo para pruebas, oportunamente será el ID proveniente del token
      "book": "a1",
      "chapter": "1",
      "exerciseNum": "3",
      "answerNum": "2",
      "studentAnswer": "formal",
      "created_at": "2024-09-06T17:34:00.095Z",
      "updated_at": "2024-09-06T17:34:00.134Z",
      "isCorrect": true
    },
    {
      "_id": "66db3d08d12377a45ac41b40",
      "student_id": "2",//Es solo un ejemplo para pruebas, oportunamente será el ID proveniente del token
      "book": "a1",
      "chapter": "1",
      "exerciseNum": "3",
      "answerNum": "3",
      "studentAnswer": "informal",
      "created_at": "2024-09-06T17:34:00.095Z",
      "updated_at": "2024-09-06T17:34:00.125Z",
      "isCorrect": true
    },
    {
      "_id": "66db3d08d12377a45ac41b41",
      "student_id": "2",//Es solo un ejemplo para pruebas, oportunamente será el ID proveniente del token
      "book": "a1",
      "chapter": "1",
      "exerciseNum": "3",
      "answerNum": "4",
      "studentAnswer": "informal",
      "created_at": "2024-09-06T17:34:00.095Z",
      "updated_at": "2024-09-06T17:34:00.146Z",
      "isCorrect": true
    }
  ]
}
```

### POST una única respuesta --> http://localhost:3000/api/studentAnswers

*Respuesta:*

```json
{
  "error": false,
  "data": {
    "_id": "66ccb0d33dfc324e947700ce",
    "student_id": "2", //Es solo un ejemplo para pruebas, oportunamente será el ID proveniente del token
    "book": "a1",
    "chapter": "2",
    "exerciseNum": "4",
    "answerNum": "1",
    "studentAnswer": "she",
    "__v": 0,
    "isCorrect": false
  }
}
```
### PATCH actualizar una respuesta--> http://localhost:3000/api/studentAnswers/66ccb0d33dfc324e947700ce

```json
{
  "error": false,
  "data": {
    "_id": "66ccb0d33dfc324e947700ce",
    "student_id": "2",//Es solo un ejemplo para pruebas, oportunamente será el ID proveniente del token
    "book": "a1",
    "chapter": "2",
    "exerciseNum": "4",
    "answerNum": "1",
    "studentAnswer": "he",//Respuesta del estudiante actualizada
    "__v": 0,
    "isCorrect": true //Estado actualizado
  }
}
```

## En el caso de los ejercicios que son para desarrollar:

**Rol estudiante:**

### POST guardar la respuesta --> http://localhost:3000/api/studentAnswers

*Código de ejemplo para el body*
```json
{
  "book": "a1",
  "chapter": "2",
  "exerciseNum": "7",
  "answerNum": "1",
  "studentAnswer": "Respuesta del estudiante en un ejercicio para desarrollar"
}
```

*Respuesta*
```json
{
  "error": false,
  "data": {
    "_id": "66db3d6ad12377a45ac41b4f",
    "book": "a1",
    "chapter": "2",
    "exerciseNum": "7",
    "answerNum": "1",
    "studentAnswer": "Respuesta del estudiante en un ejercicio para desarrollar",
    "created_at": "2024-09-06T17:35:38.729Z",
    "updated_at": "2024-09-06T17:35:38.745Z",
    "isCorrect": false
  }
}
```
**Rol profesor**

### PATCH actualizar el campo 'isCorrect' --> http://localhost:3000/api/studentAnswers/66ccb673add5f2c103de98dc

*Código de ejemplo para el body*
```json
{
  "data": {
    "isCorrect": true,
    "feedback": "Devolución del profesor"
  }
}
```

*Respuesta*
```json
{
  "error": false,
  "data": {
    "_id": "66db3d6ad12377a45ac41b4f",
    "book": "a1",
    "chapter": "2",
    "exerciseNum": "7",
    "answerNum": "1",
    "studentAnswer": "Respuesta del estudiante en un ejercicio para desarrollar",
    "created_at": "2024-09-06T17:35:38.729Z",
    "updated_at": "2024-09-06T17:36:28.522Z",
    "isCorrect": true,
    "feedback": "Devolución del profesor"
  }
}
```

# Manejo de errores
Se sobrescribe el controlador de errores predeterminado de Express mediante la función resErrors.js, adaptándolo para que solo se muestren el código de estado y el mensaje correspondiente. En el archivo errors.js se pueden definir nuevos errores personalizados.

Por ejemplo, si se intenta acceder a una ruta inexistente:


**Status: 404 Not Found**
```json
{
  "error": true,
  "message": "Ruta inexistente"
}
```

Si los parámetros especificados no arrojan ninguna respuesta: http://localhost:3000/api/bookAnswers/a1/1/999

**Status: 400 Bad Request**
```json
{
  "error": true,
  "message": "No se encontró una respuesta para esos parámetros"
}
```