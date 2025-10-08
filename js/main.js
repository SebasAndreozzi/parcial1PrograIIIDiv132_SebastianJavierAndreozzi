
//Creo un array llamado "frutas" con 13 objetos "fruta" como pide la consigna
const frutas = [
  { id: 1, nombre: "arandano", precio: 5000, ruta_img: "img/arandano.jpg" },
  { id: 2, nombre: "banana", precio: 1000, ruta_img: "img/banana.jpg" },
  { id: 3, nombre: "frambuesa", precio: 4000, ruta_img: "img/frambuesa.png" },
  { id: 4, nombre: "frutilla", precio: 3000, ruta_img: "img/frutilla.jpg" },
  { id: 5, nombre: "kiwi", precio: 2000, ruta_img: "img/kiwi.jpg" },
  { id: 6, nombre: "mandarina", precio: 800, ruta_img: "img/mandarina.jpg" },
  { id: 7, nombre: "manzana", precio: 1500, ruta_img: "img/manzana.jpg" },
  { id: 8, nombre: "naranja", precio: 9000, ruta_img: "img/naranja.jpg" },
  { id: 9, nombre: "pera", precio: 2500, ruta_img: "img/pera.jpg" },
  { id: 10, nombre: "anana", precio: 3000, ruta_img: "img/anana.jpg" },
  { id: 11, nombre: "pomelo-amarillo", precio: 2000, ruta_img: "img/pomelo-amarillo.jpg" },
  { id: 12, nombre: "pomelo-rojo", precio: 2000, ruta_img: "img/pomelo-rojo.jpg" },
  { id: 13, nombre: "sandia", precio: 2000, ruta_img: "img/sandia.jpg" }
];

//uso el getElementById para poder manipular la etiqeta con el id "contenedorDatosAlumno".
let contendorDatosAlumno = document.getElementById("contenedorDatosAlumno");

//uso el getElementById para poder manipular la etiqeta con el id "barraBusqueda".
let barraBusqueda = document.getElementById("barraBusqueda");

//uso el getElementById para poder manipular la etiqeta con el id "contenedorProductos".
let contenedorProductos = document.getElementById("contenedorProductos");

//Creo un array donde se almacenaran los productos que se añadan al carrito. En caso de haber un carrito guardado en el navegador, reemplaza el array vacío por el carrito que haya.
let carrito = [];
if(JSON.parse(localStorage.getItem("carrito"))){
    carrito = JSON.parse(localStorage.getItem("carrito"));
}

//uso el getElementById para poder manipular la etiqeta con el id "contenedorCarrito".
let contenedorCarrito = document.getElementById("contenedorCarrito");

//uso el getElementById para poder manipular la etiqeta con el id "contenedorContadorCarrito".
let contendorContadorCarrito = document.getElementById("contenedorContadorCarrito");

/*Interpreto de la consigna que quiere que cree el objeto "alumno" dentro de la función porque lo pide dentro de los pasos y el último paso dicce "Todo esto debe ser parte de la funcion imprimirDatosAlumno()"
Creo un string definido con backticks usando etiquetas de HTML para inserarlo en el documento y que los datos se muestren en el <nav>. Para esto cree un <div> contenedor de estos datos en el nav para poder estilarlo más comodamente.
Finalmente imprimo los mismos datos por consola. Lo hice 2 veces porque en un paso pide que imprima todos los datos una vez creado el objeto. Pero después pide que imprima en consola el nombre y apellido de nuevo.*/
function imprimirDatoAlumno(){
    const alumno = {
        dni : 42822064,
        nombre : "Sebastian Javier",
        apellido: "Andreozzi"
    };
    console.log(`${alumno.nombre} ${alumno.apellido} ${alumno.dni}`);

    let datosAlumno = `${alumno.nombre} ${alumno.apellido}</p>`;
    
    console.log(`${alumno.nombre} ${alumno.apellido}`);
    contendorDatosAlumno.innerHTML = datosAlumno;
}

/*Creo la funcion mostrarContadorCarrito() porque me doy que cuenta que para mostrarlo desde el principio, haya o no un carrito, y actualizarlo siempre que se agrega o quita un producto voy a tener que incluirlo en varias otras funciones. Elijo hacerlo con una función flecha porque es una sola linea de codigo y me parece menos engorroso*/
const mostrarContadorCarrito = () => contenedorContadorCarrito.innerHTML = `<p>Carrito: ${carrito.length} productos</p>`;

/*Creo una función "mostrarProductos()" la cual recibirá un array de objetos y sumará a la variable "cartaProducto" cada uno de esos productos convertidos a formato card-product usando las etiquetas HTML que pide la consigna, para luego inyectarlos en el HTML.
Agrego la funcionalidad de agregarACarrito() a la etiqueta <button> agregandole un evento "onclick" y pasandole el id del producto que agrega para asegurarme que al clickear el botón agregue el producto que corresponde.
*/
function mostrarProductos(array) {
  let cartaProducto = "";

  array.forEach((producto) => {
    cartaProducto += `
            <div class="card-producto">
                <img src="${producto.ruta_img}" alt="${producto.nombre}" />
                <h3>${producto.nombre}</h3>
                <p>$ ${producto.precio}</p>
                <button onclick="agregarACarrito(${producto.id})">Agregar al carrito</button>
            </div> `;
  });

  contenedorProductos.innerHTML = cartaProducto;
  mostrarContadorCarrito();
}

/*Creo una función "filtrarProductos()" que toma el valor del input de la barra busqueda en la variable "valorBusqueda" y lo usa para comparar los nombres de los objetos "fruta" en el array de productos "frutas" usando el método .filter() para que guarde en un nuevo array los elementos que coinciden.
En la condición de comparación del filter uso el método .startsWith() para que vaya tomando solo los elementos cuyo nombre empieza con el valorBusqueda.
Después le agregué un eventListener al barraBusqueda que espere a que el usuasrio escriba (o suelte una tecla presionada) sobre la barra de busqueda para llamar a filtrarProductos()*/
function filtrarProductos(){
    let valorBusqueda = barraBusqueda.value;
    
    let productosFiltrados = frutas.filter(f => f.nombre.startsWith(valorBusqueda));

    mostrarProductos(productosFiltrados);
}
barraBusqueda.addEventListener("keyup", () => {
    filtrarProductos();
});

/*Creo la función agregarACarrito() que recibe el id del producto y agrega el producto correspondiente al final del array "carrito" con el método push. Luego muestra el estado final del carrito por consola.
Agrego la función monstrarCarrito() para que una vez agregado un producto, se visualise el carrito y se vaya actualizando con cada producto agregado*/
function agregarACarrito(id){

    let productoAgregar = frutas.find(f => f.id === id);

    carrito.push(productoAgregar);

    console.log(carrito);

    mostrarCarrito();
}

/*Creo la función monstrarCarrito() que crea  una variable "cartaCarrito" donde se almacenaran las cartas de los productos existentes en el array carrito con el formato de etiquetas pedido en la consigna. Como dicho formato pide que sean elementos de una lista (<li>), deben estar contenidos en un <ol> o <ul>. Elijo utilizar <ul>. Para eso, "cartaCarrito" ya se inicializa con la etiqueta de apertura y, una vez agregados todos los elementos, se le suma la etiqueta de cierre y se inyecta al HTML usando innerHTML.
Agrgo el evento onclick en el boton-eliminar para que llame a la función eliminarElemento().Utilizo el índice que proporciona el forEach() para poder usarlo en el llamado de la función y que así elimine el elemento correspondiente.
Agrego una etiqueta <p> que uso para mostrar y actualizar el precio total de los productos en el carrito.
Agrego el boton-vaciarCarrito con el evento onclick para que, al hacer click, llame a la función vaciarCarrito().
Agrego un localStorage.setItem() para que, tanto cuando agrego como cuando elimino productos del carrito,lo vaya actualizando en el almacenamiento del navegador. Para esto uso JSON.stringify() para guardar el array completo como un string en formato JSON.*/
function mostrarCarrito(){
    let cartaCarrito = `<h2>Carrito</h2><ul>`;
    let totalPrecio = 0;
    carrito.forEach((element, i) => {
        totalPrecio += element.precio;
        cartaCarrito += `
                <li class="bloque-element">
                <p class="nombre-element">${element.nombre} - $${element.precio}</p>
                <button class="boton-eliminar" onclick='eliminarElemento(${i})'>Eliminar</button>
                </li>`;
    });

    cartaCarrito += `</ul><p>Total: $${totalPrecio}</p><button class="boton-vaciarCarrito" onclick='vaciarCarrito()'>Vaciar carrito</button>`

    contenedorCarrito.innerHTML = cartaCarrito;
    mostrarContadorCarrito();

    localStorage.setItem("carrito", JSON.stringify(carrito));
}

/*Creo una función eliminarElemento() que recibe un indice y, usando el método de arrays .splice(), elimina el elemento del array carrito que se encuentre en ese indice. A su vez, checkea si, después de eliminado, queda algún elemento en el carrito. De ser así lo muestra, de lo contrario llama a la función vaciarCarrito() para que deje de mostrar el HTML, actualice el contadorCarrito y elimine el carrito vacío del almacenamiento del navegador.*/
function eliminarElemento(indice){
    carrito.splice(indice, 1);

    if(carrito.length === 0){
        vaciarCarrito();

    }else{
        mostrarCarrito();
    }
    
}

/*Creo una función vaciarCarrito que reasigna el valor de la variable "carrito" a un array vacío. A su vez limpia el HTML dentro del contedorCarrito haciendo una inyección vacía.
Agrego el localStorage.removeItem() para que, al vaciar el carrito, tambien lo borre del almacenamiento del navegador para que, al volver a cargar la página o iniciar un carrito nuevo, no use el carrito viejo.*/
function vaciarCarrito(){
    carrito = [];
    contenedorCarrito.innerHTML = "";
    localStorage.removeItem("carrito");
    mostrarContadorCarrito();
}

/*Creo una función ordenarProductosPrecio() que, haciendo un bubbles sort, ordene la lista de menor precio a mayor precio*/
function ordenarProductosPrecio(){

    for (let i = 0; i < frutas.length - 1; i++) {
        for (let j = 0; j < frutas.length - 1 - i; j++) {
            if (frutas[j].precio > frutas[j + 1].precio) {
            
            let temp = frutas[j];
            frutas[j] = frutas[j + 1];
            frutas[j + 1] = temp;
            }
        }
    };

    mostrarProductos(frutas);
}

/*Creo una función ordenarProductosPrecio() que, haciendo un bubbles sort, ordene la lista alfabéticamente por nombre. Uso el método de strings .toLowerCase() porque se que al comparar 2 strings los compara por el valor en tabla ascii de los caractéres y la misma letra en mayuscula o minúsula tienen distinto valor, por lo que podría afectar el ordenado.*/
function ordenarProductosNombre(){

    for (let i = 0; i < frutas.length - 1; i++) {
        for (let j = 0; j < frutas.length - 1 - i; j++) {
            if (frutas[j].nombre.toLocaleLowerCase() > frutas[j + 1].nombre.toLocaleLowerCase()) {
            
            let temp = frutas[j];
            frutas[j] = frutas[j + 1];
            frutas[j + 1] = temp;
            }
        }
    };

    mostrarProductos(frutas);
}

//Creo la función "init" que usaré para ejecutar las funciones deseadas en la inicialización.
function init(){
    
    imprimirDatoAlumno();
    mostrarProductos(frutas);
    if (carrito.length > 0){
        mostrarCarrito();
    }

}

//Llamo a init() para ejecutar las funciones de inicialización.
init();