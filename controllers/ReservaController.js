import Reserva from '../models/ReservaModel.js';

const newReserva = async (request, response) => {
    const { usuario, cancha, fecha, hora, duracion } = request.body;
    const reserva = new Reserva({ usuario, cancha, fecha, hora, duracion });
    const data = await reserva.save();
    response.status(201).json({ msg: "ok", data });
};

const listReservas = async (request, response) => {
    const reservas = await Reserva.find();
    response.json(reservas);
};

const getReservaById = async (request, response) => {
    const id = request.params.id;
    const reserva = await Reserva.findById(id);
    if (reserva) {
        response.status(200).json({ data: reserva });
    } else {
        response.status(404).json({ msg: 'Reserva no encontrada' });
    }
};

const deleteReservaById = async (request, response) => {
    const id = request.params.id;
    const reserva = await Reserva.findByIdAndDelete(id);
    if (reserva) {
        response.status(200).json({ msg: 'Reserva Eliminada' });
    } else {
        response.status(404).json({ msg: 'Reserva no encontrada' });
    }
};

const updateReservaById = async (request, response) => {
    const id = request.params.id;
    const body = request.body;
    const reserva = await Reserva.findByIdAndUpdate(id, body);
    if (reserva) {
        response.status(200).json({ msg: 'Reserva Actualizada' });
    } else {
        response.status(404).json({ msg: 'Reserva no encontrada' });
    }
};

export { newReserva, listReservas, getReservaById, deleteReservaById, updateReservaById };

