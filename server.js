require('dotenv').config();
const express = require('express');
const fileUpload = require('express-fileupload');
const app = express();
const PORT = process.env.PORT || 3000;


app.use(express.json()); 
app.use(express.urlencoded({ extended: true })); 


app.use(fileUpload({
    limits: { fileSize: 50 * 1024 * 1024 }, 
    abortOnLimit: true,
    useTempFiles: true, 
    tempFileDir: '/tmp/' 
}));


app.use('/files', express.static('uploads'));


const authRoutes = require('./src/routes/auth.routes');
const fileRoutes = require('./src/routes/file.routes');

app.use('/api/users', authRoutes); 
app.use('/api/files', fileRoutes); 


app.get('/', (req, res) => {
    res.status(200).json({ message: "API REST está en funcionamiento." });
});


app.use((req, res) => {
    res.status(404).json({ error: "Ruta no encontrada" });
});


app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ 
        error: "Ocurrió un error interno del servidor.",
        detail: process.env.NODE_ENV === 'development' ? err.message : undefined 
    });
});

app.listen(PORT, () => {
    console.log(`Servidor Express escuchando en http://localhost:${PORT}`);
});