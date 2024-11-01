# Deploy
[https://tep-frontend-tep.vercel.app/login](https://tep-frontend-tep.vercel.app/login)

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

# Guía para Git Flow y Estructura de Commits :computer:
Este documento explica cómo seguir un flujo de trabajo organizado con Git Flow. Aquí se detallan los pasos para crear ramas de características (features), correcciones (fixes), y resolución de errores (bugs), así como los estándares para escribir commits claros y concisos.

1. Rama Principal: ```development-frontend```<br/>
El proyecto utiliza una rama principal llamada  ```development-frontend```, que ya está creada en GitHub. Todos los colaboradores deben asegurarse de que esta rama esté actualizada antes de comenzar cualquier nuevo trabajo.

Para actualizar  ```development-frontend```, asegúrate de estar en la rama correcta y luego ejecuta:


 ``` bash
git checkout development-frontend
```
 ``` bash
git pull origin development-frontend
```

## 2. Creación de Ramas para Features, Fixes y Bugs

En Git Flow, cada tarea se desarrolla en su propia rama, partiendo de ```development-frontend```. Estas ramas son temporales y, al finalizar la tarea, deben fusionarse nuevamente en ```development-frontend```.

### Ramas de Feature
1. Asegúrate de estar en ```development-frontend``` y actualízala.

2. Crea una rama con el prefijo ```feature/``` seguido del nombre de la característica:
 ``` bash
git checkout -b feature/nueva-caracteristica
```
3. Desarrolla la característica en esta rama.
### Ramas de Fix
1. Actualiza la rama ```development-frontend```.
   
2. Crea una rama con el prefijo ```fix/``` seguido de la descripción del problema a resolver:
``` bash
checkout -b fix/arreglo-menor
```
3. Soluciona el problema en esta rama.

### Ramas de Bugs
1. Asegúrate de estar en ```development-frontend```.
   
2. Crea una rama para corregir el ```bug/```:
``` bash
git checkout -b bug/correccion-error
```

3. Realiza las correcciones necesarias.


Para cada cambio, sigue el estándar de commits que se detalla a continuación.

## 3. Estructura de Mensajes de Commits

Para facilitar el seguimiento del historial, todos los commits deben cumplir los siguientes requisitos:

- Prefijo: usa el tipo de cambio (feat, fix, bug, chore, refactor) para que quede claro qué tipo de commit es.
- Descripción breve: sé conciso; usa un máximo de 50 caracteres para describir el cambio.
- Cuerpo del mensaje (opcional): si necesitas dar contexto adicional, agrégalo en el cuerpo.

## Ejemplos de Commit

``` bash
git commit -m "feat: agregar búsqueda avanzada"
git commit -m "fix: corregir error de carga en perfil de usuario"
```
**Nota**: Evita usar puntos o caracteres especiales al final del mensaje de commit. El objetivo es que sean claros y legibles para todos los miembros del equipo

## 4. Fusiones y Cierre de Ramas
Una vez completada la tarea en tu rama ```(feature/, fix/, bug/)```, asegúrate de que esté actualizada con ```development-frontend```.

Fusiona tu rama de trabajo a ```development-frontend``` mediante un Pull Request en GitHub.

Sigue estas instrucciones para asignar revisores y agregar comentarios:

- **Asignar Code Reviewers**: Al crear el Pull Request, selecciona a los revisores del equipo que deben aprobar el cambio este se encuentra del lado derecho del proyecto ilustrando la siguiente imagen.

  
![image](https://github.com/user-attachments/assets/a24036b8-1012-47ba-9f18-d3619e86695d)

Al estar cerca del panel derecho , presionas el icon ```Settings``` o en forma de engranaje ![image](https://github.com/user-attachments/assets/cd6dd8fd-4a84-44d3-bf70-cfee75f7d78a) , para que se desplieguen los colaboradores del proyecto.

![image](https://github.com/user-attachments/assets/aa25f8bf-5e52-4258-a970-fdcdd8d5d506)

Al seleccionarlo quedara como ```CODE REVIEWER``` En este caso se puede asignar tanto a ```Carlos``` como a ```CamiloCR96```


![image](https://github.com/user-attachments/assets/a24036b8-1012-47ba-9f18-d3619e86695d)

Se Asignan asi mismos presionando el hipervinculo Assing Yourself y se asignaran a ustedes mismos.

![image](https://github.com/user-attachments/assets/e5a1662d-73da-484b-9ed6-865b560136e9)

![image](https://github.com/user-attachments/assets/a3723b95-1ded-49ab-83ca-7c17a90d805a)



  
- **Agregar Comentarios**: Incluye en el cuerpo del Pull Request una breve descripción de los cambios y cualquier detalle relevante.
Una vez revisado y aprobado, puedes cerrar la rama temporal.

![image](https://github.com/user-attachments/assets/6c16cb39-6d88-433e-810a-11f9408dbf8d)


Este flujo asegura que el proyecto se mantenga limpio y ordenado, permitiendo que los cambios se integren de forma estructurada.

**Nota**: Una vez aprobados y mergeados no se borraran para tener un seguimiento de donde se hicieron cambios en caso de algun ```bug/``` o se desee realizar un ```fix/``` o tener idea de en que seccion se implemento una ```feature/```

## -> Flujo donde se asignen comentarios a tu PR (Pull Request)

En la seccion inferior :point_down: del cuerpo del PR es posible se encuentre con un comentario despues de haber sido analizado por el ```CODE REVIEWER ASIGNADO``` de ser este el caso, por favor tomar los comentarios de manera inmediata y realizar los respectivos cambios, solo si usted el ```ASSIGNED``` considera que tiene un porque la implementacion del codigo, por favor responder al comentario con su justificacion, caso contrario en el considere que el comentario es acertado por favor  realice una reaccion al comentario con el emoji :thumbsup: para que se comprenda que implementara dichos cambios.

Los cambios se realizan a traves de un commit del mismo PR.

una vez terminado de abordar cada comentario, por favor reasigne al ```CODE REVIEWER```  de la siguiente forma:

![image](https://github.com/user-attachments/assets/212e578e-c242-4bf0-b930-c9f75d6ebd53)

presionar el icon de un ```ciclo``` ![image](https://github.com/user-attachments/assets/7a8f4cc2-4d03-487c-a2aa-edfb3271dd35) para volver a ser asginado y el ```CODE REVIEWER``` se encargue de revisar nuevamente su PR.


### **NOTA** : En caso de presentar algun inconveniente o presente dudas, comunicarse con el encargado del GIT FLOW del proyecto :computer: :fire: .
   
