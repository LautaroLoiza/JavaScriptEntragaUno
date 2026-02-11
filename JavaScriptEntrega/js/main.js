
const productos = [
	{ nombre: "CocaCola", precio: 20 },
	{ nombre: "Pepsi", precio: 35 },
	{ nombre: "Fernet", precio: 50 },
    {nombre: "Sprite", precio: 12}
];

let carrito = [];
let total = 0;


function mostrarProductos() {
	console.log("Productos disponibles:");
	productos.forEach((producto, i) => {
		console.log(`${i + 1}. ${producto.nombre} - $${producto.precio}`);
	});
}


function agregarAlCarrito() {
	let seguir = true;
	while (seguir) {
		mostrarProductos();
		let opcion = prompt(`¿Qué producto deseas agregar al carrito? \n -1 ${productos[0].nombre}\n -2 ${productos[1].nombre}\n -3 ${productos[2].nombre}\n -4 ${productos[3].nombre}  \n "Finalizar" para terminar`);
		if (opcion === null || opcion.toLowerCase() === 'Finalizar') {
			seguir = false;
		} else {
			let indice = parseInt(opcion) - 1;
			if (indice >= 0 && indice < productos.length) {
				carrito.push(productos[indice]);
				total += productos[indice].precio;
				alert(`Agregaste ${productos[indice].nombre} al carrito. Total: $${total}`);
			} else {
				alert("Opción no válida. Intenta de nuevo.");
			}
		}
	}
}


function mostrarResumen() {
	if (carrito.length === 0) {
		alert("No agregaste productos al carrito.");
		return;
	}
	let resumen = "Productos en tu carrito:\n";
	carrito.forEach((prod, i) => {
		resumen += `${i + 1}. ${prod.nombre} - $${prod.precio}\n`;
	});
	resumen += `Total a pagar: $${total}`;
	alert(resumen);
}


console.log("Bienvenido a mi tienda virtual");
if (confirm("¿Quieres iniciar compras?")) {
	agregarAlCarrito();
	mostrarResumen();
} else {
	alert("¡Gracias por comprar!!");
}
