import mongoose from 'mongoose';
const Schema = mongoose.Schema;

const esquema = new Schema({
    nombre: {
        required: true,
        type: String,
        min: [3, 'El nombre debe ser de al menos tres caracteres']
    },
    email: {
        type: String,
        required: true,
        unique: [true, 'El email ya existe']
    },
    password: {
        type: String,
        required: true
    },
    foto: String
});

const Residente = mongoose.model('Residente', esquema);
export default Residente;

