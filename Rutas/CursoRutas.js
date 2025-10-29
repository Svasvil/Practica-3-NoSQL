            const express = require('express');
            const router = express.Router();

            //hacemos una variable de curso , sobre el esquema que usamos en Curso.js / Modelos 
            const Curso = require('../Modelos/Curso'); 

            //Crear un nuevo curso
            router.post('/cursos', async (req, res) => {
               const {nombre, descripcion, estado, correo} = req.body;

               //Nuevo curso 
               const NuevoCurso = new Curso(
                  {nombre, descripcion, estado, correo}
               );

               //captura de errores
               try {
                  const cursoguardado = await NuevoCurso.save(); 
                  res.status(201).json(cursoguardado);  
               } catch (error) {
                  res.status(400).json({message: error.message});  
               }
            });



            //ObtenerDatos
            router.get('/cursos', async (req, res) => {
            try {
                  const cursoDatos = await Curso.find(); 
                  res.status(201).json(cursoDatos);  
               } catch (error) {
                  res.status(400).json({message: error.message});  
               }
            });


            //Actualizar datos 
           router.put('/cursos/:id', async (req, res) => {  
   try {
      const CursoActualizado = await Curso.findByIdAndUpdate(
         req.params.id,
         req.body,
         { new: true }
      );
      
      if (!CursoActualizado) {  
         return res.status(404).json({ message: 'Curso no encontrado' });
      }
      
      res.status(200).json(CursoActualizado);  
      
   } catch (error) {
      res.status(500).json({message: error.message}); 
   }
});

//Eliminar curso
router.delete('/cursos/:id', async (req, res) => {
   try {
      const CursoEliminado = await Curso.findByIdAndDelete(req.params.id);
      if (!CursoEliminado) {
         return res.status(404).json({ message: 'Curso no encontrado' });
      }
      res.status(200).json({ message: 'Curso eliminado correctamente' });
   }
   catch (error) {
      res.status(500).json({ message: error.message });
   }
});

            module.exports = router;