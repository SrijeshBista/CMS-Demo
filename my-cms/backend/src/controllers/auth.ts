import { Request, Response } from 'express';
import { User } from '../models/user';

export class AuthController {
    async register(req: Request, res: Response) {
        const { username, password } = req.body;
        // Logic for registering a user
        const user = new User({ username, password });
        await user.save();
        res.status(201).json({ message: 'User registered successfully' });
    }

    async login(req: Request, res: Response) {
        const { username, password } = req.body;
        // Logic for user login
        const user = await User.findOne({ username });
        if (!user || user.password !== password) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        res.status(200).json({ message: 'Login successful' });
    }
}