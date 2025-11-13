const jwt = require('jsonwebtoken');

const SECRET = process.env.JWT_SECRET;
const EXPIRATION = '1h'; 


exports.generateToken = (payload) => {
    return jwt.sign(payload, SECRET, { expiresIn: EXPIRATION });
};


exports.verifyToken = (token) => {
    return jwt.verify(token, SECRET);
};