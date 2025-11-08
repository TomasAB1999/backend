import Cancha from '../models/CanchaModel.js';

const newCancha = async (request, response) => {
    const { nombre, tipo, capacidad, disponible } = request.body;
    const cancha = new Cancha({ nombre, tipo, capacidad, disponible });
    const data = await cancha.save();
    response.status(201).json({ msg: "ok", data });
};

const listCanchas = async (request, response) => {
    const canchas = await Cancha.find();
    response.json(canchas);
};

const getCanchaById = async (request, response) => {
    const id = request.params.id;
    const cancha = await Cancha.findById(id);
    if (cancha) {
        response.status(200).json({ data: cancha });
    } else {
        response.status(404).json({ msg: 'Cancha no encontrada' });
    }
};

const deleteCanchaById = async (request, response) => {
    const id = request.params.id;
    const cancha = await Cancha.findByIdAndDelete(id);
    if (cancha) {
        response.status(200).json({ msg: 'Cancha Eliminada' });
    } else {
        response.status(404).json({ msg: 'Cancha no encontrada' });
    }
};

const updateCanchaById = async (request, response) => {
    const id = request.params.id;
    const body = request.body;
    const cancha = await Cancha.findByIdAndUpdate(id, body);
    if (cancha) {
        response.status(200).json({ msg: 'Cancha Actualizada' });
    } else {
        response.status(404).json({ msg: 'Cancha no encontrada' });
    }
};

export { newCancha, listCanchas, getCanchaById, deleteCanchaById, updateCanchaById };

