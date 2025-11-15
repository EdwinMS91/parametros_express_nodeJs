# Proyecto Servidor con Express

## Descripción del proyecto
Servidor web usando Node.js y Express que ofrece 20 rutas funcionales para operaciones matemáticas, manipulaciones de texto, validaciones y simulaciones básicas. Cada ruta recibe parámetros desde la URL y devuelve la respuesta en texto.

## Nombre del aprendiz
EDWIN GIOVANY MONTENEGRO SALAZAR

## Ejemplos de rutas

Ruta	     Ejemplo en navegador
Suma	        http://localhost:3000/suma/10/5
Resta	        http://localhost:3000/resta/15/4
Multiplicación	http://localhost:3000/multiplicacion/4/7
División	    http://localhost:3000/division/20/5
Saludo	        http://localhost:3000/saludo/Edwin
Edad futura	    http://localhost:3000/edadfutura/22
Descuento	    http://localhost:3000/descuento/Celular/900000
Celsius → Fahrenheit	http://localhost:3000/temperatura/30
COP → USD	    http://localhost:3000/usd/500000
Par o impar	    http://localhost:3000/parimpar/18

Promedio	        http://localhost:3000/promedio/3/4/5
Calificación	    http://localhost:3000/calificacion/2.8
Concatenar texto	http://localhost:3000/concatenar/Hola/Mundo
Validar contraseña	http://localhost:3000/password/miClave123
Datos usuario	    http://localhost:3000/usuario/Ana/Pérez/25
Área rectángulo	    http://localhost:3000/area/5/7
Número mayor	    http://localhost:3000/mayor/7/15/3
Categoría edad	    http://localhost:3000/categoria/67
Simulación pedido	http://localhost:3000/pedido/Camiseta/3/45000
Código usuario	    http://localhost:3000/codigo/Carlos/1088004433

## Instrucciones para ejecutar el servidor
1. Asegúrate de tener instalado Node.js.
2. Clona el repositorio o copia los archivos a tu computadora.
3. Abre la terminal en la carpeta del proyecto.
4. Instala Express:  
   ```bash
   npm install express
5. Ejecuta el servidor:

bash
Copiar código
node server.js
6. Abre tu navegador y prueba las rutas usando http://localhost:3000/ seguido de la ruta y parámetros.