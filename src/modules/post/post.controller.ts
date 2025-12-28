import type { Request, Response } from "express";
import { PostServices } from "./post.service";

const createPost = async (req: Request, res: Response) => {
    // console.log({req,res})
    try {
        const result = await PostServices.createPost(req.body);
        res.status(201).json({
            data: result,
            message: "post created successfully"
        })
    } catch (error) {
        res.status(400).json({
            message: "post created something wrong",
            error: error,
        })
    }
};


export const PostController = {
    createPost
}