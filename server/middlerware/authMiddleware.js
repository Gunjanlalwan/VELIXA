const mysqlcon = require('../Database/connection');
const jwt = require('jsonwebtoken');
const config = require('../Database/config')



const authMiddleware = async (req, res, next) => {
    try {
        const { authorization } = req.headers
        if (!authorization) return res.status(404).json({ message: "JWT Not Found💀" })
        const Token = authorization.replace('Bearer ', '')
        console.log(Token, "TokenToken");

        const data = jwt.verify(Token, config.JWT_SECRET_KEY);

        const userId = data.id;
        const userData = await mysqlcon('SELECT * FROM tbl_user WHERE id = ?', [userId])
        req.user = userData[0].id
        next()
    } catch (error) {

        res.status(401).json({
            error
        })
    }

}








module.exports = authMiddleware
