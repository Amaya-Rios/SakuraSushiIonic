import { obtenerPlatillos, obtenerPlatilloById, crearPlatillo, actualizarPlatillo, eliminarPlatillo} from "@/models/PlatilloModel";

export async function listarPlatillos() {
    return await obtenerPlatillos();
}

export async function obtenerPlatillo(id) {
    return await obtenerPlatilloById(id);
}

export async function registrarPlatillo(platillo) {
    if (!platillo.Nombre || !platillo.Relleno || !platillo.Cubierto || !platillo.Precio) {
        throw new Error('Todos los campos son obligatorios');
    }
    return await crearPlatillo(platillo);
}

export async function modificarPlatillo(id, datos) {
    return await actualizarPlatillo(id, datos);
}

export async function borrarPlatillo(id) {
    return await eliminarPlatillo(id);
}
