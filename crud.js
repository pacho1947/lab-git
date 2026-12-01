
const API = '/api/personajes';

const formulario = document.getElementById('formulario');
const tabla = document.getElementById('tablaPersonajes');

// Realizar solicitudes al servidor
async function solicitar(url, opciones = {}) {
    const respuesta = await fetch(url, opciones);
    const datos = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(datos.error || 'Error en la solicitud');
    }

    return datos;
}

// READ: para mostrar los personajes
async function cargarPersonajes() {
    try {
        const personajes = await solicitar(API);

        tabla.replaceChildren();

        personajes.forEach(personaje => {
            const fila = tabla.insertRow();

            [
                personaje.id,
                personaje.nombre,
                personaje.rol,
                personaje.descripcion
            ].forEach(valor => {
                fila.insertCell().textContent = valor;
            });

            const acciones = fila.insertCell();

            const editar = document.createElement('button');
            editar.textContent = 'Editar';
            editar.className = 'btn-editar';
            editar.onclick = () => editarPersonaje(personaje);

            const eliminar = document.createElement('button');
            eliminar.textContent = 'Eliminar';
            eliminar.className = 'btn-eliminar';
            eliminar.onclick = () => eliminarPersonaje(personaje.id);

            acciones.append(editar, eliminar);
        });
    } catch (error) {
        alert(error.message);
    }
}

// CREATE y UPDATE
formulario.addEventListener('submit', async (e) => {
    e.preventDefault();

    const id = document.getElementById('personajeId').value;

    const personaje = {
        nombre: document.getElementById('nombre').value.trim(),
        rol: document.getElementById('rol').value.trim(),
        descripcion: document.getElementById('descripcion').value.trim()
    };

    try {
        await solicitar(id ? `${API}/${id}` : API, {
            method: id ? 'PUT' : 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(personaje)
        });

        limpiarFormulario();
        await cargarPersonajes();

    } catch (error) {
        alert(error.message);
    }
});

// Cargar y editar los datos
function editarPersonaje(personaje) {
    document.getElementById('personajeId').value = personaje.id;
    document.getElementById('nombre').value = personaje.nombre;
    document.getElementById('rol').value = personaje.rol;
    document.getElementById('descripcion').value = personaje.descripcion;

    document.getElementById('btnGuardar').textContent =
        'Guardar cambios';

    formulario.scrollIntoView({ behavior: 'smooth' });
}

// DELETE: Eliminar personaje
async function eliminarPersonaje(id) {
    if (!confirm('¿Deseas eliminar este personaje?')) {
        return;
    }

    try {
        await solicitar(`${API}/${id}`, {
            method: 'DELETE'
        });

        limpiarFormulario();
        await cargarPersonajes();

    } catch (error) {
        alert(error.message);
    }
}

// Limpiar formulario
function limpiarFormulario() {
    formulario.reset();

    document.getElementById('personajeId').value = '';

    document.getElementById('btnGuardar').textContent =
        'Agregar personaje';
}

document.getElementById('btnCancelar')
    .addEventListener('click', limpiarFormulario);

// Mostrar datos al abrir la página
cargarPersonajes();
