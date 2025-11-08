import mongoose from 'mongoose';
const Schema = mongoose.Schema;

const esquema = new Schema({
    usuario: String,
    cancha: String,
    fecha: String,
    hora: String,
    duracion: Number
});


const Reserva = mongoose.model('Reserva', esquema);
export default Reserva;

