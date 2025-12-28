import type { Post } from "../../../generated/prisma/client";
import { prisma } from "../../lib/prisma";

const createPost = async(data: Omit<Post, "id" | "createdAt" | "updatedAt">)=>{
    try {
        const result = await prisma.post.create({
            data
        });
        return result;
    } catch (error) {
        console.log('post created error', error)
    }
};


export const PostServices = {
    createPost
}