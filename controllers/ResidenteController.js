import Residente from '../models/ResidenteModel.js';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
import jsonwebtoken  from 'jsonwebtoken';

dotenv.config();
const SECRET_KEY = process.env.SECRET_KEY;

const newResidente = async (request, response) => {
    const { nombre, email, password, foto } = request.body;

    try{
        const passwordHash = await bcrypt.hash(password, 5);
        const residente = new Residente({ nombre, email, password: passwordHash, foto });
        const data = await residente.save();
    } catch (error) {
        console.error(error)
        response.status(500).json({msg:"No se pudo guardar el usuario"});
        return;
    }
};

const listResidentes = async (request, response) => {
    const residentes = await Residente.find();
    response.json(residentes);
};

const getResidenteById = async (request, response) => {
    const id = request.params.id;
    const residente = await Residente.findById(id);
    if (residente) {
        response.status(200).json({ data: residente });
    } else {
        response.status(404).json({ msg: 'Residente no encontrado' });
    }
};

const deleteResidenteById = async (request, response) => {
    const id = request.params.id;
    const residente = await Residente.findByIdAndDelete(id);
    if (residente) {
        response.status(200).json({ msg: 'Residente Eliminado' });
    } else {
        response.status(404).json({ msg: 'Residente no encontrado' });
    }
};

const updateResidenteById = async (request, response) => {
    const id = request.params.id;
    const body = request.body;
    const residente = await Residente.findByIdAndUpdate(id, body);
    if (residente) {
        response.status(200).json({ msg: 'Residente Actualizado' });
    } else {
        response.status(404).json({ msg: 'Residente no encontrado' });
    }
};

const auth = async(request, response) => {
    const {email, password} = request.body;
    const residente = await Residente.findOne({email: email});

    if (!residente){
        response.status(404).json({msg: "Email invalido"});
    }

    const esValido = await bcrypt.compare(password, residente.password);
    
    if(!esValido){
        response.status(404).json({msg: 'Contraseña Invalida'});
    }

    const data = {
        id: residente._id,
        email: residente.email
    }

    const jwt = jsonwebtoken.sign(data, SECRET_KEY, {expiresIn:'1h'});

    response.status(200).json({msg: 'Ok', jwt: jwt});
} 

export {
    newResidente, listResidentes, 
    getResidenteById, deleteResidenteById, updateResidenteById, auth
}


