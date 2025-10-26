import { prisma } from "./database"

export const getProduct = async(productId: number) =>{
    return await prisma.product.findUnique({where: { id: productId }})
}