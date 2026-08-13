import { obtenerPorId, eliminar, actualizar, registrar, cargar } from "../service/mantenimientoService.js";     

const tabla = document.getElementById("tabla");
const frmAddSolicitud = document.getElementById("frmAddMantenimiento");
const idSolicitud = document.getElementById("idSolicitud");
const txtArea = document.getElementById("txtArea");
const txtDescrpcion = document.getElementById("txtDescripcion")
const txtFechaSolicitud = document.getElementById("txtFechaSolicitud");
const txtPrioridad = document.getElementById("txtPrioridad");
const btnGuardar = document.getElementById("btnGuardar");
const btnCancelar = document.getElementById("btnCancelar");

async function mostrarDatos() {
    try {
        const solicitudes = await cargar();
        tabla.innerHTML = "";
        solicitudes.forEach((solicitud) => {
            tabla.innerHTML += `
            <tr>
            <td>${solicitud.id}</td>
            <td>${solicitud.area}</td>
            <td>${solicitud.descripcion}</td>
            <td>${solicitud.fechaSolicitud}</td>
            <td>${solicitud.prioridad}</td>
            <td>
            <button class="btn btn-danger btn-sm" onclick="eliminarSolicitudes(${solicitud.id})">Eliminar</button>
            <button class="btn btn-warning btn-sm" onclick="colocarDatosFormulario(${solicitud.id})">Editar</button>
            </td>
            </tr>
            `;
        });
    } catch (error) {
        alert(error);
        console.error(error)
    }
}

document.addEventListener("DOMContentLoaded", mostrarDatos);


frmAddSolicitud.addEventListener("submit", async function (e){
    e.preventDefault();

    const id = idSolicitud.value.trim();
    const area = txtArea.value.trim();
    const descripcion = txtDescrpcion.value.trim();
    const fechaSolicitud = txtFechaSolicitud.value.trim();
    const prioridad = txtPrioridad.value.trim();

    if(area == ""|| descripcion == ""|| fechaSolicitud == "" || prioridad == ""){
        alert("Debes llenar todos los campos");

        return;
    }

    const solicitud = {
        area : area,
        descripcion : descripcion,
        fechaSolicitud: fechaSolicitud,
        prioridad: prioridad
    };
    
    try {
        if(id != "" ){
            await actualizar(id, solicitud);
            alert("Actualizado")
        }
        else{
            await registrar(solicitud);
            alert("Creado");
        }
    } catch (error) {
        alert("Ocurrio un error: "+error);
    }

    limpiarFormulario();
    await mostrarDatos();
})

function limpiarFormulario(){
    frmAddSolicitud.reset()

    idSolicitud.value = "";
    btnGuardar.textContent = "Guardar";
    btnCancelar.classList.add("d-none");
}

btnCancelar.addEventListener("click", limpiarFormulario);


async function eliminarSolicitudes(id){
    
    const confirmar = confirm("Desea eliminar?");

    if(!confirmar){
        return;
    }
    try {
        await eliminar(id);
        alert("Eliminado");
        limpiarFormulario();
        await mostrarDatos();
    } catch (error) {
        alert("Ocurrio un error: "+error);
    }
}


async function colocarDatosFormulario(id){
    try {
        const datos = await obtenerPorId(id);

        idSolicitud.value = datos.id;
        txtArea.value = datos.area;
        txtDescrpcion.value = datos.descripcion;
        txtFechaSolicitud.value = datos.fechaSolicitud;
        txtPrioridad.value = datos.prioridad;

        btnGuardar.textContent = "Actualizar";
        btnCancelar.classList.remove("d-none");
    } catch (error) {
        alert("ERROR: "+error);
    }
}

window.eliminarSolicitudes = eliminarSolicitudes;
window.colocarDatosFormulario = colocarDatosFormulario;
