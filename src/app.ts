import express from 'express'
import dotenv from 'dotenv';
dotenv.config();
import auth_routes from './routes/auth_routes.js'
import userRoutes from './routes/userRoutes.js'

// inicializamos la app
const app = express()

// body parser
app.use(express.json())

// rutas
// Autenticacion
app.use('/auth', auth_routes) // la ruta queda en auth/register
// Usuarios (api rest de usuarios)
app.use('/users', userRoutes) // la ruta queda en auth/login

export default app;