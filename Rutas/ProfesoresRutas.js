const express = require('express');
const router = express.Router();

const Profesor = require('../Modelos/Profesores'); 

router.post('/profesores', async (req, res) => {
    const {nombre, descripcion, estado, correo} = req.body;

    const NuevoProfesor = new Profesor(
        {nombre, descripcion, estado, correo}
    );

    try {
        const profesorGuardado = await NuevoProfesor.save(); 
        res.status(201).json(profesorGuardado);  
    } catch (error) {
        res.status(400).json({message: error.message});  
    }
});

router.get('/profesores', async (req, res) => {
    try {
        const profesorDatos = await Profesor.find(); 
        res.status(200).json(profesorDatos);  
    } catch (error) {
        res.status(500).json({message: error.message});  
    }
});

router.put('/profesores/:id', async (req, res) => {  
    try {
        const profesorActualizado = await Profesor.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        
        if (!profesorActualizado) {  
            return res.status(404).json({ message: 'Profesor no encontrado' });
        }
        
        res.status(200).json(profesorActualizado);  
        
    } catch (error) {
        res.status(500).json({message: error.message}); 
    }
});

router.delete('/profesores/:id', async (req, res) => {
    try {
        const profesorEliminado = await Profesor.findByIdAndDelete(req.params.id);
        if (!profesorEliminado) {
            return res.status(404).json({ message: 'Profesor no encontrado' });
        }
        res.status(200).json({ message: 'Profesor eliminado correctamente' });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;