//1. Función básica — Cálculo de impuestos
function calcularTotalCompra(precios) {
  // Variable para guardar la suma de todos los precios
  let subtotal = 0;
  // Array de precios con un ciclo for
  for (let i = 0; i < precios.length; i++) {
    // En cada vuelta, se va sumando el precio actual al subtotal
    subtotal = subtotal + precios[i];
  }

  // IVA multiplicando el subtotal por 0.12 (12%)
  const iva = subtotal * 0.12;
  // Total sumando el subtotal más el IVA
  const total = subtotal + iva;
  // Se devuelve un objeto con los tres valores calculados
  return {
    subtotal: subtotal,
    IVA: iva,
    total: total,
  };
}

const resultado = calcularTotalCompra([50, 50, 50]);
console.log("Ejercicio 1: Desglose de compra", resultado);

// 2. Función anónima — Conversión de unidades
// Convierte un arreglo de distancias en metros a kilómetros
function convertirDistancias(distancias) {
  // .map() para recorrer cada distancia y dividirla entre 1000
  return distancias.map(function (distancia) {
    return distancia / 1000; // Convierte metros a kilómetros
  });
}
// Array con distancias y se llama a la función
const distanciasEnKm = convertirDistancias([1000, 5000, 12000]);
// Muestra en consola las distancias convertidas
console.log("Ejercicio 2: Distancias en kilómetros:", distanciasEnKm);

// 3. Función flecha — Cálculo de descuentos
const precioFinal = (precio, descuento = 0.15) => {
  // Si el precio es mayor a 1000 aplica 20%, si no aplica 15%
  return precio <= 1000 ? precio - precio * descuento : precio - precio * 0.2;
};

// Precio original del producto
const precioOriginal = 1010;
// Llama a la función para obtener el precio con descuento
const precioConDescuento = precioFinal(precioOriginal);

console.log(
  "Ejercicio 3: Precio original:",
  precioOriginal,
  ", Precio con descuento:",
  precioConDescuento
);

//4. Parámetros predeterminados — Generación de mensajes
function enviarCorreo(
  destinatario = "soporte@empresa.com",
  mensaje = "Consulta general"
) {
  // Muestra en consola que se está simulando el envío de un correo
  console.log("Ejercicio 4: -Simulación de envío de correo- ");
  // Muestra el destinatario del correo
  console.log(`Para: ${destinatario}`);
  // Muestra el mensaje que se enviará
  console.log(`Mensaje: ${mensaje}`);
}
enviarCorreo();

// 5. Parámetros Rest — Procesamiento de valores variables
function calcularPromedio(...valores) {
  // Verifica que todos los elementos sean números
  if (!valores.every((valor) => typeof valor === "number")) {
    console.log("Error: todos los valores deben ser números");
    return; // Detiene la función si hay un valor no numérico
  }

  // Suma todos los valores recibidos
  let suma = 0;
  for (let i = 0; i < valores.length; i++) {
    suma = suma + valores[i];
  }

  // Calcula el promedio dividiendo la suma entre la cantidad de valores
  const promedio = suma / valores.length;

  // Devuelve el promedio con dos decimales
  return parseFloat(promedio.toFixed(2));
}

// Se llama a la función pasando varios números
const promedio = calcularPromedio(10, 20, 30, 40);
// Muestra el resultado en consola
console.log("Ejercicio 5: Promedio =", promedio);

// 6. Callbacks — Ejecución condicional de funciones
// Función principal que recibe el monto y una función callback
function ejecutarTransaccion(monto, callback) {
  // Verifica que el monto sea un número válido
  if (typeof monto !== "number" || !Number.isFinite(monto))
    throw new TypeError("monto debe ser número.");

  // Verifica que el callback sea una función
  if (typeof callback !== "function")
    throw new TypeError("callback debe ser una función.");

  // Ejecuta la función callback que calcula la comisión
  const { comision, montoFinal } = callback(monto);

  // Muestra los resultados en consola
  console.log(
    `Ejercico 6:\n Transacción: Monto inicial Q${monto.toFixed(
      2
    )} | Comisión aplicada Q${comision.toFixed(
      2
    )} | Monto final Q${montoFinal.toFixed(2)}`
  );

  // Devuelve un objeto con los valores finales
  return {
    comision: parseFloat(comision.toFixed(2)),
    montoFinal: parseFloat(montoFinal.toFixed(2)),
  };
}

// Callback 1: calcula comisión del 5% para transferencia
function comisionTransferencia(monto) {
  const comision = monto * 0.05; // 5% de comisión
  const montoFinal = monto - comision; // resta la comisión
  return { comision, montoFinal }; // retorna resultados
}

// Callback 2: calcula comisión del 2% para pago de servicio
function comisionPagoServicio(monto) {
  const comision = monto * 0.02; // 2% de comisión
  const montoFinal = monto - comision; // resta la comisión
  return { comision, montoFinal }; // retorna resultados
}

// Llamadas a la función principal con diferentes callbacks
ejecutarTransaccion(1000, comisionTransferencia);
ejecutarTransaccion(1000, comisionPagoServicio);

// 7. Función recursiva — Búsqueda jerárquica
// Estructura de carpetas y archivos simulada
const sistemaArchivosEjemplo = {
  nombre: "root",
  archivos: ["readme.md", "index.html"],
  subcarpetas: {
    docs: {
      nombre: "docs",
      archivos: ["guia.pdf"],
      subcarpetas: {
        images: {
          nombre: "images",
          archivos: ["logo.png"],
          subcarpetas: {},
        },
      },
    },
    src: {
      nombre: "src",
      archivos: ["app.js", "utils.js"],
      subcarpetas: {
        controllers: {
          nombre: "controllers",
          archivos: ["userController.js"],
          subcarpetas: {},
        },
      },
    },
  },
};

// Función recursiva que busca un archivo dentro de carpetas anidadas
function buscarArchivo(carpeta, nombreArchivo, rutaActual = "") {
  // Construye la ruta actual (acumula nombres de carpetas)
  const ruta = rutaActual ? `${rutaActual}/${carpeta.nombre}` : carpeta.nombre;

  // Busca si el archivo está en la carpeta actual
  if (carpeta.archivos.includes(nombreArchivo)) {
    console.log(`Archivo encontrado: ${ruta}/${nombreArchivo}`);
    return true; // lo encontró
  }

  // Si no está, recorre las subcarpetas
  for (const key in carpeta.subcarpetas) {
    const sub = carpeta.subcarpetas[key];
    const encontrado = buscarArchivo(sub, nombreArchivo, ruta); // llamada recursiva
    if (encontrado) return true; // si se encontró, detiene la búsqueda
  }

  // Si llega aquí, el archivo no está en esta carpeta ni sus subcarpetas
  return false;
}

// Ejemplos
console.log("Ejercicio 7: Búsqueda de archivos");
buscarArchivo(sistemaArchivosEjemplo, "logo.png");
buscarArchivo(sistemaArchivosEjemplo, "app.js");
buscarArchivo(sistemaArchivosEjemplo, "noExiste.txt");

// 8. Closure — Sesión de usuario
// Función principal que crea una sesión para un usuario
function crearSesion(usuario) {
  // Verifica que el nombre sea un texto válido
  if (typeof usuario !== "string" || usuario.trim() === "")
    throw new TypeError("usuario debe ser string no vacío.");

  let contador = 0; // Guarda cuántas acciones ha hecho el usuario

  // Retorna otra función que "recuerda" el contador
  return function registrarAccion(accion = "acción no especificada") {
    contador++; // Suma una acción
    console.log(`Ejercicio 8: [${usuario}] Acción #${contador}: ${accion}`); // Muestra el registro
    return contador; // Devuelve el número de acción
  };
}

// Crear sesiones para dos usuarios diferentes
const sesionIsabela = crearSesion("Isabela");
const sesionCarlos = crearSesion("Carlos");

// Simular acciones en consola
sesionIsabela("Inició sesión"); // Acción #1
sesionIsabela("Abrió configuración"); // Acción #2
sesionCarlos("Pagó factura"); // Acción #1
sesionIsabela("Cerró sesión"); // Acción #3

//9. Método dentro de objeto — Representación de en@dades
//Creacion de objeto con propiedades y metodos (funcion dentro de objetos)
const usuario = {
  nombre: "Isabela",
  edad: 26,
  presentarse() {
    console.log(
      "Ejercicio 9: Datos Actuales: Nombre:",
      this.nombre,
      ", Edad:",
      this.edad
    );
  },
  cumplirAnios() {
    console.log("Ejercicio 9: Cumplir Anios: ", (this.edad += 1));
  },
};
//Llamado a los metodos del objeto
usuario.presentarse();
usuario.cumplirAnios();

// 10. Función constructora — Modelado de entidades
function Producto(nombre, precio) {
  // Propiedades del producto
  this.nombre = nombre;
  this.precio = precio;

  // Método para aplicar descuento
  this.aplicarDescuento = function (porcentaje) {
    const descuento = this.precio * (porcentaje / 100); // calcula descuento
    return this.precio - descuento; // devuelve nuevo precio
  };
}

// Crear tres instancias (objetos) del producto
const producto1 = new Producto("Laptop", 1500);
const producto2 = new Producto("Teléfono", 800);
const producto3 = new Producto("Audífonos", 250);

// Mostrar precios antes y después del descuento
console.log("Ejercicio 10: Modelado de entidades\n");

console.log(`Producto: ${producto1.nombre}`);
console.log(`Precio original: Q${producto1.precio}`);
console.log(`Precio con 10% descuento: Q${producto1.aplicarDescuento(10)}\n`);

console.log(`Producto: ${producto2.nombre}`);
console.log(`Precio original: Q${producto2.precio}`);
console.log(`Precio con 15% descuento: Q${producto2.aplicarDescuento(15)}\n`);

console.log(`Producto: ${producto3.nombre}`);
console.log(`Precio original: Q${producto3.precio}`);
console.log(`Precio con 20% descuento: Q${producto3.aplicarDescuento(20)}\n`);

// 11. Función generadora — Secuencias controladas
// Crea una función generadora que produce tickets consecutivos
function* generadorTickets() {
  let id = 1; // Comienza desde el ticket 1
  while (true) {
    // Devuelve el ticket actual y luego aumenta el número
    yield `TICKET-${String(id++).padStart(4, "0")}`; // Formato: TICKET-0001
  }
}

// Crear un generador de tickets
const tickets = generadorTickets();

// Mostrar algunos tickets en la consola
console.log("Ejercicio 11: Generador de Tickets");
console.log(tickets.next().value); // TICKET-0001
console.log(tickets.next().value); // TICKET-0002
console.log(tickets.next().value); // TICKET-0003
console.log(tickets.next().value); // TICKET-0004

// 12. Función asíncrona — Manipulación de promesas
async function obtenerUsuarios() {
  const url = "https://jsonplaceholder.typicode.com/users"; // URL de la API

  try {
    // Espera la respuesta del servidor (promesa)
    const res = await fetch(url);

    // Verifica si la respuesta fue exitosa
    if (!res.ok) throw new Error(`HTTP error: ${res.status}`);

    // Convierte la respuesta a formato JSON
    const data = await res.json();

    // Muestra los nombres y correos de los usuarios
    console.log("Ejercicio 12: --- Usuarios obtenidos (nombre - correo) ---");
    data.forEach((u) => console.log(`${u.name} - ${u.email}`));

    return data; // Devuelve los datos obtenidos
  } catch (err) {
    // Captura errores (por ejemplo, si no hay internet)
    console.error("Error al obtener usuarios:", err.message);
    return null;
  }
}

// Ejecutar la función para ver los resultados en consola
// obtenerUsuarios(); // Ya se ejecuta dentro del main

// 13. Integrando las funciones — Función principal
// Función principal que ejecuta todo el programa
async function main() {
  console.log("\nINICIO DEL PROGRAMA PRINCIPAL");

  // Calcular total de compra (Ejercicio 1)
  console.log("\n--- Ejercicio 1: Cálculo de compra ---");
  const compra = calcularTotalCompra([100, 200, 50]);
  console.log("Resultado de compra:", compra);

  // Crear sesión de usuario y registrar acciones (Ejercicio 8)
  console.log("\n--- Ejercicio 8: Sesión de usuario ---");
  const sesion = crearSesion("Isabela");
  sesion("Inició sesión");
  sesion("Agregó productos al carrito");
  sesion("Finalizó la compra");

  // Generar tres tickets consecutivos (Ejercicio 11)
  console.log("\n--- Ejercicio 11: Generador de Tickets ---");
  const tickets = generadorTickets();
  console.log("Ticket generado:", tickets.next().value);
  console.log("Ticket generado:", tickets.next().value);
  console.log("Ticket generado:", tickets.next().value);

  // Obtener datos externos desde la API (Ejercicio 12)
  console.log("\n--- Ejercicio 12: Usuarios obtenidos desde API ---");
  await obtenerUsuarios();

  // Mostrar mensaje de finalización
  console.log("\nFIN DEL PROGRAMA");
}

// Ejecutar la función principal
main();
