// Obtener los productos al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    fetch('/api/productos')
        .then(response => response.json())
        .then(data => {
            const listaProductos = document.getElementById('listaProductos');
            data.productos.forEach(producto => {
                const li = document.createElement('li');
                li.textContent = `${producto.nombre} - Cantidad: ${producto.cantidad} - Precio: $${producto.precio}`;
                listaProductos.appendChild(li);
            });
        });
});

// Agregar un nuevo producto
document.getElementById('formProducto').addEventListener('submit', (e) => {
    e.preventDefault();

    const nombre = document.getElementById('nombre').value;
    const cantidad = document.getElementById('cantidad').value;
    const precio = document.getElementById('precio').value;

    const newProduct = { nombre, cantidad, precio };

    fetch('/api/productos', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(newProduct),
    })
    .then(response => response.json())
    .then(data => {
        // Limpiar el formulario
        document.getElementById('nombre').value = '';
        document.getElementById('cantidad').value = '';
        document.getElementById('precio').value = '';

        // Actualizar la lista de productos
        const listaProductos = document.getElementById('listaProductos');
        const li = document.createElement('li');
        li.textContent = `${newProduct.nombre} - Cantidad: ${newProduct.cantidad} - Precio: $${newProduct.precio}`;
        listaProductos.appendChild(li);
    });
});
