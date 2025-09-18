const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

const carrito = [
    { nombre: 'Monitor 20 pulgadas', precio: 500 },
    { nombre: 'Television 50 pulgadas', precio: 700 },
    { nombre: 'Tablet', precio: 300 },
    { nombre: 'Audifonos', precio: 200 },
    { nombre: 'Teclado', precio: 50 },
    { nombre: 'Celular', precio: 500 },
    { nombre: 'Bocinas', precio: 300 },
    { nombre: 'Laptop', precio: 800 }   
]

if (meses.includes('Diciembre')) {
    console.log('Si, ya pasamos el mes de Diciembre, estamos en Navidad');
} else {
    console.log('No, aun no es Navidad');
}

meses.forEach(function(mes) {
    if (mes === 'Diciembre') {
        console.log('Si, ya pasamos el mes de Diciembre, estamos en Navidad');
    }
});

meses.forEach(mes => {
    if (mes === 'Diciembre') {
        console.log('Si, ya pasamos el mes de Diciembre, estamos en Navidad');
    }
});

