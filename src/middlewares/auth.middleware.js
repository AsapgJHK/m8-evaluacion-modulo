const { verifyToken } = require('../utils/jwt.utils');


exports.protect = (req, res, next) => {
    
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        
        return res.status(401).json({ error: 'Acceso denegado. Token no proporcionado o formato incorrecto.' });
    }

    const token = authHeader.split(' ')[1];

    try {
        
        const decoded = verifyToken(token);
        
        
        req.user = decoded; 
        
        
        next();
    } catch (err) {
        
        if (err.name === 'TokenExpiredError') {
             return res.status(401).json({ error: 'Token expirado. Por favor, vuelva a iniciar sesión.' });
        }
        return res.status(401).json({ error: 'Token inválido.' });
    }
};