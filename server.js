

const express = require('express');
const app = express();
const PORT = 3000;

// 1. Suma: recibe dos números y devuelve su suma
app.get('/suma/:a/:b', (req, res) => {
  const a = Number(req.params.a);
  const b = Number(req.params.b);
  res.send(`La suma es: ${a + b}`);
});

// 2. Resta: recibe dos números y devuelve la diferencia
app.get('/resta/:a/:b', (req, res) => {
  const a = Number(req.params.a);
  const b = Number(req.params.b);
  res.send(`La resta es: ${a - b}`);
});

// 3. Multiplicación: recibe dos números y devuelve el producto
app.get('/multiplicar/:a/:b', (req, res) => {
  const a = Number(req.params.a);
  const b = Number(req.params.b);
  res.send(`La multiplicación es: ${a * b}`);
});

// 4. División: recibe dos números y devuelve el cociente, validando división entre cero
app.get('/dividir/:a/:b', (req, res) => {
  const a = Number(req.params.a);
  const b = Number(req.params.b);
  if (b === 0) return res.send('Error: no se puede dividir entre cero');
  res.send(`La división es: ${a / b}`);
});

// 5. Saludo personalizado: recibe un nombre y devuelve un mensaje de bienvenida
app.get('/saludo/:nombre', (req, res) => {
  const nombre = req.params.nombre;
  res.send(`Hola ${nombre}, ¡bienvenido!`);
});

// 6. Edad futura: recibe la edad actual y calcula la edad dentro de 5 años
app.get('/edad-futura/:edad', (req, res) => {
  const edad = Number(req.params.edad);
  res.send(`En 5 años tendrás: ${edad + 5} años`);
});

// 7. Producto con descuento: recibe nombre y precio, aplica un 10% de descuento
app.get('/descuento/:producto/:precio', (req, res) => {
  const producto = req.params.producto;
  const precio = Number(req.params.precio);
  const final = precio - precio * 0.1;
  res.send(`El producto ${producto} con descuento vale: ${final}`);
});

// 8. Celsius a Fahrenheit: convierte temperatura de °C a °F
app.get('/celsius/:temp', (req, res) => {
  const temp = Number(req.params.temp);
  const f = (temp * 9/5) + 32;
  res.send(`La temperatura en Fahrenheit es: ${f}`);
});

// 9. COP a USD: convierte pesos colombianos a dólares según tasa fija
app.get('/cop-usd/:valor', (req, res) => {
  const valor = Number(req.params.valor);
  const tasa = 4000;
  res.send(`$${valor} COP equivalen a ${(valor / tasa).toFixed(2)} USD`);
});

// 10. Par o impar: verifica si un número es par o impar
app.get('/par-impar/:num', (req, res) => {
  const num = Number(req.params.num);
  const mensaje = num % 2 === 0 ? 'Es par' : 'Es impar';
  res.send(mensaje);
});

// 11. Promedio de tres notas: recibe tres números y devuelve su promedio
app.get('/promedio/:n1/:n2/:n3', (req, res) => {
  const { n1, n2, n3 } = req.params;
  const promedio = (Number(n1) + Number(n2) + Number(n3)) / 3;
  res.send(`El promedio es: ${promedio}`);
});

// 12. Calificación final: determina si la nota aprueba o reprueba
app.get('/calificacion/:nota', (req, res) => {
  const nota = Number(req.params.nota);
  const mensaje = nota >= 3 ? 'Aprueba' : 'Reprueba';
  res.send(`Resultado: ${mensaje}`);
});

// 13. Concatenar texto: une dos cadenas en una sola frase
app.get('/concat/:t1/:t2', (req, res) => {
  const { t1, t2 } = req.params;
  res.send(`Texto unido: ${t1} ${t2}`);
});

// 14. Validar contraseña: verifica si cumple longitud mínima de 8 caracteres
app.get('/pass/:clave', (req, res) => {
  const clave = req.params.clave;
  const cumple = clave.length >= 8 ? 'Válida' : 'No válida';
  res.send(`La contraseña es: ${cumple}`);
});

// 15. Datos de usuario: recibe nombre, apellido y edad y devuelve un mensaje completo
app.get('/usuario/:nombre/:apellido/:edad', (req, res) => {
  const { nombre, apellido, edad } = req.params;
  res.send(`Usuario: ${nombre} ${apellido}, Edad: ${edad}`);
});

// 16. Área de rectángulo: calcula área multiplicando base por altura
app.get('/area/:base/:altura', (req, res) => {
  const base = Number(req.params.base);
  const altura = Number(req.params.altura);
  res.send(`El área es: ${base * altura}`);
});

// 17. Número mayor: determina el mayor de tres números
app.get('/mayor/:a/:b/:c', (req, res) => {
  const { a, b, c } = req.params;
  const mayor = Math.max(Number(a), Number(b), Number(c));
  res.send(`El número mayor es: ${mayor}`);
});

// 18. Categoría de edad: clasifica según rango de edad
app.get('/categoria/:edad', (req, res) => {
  const edad = Number(req.params.edad);
  let categoria;
  if (edad < 12) categoria = 'Niño';
  else if (edad < 18) categoria = 'Adolescente';
  else if (edad < 60) categoria = 'Adulto';
  else categoria = 'Adulto mayor';
  res.send(`Categoría: ${categoria}`);
});

// 19. Simulación de pedido: calcula total a pagar según cantidad y precio unitario
app.get('/pedido/:producto/:cantidad/:precio', (req, res) => {
  const cantidad = Number(req.params.cantidad);
  const precio = Number(req.params.precio);
  const total = cantidad * precio;
  res.send(`Total a pagar por ${req.params.producto}: ${total}`);
});

// 20. Generar código de usuario: concatena nombre y documento para generar un código único
app.get('/codigo/:nombre/:documento', (req, res) => {
  const { nombre, documento } = req.params;
  res.send(`Código generado: ${nombre}${documento}`);
});

// Inicia el servidor
app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});