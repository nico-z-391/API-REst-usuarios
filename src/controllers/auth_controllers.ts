import type { Request, Response } from "express";
import { comparePassword, hashPassword } from "../services/password.services.js";
import prisma from '../models/user.js'
import { generateToken } from "../services/auth.services.js";

// creamos la funcion de registro de usuario
export const register = async (req: Request, res: Response):Promise<void> => {
    const {email, password} = req.body

    try {
        // validamos la contraseña y el email
        if(!email) throw new Error('El email es obligatorio')
        if(!password) throw new Error('La contraseña es obligatoria')
        // si no hay problemas hacemos el hash de la contraseña
        const hashedPassword = await hashPassword(password)
        console.log(hashedPassword); // mostramos la contraseña ingresada pero con el hash aplciado

        // instanciamos a prisma para la conexion a la db de sql
        const user = await prisma.create(
            {
                data: {
                    email,
                    password: hashedPassword
                }
            }
        )
        // generamos el token a partir del servicio
        const token = generateToken(user)
        // capturamos la respuesta y devolveos el token
        res.status(201).json({token})

    } catch (error: any) {
        // manejamos los errores con la forma de prisma
        if(!email){
            res.status(400).json({msg: 'El email es obligatorio'})
        }
        if(!password){
            res.status(400).json({msg: 'La contraseña es obligatoria'})
        }
        // si el error es por duplicicdad de algun campo, responde con error 400
        // P2002 es un codigo de prisma
        if(error?.code === 'P2002'){
            res.status(400).json({msg: 'El email ingresado ya existe'})
        }
        console.log(error);
        res.status(500).json({error: 'Hubo un error, intente mas tarde'})
    }
}

// creamos funcion de login del usuario
export const login = async (req: Request, res:Response):Promise<void> => {
    const {email, password} = req.body

    try {
        // error de email
        if(!email) throw new Error('El email es obligatorio')
        // buscando a usuario unico (por email)
        const user = await prisma.findUnique({where: {email}})
        // cuando lo identifica comparamos las contrsaeñas
        if(!user){
            res.status(400).json({error: 'Usuario no encontrado'})
            return
        }
        // comprobamos la contraseña hasheada con la que ya existe
        const passwordMatch = await comparePassword(password, user.password)
        // aqui solo puede dar un true o false, si da false vamos al error
        if(!passwordMatch){
            res.status(400).json({error: 'Usuarios y contraseñas no coinciden'})
        }
        // si hace el match, hacemos el hash con la contrseña
        const token = generateToken(user)
        res.status(200).json({token})
    } catch (error) {
        console.log('Error', error);
        
    }
}