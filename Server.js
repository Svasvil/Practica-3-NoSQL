const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const Puerto = 5000;

const CursoRutas = require('./Rutas/CursoRutas');
const ProfesoresRutas = require('./Rutas/ProfesoresRutas');
const SedesRutas = require('./Rutas/SedesRutas');
const EstudiantesRutas = require('./Rutas/EstudiantesRutas');

app.use(cors());
app.use(bodyParser.json());

mongoose.connect('mongodb://localhost:27017/Practica', {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => {
    console.log("Conexion a la base de datos exitosa");
}).catch((error) => {
    console.log("Error de conexion a la base de datos: ", error);
});

app.get('/test', (req, res) => {
    res.json({ message: "Server funcionando correctamente" });
});

app.use('/api/Curso', CursoRutas);
app.use('/api/Profesores', ProfesoresRutas);
app.use('/api/Sedes', SedesRutas);
app.use('/api/Estudiantes', EstudiantesRutas);

console.log("Rutas registradas");

app.listen(Puerto, () => {
    console.log(`Server Encendido en puerto ${Puerto}`);
});