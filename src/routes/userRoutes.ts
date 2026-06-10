import express, { type NextFunction, type Request ,type Response } from 'express';
import jwt from 'jsonwebtoken'
import { createUser, getAllUsers, getUserById, updateUser, deleteUser } from '../controllers/user_controllers.js'

const router = express.Router()
const JWT_SECRET = process.env.JWT_SECRET || 'Default-secret'

// middleware de jwt si estamos autenticados
const auntenticateToken = (req: Request, res: Response, next: NextFunction) => {
    // vemos que nos este enviando el token desde el header
    const authHeader =req.headers['authorization']
    const token = authHeader && authHeader.split(' ')[1]
    // si no existe token, arroja error de no autorizado
    if(!token){
        return res.status(401).json({error: 'No autorizado'})
    }
    // si existe token hay que verificar que coincida
    jwt.verify(token, JWT_SECRET, (error, decoded) => {
        if(error){
            console.error('Error en la autorizacion: ', error);
            return res.status(403).json({error: 'No tienes acceso a este recurso'})
        }
        // si no hay error continua con el proceso
        next()
    })
}

router.post('/', auntenticateToken, createUser) // POST   /users/
router.get('/', auntenticateToken, getAllUsers) // GET    /users/
router.get('/:id', auntenticateToken, getUserById)// GET    /users/:id
router.put('/:id', auntenticateToken, updateUser) // PUT    /users/:id
router.delete('/:id', auntenticateToken, deleteUser) // DELETE /users/:id

export default router;