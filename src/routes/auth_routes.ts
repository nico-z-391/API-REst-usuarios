import express from "express";
import { login, register } from "../controllers/auth_controllers.js";

const router = express.Router()

// rutas de autenticacion
// ambos devolveran un token el cual servira para poder registrar
router.post('/register', register)
router.post('/login', login)

export default router;