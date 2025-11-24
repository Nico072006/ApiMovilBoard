const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const cors = require('cors');

var app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Conexión a MongoDB
mongoose.connect('mongodb+srv://NicolasAI:1070464999@cluster0.stit6hj.mongodb.net/BoardAI?retryWrites=true&w=majority');

const conect = mongoose.connection;

conect.once('open', () => {
    console.log("Conexión a MongoDB OK");
});

conect.on('error', (e) => {
    console.log("Error en MongoDB:", e);
});

// MODELO Usuario
const Usuario = mongoose.model('Usuario', {
    Nombre: String,
    Email: String,
    Password: String,
    Rol: String
});

// ENDPOINT LOGIN (AJUSTADO A REACT NATIVE)
app.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: "Faltan campos" });
        }

        // Buscar usuario por email y password
        const user = await Usuario.findOne({
            Email: email,
            Password: password
        });

        if (!user) {
            return res.status(401).json({ error: "Credenciales incorrectas" });
        }

        // Si existe, enviar respuesta
        res.json({
            ok: true,
            message: "Usuario autenticado",
            user: {
                nombre: user.Nombre,
                email: user.Email,
                rol: user.Rol
            }
        });

    } catch (error) {
        console.log("Error en login:", error);
        res.json({ error: "Error interno del servidor" });
    }
});



// REGISTRO
app.post('/registro', async (req, res) => {
  try {
    const { Nombre,Email,Password,Rol} = req.body;


   

    // Verificar si ya existe usuario con ese email
   const existe = await Usuario.findOne({Email});
    if (existe) {
      res.json({
        ok: false,
        error: "El correo ya está registrado"
      });
    }
 
    // Guardar usuario
    
        const nuevoUsuario = new Usuario({Nombre,    Email,    Password,    Rol });
        await nuevoUsuario.save();
    

    res.json({
      ok: true,
      message: "Usuario registrado correctamente",
      user: nuevoUsuario
    });

  } catch (error) {
    console.log("Error en /registro:", error);
    res.status(500).json({ ok: false, error: "Error interno del servidor" });
  }
});



app.listen(5000, () => {
    console.log("Servidor corriendo en puerto 5000");
});