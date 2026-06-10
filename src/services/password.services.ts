import bcrypt from 'bcrypt'

// cantidad de vueltas del hash (capas de seguridad)
const SALT_ROUNDS: number = 10;

// creacion del hash
export const hashPassword = async (password: string): Promise<string> => {
    return await bcrypt.hash(password, SALT_ROUNDS)
}

// leer el hash y compararlo con el de la db
export const comparePassword = async (password: string, hash: string): Promise<boolean> => {
    return await bcrypt.compare(password, hash)
}