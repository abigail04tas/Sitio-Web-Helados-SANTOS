document.addEventListener('DOMContentLoaded', () => {
    // Array para almacenar los items del carrito
    let carrito = [];

    // Obtener referencias a elementos del DOM
    const botonesAgregar = document.querySelectorAll('.agregar-carrito');
    const carritoItems = document.getElementById('carrito-items');
    const totalCarritoSpan = document.getElementById('total-carrito');
    const botonPagar = document.getElementById('pagar-simulacro');

    // Función para actualizar la vista del carrito
    const actualizarCarrito = () => {
        carritoItems.innerHTML = '';
        let total = 0;

        if (carrito.length === 0) {
            carritoItems.innerHTML = '<p>Tu carrito está vacío.</p>';
        } else {
            carrito.forEach((item, index) => {
                // Crear el elemento div para el item del carrito
                const divItem = document.createElement('div');
                divItem.innerHTML = `
                    <span>${item.nombre} - <strong>$${item.precio.toFixed(2)}</strong></span>
                    <button class="eliminar-item" data-index="${index}">Eliminar</button>
                `;
                carritoItems.appendChild(divItem);
                
                // Sumar al total
                total += item.precio;
            });
        }
        
        // Actualizar el total visible
        totalCarritoSpan.textContent = total.toFixed(2);
    };

    // Función para agregar un item al carrito
    const agregarItem = (e) => {
        const saborDiv = e.target.closest('.sabor');
        const nombre = saborDiv.dataset.nombre;
        // Convertir el precio de string (del HTML) a número
        const precio = parseFloat(saborDiv.dataset.precio);
        
        carrito.push({ nombre, precio });
        
        // Mostrar mensaje de confirmación
        alert(`¡"${nombre}" agregado al carrito!`);
        
        // Actualizar la vista del carrito
        actualizarCarrito();
    };

    // Función para eliminar un item del carrito
    const eliminarItem = (e) => {
        if (e.target.classList.contains('eliminar-item')) {
            const index = e.target.dataset.index;
            carrito.splice(index, 1); // Elimina 1 elemento en la posición 'index'
            actualizarCarrito();
        }
    };

    // Función para el botón Pagar
    const terminarSimulacro = () => {
        if (carrito.length > 0) {
            const total = document.getElementById('total-carrito').textContent;
            alert(`✅ ¡Pago Simulacro Exitoso! \n\nTotal pagado: $${total}\n\nGracias por tu compra. El simulacro ha finalizado.`);
            // Opcionalmente, vaciar el carrito después de pagar
            carrito = [];
            actualizarCarrito();
        } else {
            alert('❌ Tu carrito está vacío. ¡Añade un sabor antes de pagar!');
        }
    };

    // Asignar Event Listeners
    botonesAgregar.forEach(button => {
        button.addEventListener('click', agregarItem);
    });

    carritoItems.addEventListener('click', eliminarItem);

    botonPagar.addEventListener('click', terminarSimulacro);

    // Inicializar la vista del carrito
    actualizarCarrito();
});