const express = require('express');
const router = express.Router();

const Estudiante = require('../Modelos/Estudiantes'); 

router.post('/estudiantes', async (req, res) => {
    const {nombre, descripcion, estado, correo} = req.body;

    const NuevoEstudiante = new Estudiante(
        {nombre, descripcion, estado, correo}
    );

    try {
        const estudianteGuardado = await NuevoEstudiante.save(); 
        res.status(201).json(estudianteGuardado);  
    } catch (error) {
        res.status(400).json({message: error.message});  
    }
});

router.get('/estudiantes', async (req, res) => {
    try {
        const estudianteDatos = await Estudiante.find(); 
        res.status(200).json(estudianteDatos);  
    } catch (error) {
        res.status(500).json({message: error.message});  
    }
});

router.put('/estudiantes/:id', async (req, res) => {  
    try {
        const estudianteActualizado = await Estudiante.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        
        if (!estudianteActualizado) {  
            return res.status(404).json({ message: 'Estudiante no encontrado' });
        }
        
        res.status(200).json(estudianteActualizado);  
        
    } catch (error) {
        res.status(500).json({message: error.message}); 
    }
});

router.delete('/estudiantes/:id', async (req, res) => {
    try {
        const estudianteEliminado = await Estudiante.findByIdAndDelete(req.params.id);
        if (!estudianteEliminado) {
            return res.status(404).json({ message: 'Estudiante no encontrado' });
        }
        res.status(200).json({ message: 'Estudiante eliminado correctamente' });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;