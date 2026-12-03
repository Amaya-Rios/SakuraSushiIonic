import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
    cloud_name:process.env.CLOUDINARY_CLOUD_NAME,
    api_key:process.env.CLOUDINARY_API_KEY,
    api_secret:process.env.CLOUDINARY_API_SECRET
});

export default cloudinary;

export async function subirImagenCloudinary(imagen) {
    const formData = new FormData()
    formData.append('file', imagen)
    formData.append('upload_preset', process.env.CLOUDINARY_UPLOAD_PRESET)
    const response = await fetch(`https://api.cloudinary.com/v1_1/${process.env.CLOUDINARY_CLOUD_NAME}/image/upload`, {
        method: 'POST',
        body: formData
    })
    if (!response.ok) {
        throw new Error('Error al subir la imagen a Cloudinary')
    }
    const data = await response.json()
    return data.secure_url
}