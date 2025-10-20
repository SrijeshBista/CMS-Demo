import { Request, Response } from 'express';
import Post from '../models/post';

export class PostsController {
    public async createPost(req: Request, res: Response): Promise<Response> {
        try {
            const post = new Post(req.body);
            await post.save();
            return res.status(201).json(post);
        } catch (error) {
            return res.status(400).json({ message: error.message });
        }
    }

    public async getPosts(req: Request, res: Response): Promise<Response> {
        try {
            const posts = await Post.find();
            return res.status(200).json(posts);
        } catch (error) {
            return res.status(500).json({ message: error.message });
        }
    }

    public async updatePost(req: Request, res: Response): Promise<Response> {
        try {
            const { id } = req.params;
            const updatedPost = await Post.findByIdAndUpdate(id, req.body, { new: true });
            if (!updatedPost) {
                return res.status(404).json({ message: 'Post not found' });
            }
            return res.status(200).json(updatedPost);
        } catch (error) {
            return res.status(400).json({ message: error.message });
        }
    }

    public async deletePost(req: Request, res: Response): Promise<Response> {
        try {
            const { id } = req.params;
            const deletedPost = await Post.findByIdAndDelete(id);
            if (!deletedPost) {
                return res.status(404).json({ message: 'Post not found' });
            }
            return res.status(204).send();
        } catch (error) {
            return res.status(500).json({ message: error.message });
        }
    }
}