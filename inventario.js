let productos = ["Mouse", "Teclado", "Monitor", "Audifonos"];

//_______________Paso 2 Recorrer inventario_______________
function mostrarInventario (arreglo) {
for (let i=0 ; i < arreglo.length; i++){
    console.log (arreglo[i]);
}
}// function mostrarInventario

mostrarInventario (productos);

// ___________________Paso 3 agregar producto______________________

function agregarProducto (arreglo, nuevoElemento){
  return arreglo.push(nuevoElemento);

}// agregarProducto

let agregado = "Bocina";
agregarProducto(productos, agregado);
console.log (`Se agrega el producto: ${agregado}`);
console.log (`Se agrega un nuevo elemento y, el inventario queda: ${productos}`);

// ______________ Paso 4 Eliminar último elemento________________________

function eliminarUltimoProducto (arreglo){
arreglo.pop ();
}// agregarProducto
eliminarUltimoProducto(productos);
console.log (`Eliminando el último elemento queda: ${productos}`);

//_________________Paso 5 Reemplazar producto______________________

function remplazarProducto (arreglo, index,nuevoE){
return arreglo.splice (arreglo, index , nuevoE);
} // function remplazarProducto

console.log (`Se reemplaza el producto: ${productos [1]}`);
remplazarProducto (productos, 1, "Tablet");
console.log(`El producto del índice 1 fue reemplazado y el inventario queda como: ${productos}`);
// ______________Paso 6 Buscar Producto _________________

function buscarProducto (arreglo, producto){
if ( (arreglo.indexOf(producto)) < 0 ) {
    return `El inventario no contiene el producto`;
} else { 
    
return arreglo.indexOf(producto) ; 

}
}// function buscarProducto

let productoBuscado = "Monitor"
console.log (`En el inventario ${productos}, ${productoBuscado} está en el índice: ${buscarProducto(productos, productoBuscado)}`) ;

// ______________ Paso 7: Ordenar inventario_____________


function ordenarProducto (arreglo){
return arreglo.sort;
} // function ordenarProducto

ordenarProducto(productos);
console.log(`El inventario ordenado queda como: ${productos}`);

//_____________________________Paso 8: Mostrar Cantidad_______________-

function mostrarCantidad(arreglo){
return console.log(`La longitud del arreglos es: ${arreglo.length}`);
}// mostrarCantidad

mostrarCantidad(productos);