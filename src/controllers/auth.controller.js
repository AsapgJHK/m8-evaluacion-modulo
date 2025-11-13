const { generateToken } = require('../utils/jwt.utils');


let users = [];
let nextUserId = 1;


exports.register = (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        
        return res.status(400).json({ error: 'Nombre de usuario y contraseña son requeridos.' });
    }

    
    const newUser = { id: nextUserId++, username, password }; 
    users.push(newUser);

    
    const token = generateToken({ id: newUser.id, username: newUser.username });

    
    res.status(201).json({ 
        message: 'Registro exitoso.', 
        token, 
        user: { id: newUser.id, username: newUser.username }
    });
};


exports.login = (req, res) => {
    const { username, password } = req.body;

    
    const user = users.find(u => u.username === username && u.password === password);

    if (!user) {
        
        return res.status(401).json({ error: 'Credenciales inválidas.' });
    }

   
    const token = generateToken({ id: user.id, username: user.username });

    
    res.status(200).json({ 
        message: 'Login exitoso.', 
        token,
        user: { id: user.id, username: user.username }
    });
};