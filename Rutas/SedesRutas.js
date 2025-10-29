const express = require('express');
const router = express.Router();

const Sede = require('../Modelos/Sedes'); 

router.post('/sedes', async (req, res) => {
    const {nombre, descripcion, estado, correo} = req.body;

    const NuevaSede = new Sede(
        {nombre, descripcion, estado, correo}
    );

    try {
        const sedeGuardada = await NuevaSede.save(); 
        res.status(201).json(sedeGuardada);  
    } catch (error) {
        res.status(400).json({message: error.message});  
    }
});

router.get('/sedes', async (req, res) => {
    try {
        const sedeDatos = await Sede.find(); 
        res.status(200).json(sedeDatos);  
    } catch (error) {
        res.status(500).json({message: error.message});  
    }
});

router.put('/sedes/:id', async (req, res) => {  
    try {
        const sedeActualizada = await Sede.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        
        if (!sedeActualizada) {  
            return res.status(404).json({ message: 'Sede no encontrada' });
        }
        
        res.status(200).json(sedeActualizada);  
        
    } catch (error) {
        res.status(500).json({message: error.message}); 
    }
});

router.delete('/sedes/:id', async (req, res) => {
    try {
        const sedeEliminada = await Sede.findByIdAndDelete(req.params.id);
        if (!sedeEliminada) {
            return res.status(404).json({ message: 'Sede no encontrada' });
        }
        res.status(200).json({ message: 'Sede eliminada correctamente' });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;