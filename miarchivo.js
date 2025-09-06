let productos = [];
let ultimoId = 0;

function crearProducto(nombre, precio, cantidad) {
  let producto = {
    id: ++ultimoId,
    nombre: nombre,
    precio: parseFloat(precio),
    cantidad: parseInt(cantidad),
    subtotal: calcularSubtotal(precio, cantidad),
  };
  return producto;
}

function calcularSubtotal(precio, cantidad) {
  return precio * cantidad;
}

function agregarProducto() {
  let nombre = prompt("Ingrese el nombre del producto:");
  let precio = prompt("Ingrese el precio del producto:");
  let cantidad = prompt("Ingrese la cantidad del producto:");

  if (nombre && precio && cantidad) {
    let nuevoProducto = crearProducto(nombre, precio, cantidad);
    productos.push(nuevoProducto);
    alert(`Producto agregado: ${nuevoProducto.nombre}`);
  } else {
    alert("Debe completar todos los campos.");
  }
}

// Función que muestra los productos en la consola
function mostrarProductos() {
  if (productos.length === 0) {
    alert("No hay productos cargados.");
  } else {
    console.log("Lista de productos:");
    for (let i = 0; i < productos.length; i++) {
      let p = productos[i];
      console.log(
        `ID: ${p.id}, Nombre: ${p.nombre}, Precio: $${p.precio}, Cantidad: ${p.cantidad}, Subtotal: $${p.subtotal}`
      );
    }
  }
}

let continuar = true;

while (continuar) {
  let opcion = prompt(
    "Elija una opción:\n1 - Agregar producto\n2 - Mostrar productos en consola\n3 - Salir"
  );

  if (opcion === "1") {
    agregarProducto();
  } else if (opcion === "2") {
    mostrarProductos();
  } else if (opcion === "3") {
    continuar = false;
    alert("Programa finalizado.");
  } else {
    alert("Opción no válida.");
  }

  if (continuar) {
    continuar = confirm("¿Desea continuar?");
  }
}
