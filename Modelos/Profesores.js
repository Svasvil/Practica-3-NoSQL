const mongoose = require('mongoose');
const ProfesoresSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true  
    },
    descripcion: {
        type: String,
        required: true
    },
    estado: {
        type: String,
        enum: ['Activo', 'Inactivo'],  
        default: 'Activo'
    },
    correo: {
        type: String,
        required: true
    }
});

module.exports = mongoose.model('Profesores', ProfesoresSchema);