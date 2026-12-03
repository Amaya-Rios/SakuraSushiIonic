import { collection, getDocs, addDoc, doc, updateDoc, deleteDoc } from "firebase/firestore";
import  {db}  from "../config/firebase.js"; 

//get
export async function obtenerPlatillos() {
    const platillosCollection = collection(db, "Platillos");
    const platillosSnapshot = await getDocs(platillosCollection);
    return platillosSnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id }));
}

export async function obtenerPlatilloById(id) {
    const platillosCollection = collection(db, "Platillos");
    const platillosSnapshot = await getDocs(platillosCollection);
    return platillosSnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id })).find(platillo => platillo.id === id);
}

//post
export async function crearPlatillo(platillo) {

    return await addDoc (collection(db, "Platillos"), platillo);
}

//put
export async function actualizarPlatillo(id, platillo) {
    const platilloRef = doc(db, "Platillos", id);
    await updateDoc(platilloRef, platillo);
}

//delete
export async function eliminarPlatillo(id) {
    const platilloRef = doc(db, "Platillos", id);
    await deleteDoc(platilloRef);
}
