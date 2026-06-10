import type { Request, Response } from "express";
import { hashPassword } from "../services/password.services.js";
import prisma from '../models/user.js'

// creamos usuarios
export const createUser = async (req: Request, res: Response):Promise<void> => {
    const {email, password} = req.body

    try {
        // validamos contrasea y email
        if(!email) throw new Error('El email es obligatorio')
        if(!password) throw new Error('La contraseña es obligatoria')
        // hacemos el hash de la contraseña
        const hashedPassword = await hashPassword(password)
        // luego creamos al usuario
        const user = await prisma.create(
            {
                data: {
                    email,
                    password
                }
            }
        )
        // devolvemos al usuario creado si todo salio bien
        res.status(201).json(user)
    } catch (error:any) {
        // manejamos los errores con la forma de prisma
        if(!email){
            res.status(400).json({msg: 'El email es obligatorio'})
        }
        if(!password){
            res.status(400).json({msg: 'La contraseña es obligatoria'})
        }
        if(error?.code === 'P2002'){
            res.status(400).json({msg: 'El email ingresado ya existe'})
        }
        console.log(error);
        res.status(500).json({error: 'Hubo un error, intente más tarde'})
    }
}

// obtenemos todos los usuarios
export const getAllUsers = async (req: Request, res: Response):Promise<void> => {
    try {
        // con findmany traemos todos los usuarios
        const users = await prisma.findMany()
        res.status(200).json(users)
    } catch (error: any) {
        console.log(error);
        res.status(500).json({error: 'Hubo un error, intente más tarde'})
    }
}

// obtenemos usuarios por id
export const getUserById = async (req: Request, res: Response): Promise<void> => {
    const idParam = req.params.id
    // si existe la id o no
    if (!idParam || Array.isArray(idParam)) {
        res.status(400).json({error: 'ID inválido'})
        return
    }
    const userId = parseInt(idParam)
    
    try {
        // buscamos los ususarios que concida con el objetivo unico (en este caso la id)
        const user = await prisma.findUnique({
            where:{
                id: userId
            }
        })
        // si no existe usuario
        if(!user){
            res.status(404).json({error: 'El usuario no fue encontrado'})
            return
        }
        // si existe usuario
        res.status(200).json(user)
    } catch (error:any) {
        console.log(error);
        res.status(500).json({error: 'Hubo un error, intente más tarde'})
    }
}

// actualizar usuarios
export const updateUser = async (req: Request, res: Response): Promise<void> => {
    const idParam = req.params.id;
    // validando si existe la id
    if (!idParam || Array.isArray(idParam)) {
        res.status(400).json({error: 'ID inválido'})
        return
    }
    
    const userId = parseInt(idParam)
    const { email, password } = req.body
    
    try {
        // con el spredoperator digo que es un objeto de req.body
        let dataToUpdate: any = {...req.body}
        // si existe la contrseña se tiene que hashear
        if(password){
            const hashedPassword = await hashPassword(password)
            // le pasamos la contraseña hasheada
            dataToUpdate.password = hashedPassword
        }
        if(email){
            dataToUpdate.email = email
        }
        // actualizamos el usuario
        const user = await prisma.update({
            // id desde donde se actualiza (el ususario)
            where:{
                id:userId
            },
            // informacion que actualiza
            data: dataToUpdate
        })
        // si existe usuario
        res.status(200).json(user)
    } catch (error:any) {
        if(error?.code === 'P2002'){
            res.status(400).json({error: 'El email ingresado ya existe'})
        } else if(error?.code === 'P2025'){
            res.status(404).json({error: 'Usuario no encontrado'})
        } else{
            console.log(error);
            res.status(500).json({error: 'Hubo un error, intente más tarde'})
        }
    }
}

// eliminando usuarios
export const deleteUser = async (req: Request, res: Response): Promise<void> => {
    const idParam = req.params.id;
    // validando si existe la id
    if (!idParam || Array.isArray(idParam)) {
        res.status(400).json({error: 'ID inválido'})
        return
    }
    
    const userId = parseInt(idParam)

    try {
        await prisma.delete({
            where: {
                id: userId
            }
        })
        // si todo sale bien
        res.status(200).json({msg: `El usuario ${userId} ha sido eliminado correctamente`}).end()

    } catch (error:any) {
        if(error?.code === 'P2025'){
            res.status(404).json({error: 'Usuario no encontrado'})
        } else{
            console.log(error);
            res.status(500).json({error: 'Hubo un error, intente más tarde'})
        }
    }
}