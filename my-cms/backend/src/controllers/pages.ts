import { Request, Response } from 'express';
import Page from '../models/page';

class PagesController {
    async createPage(req: Request, res: Response) {
        try {
            const pageData = req.body;
            const newPage = await Page.create(pageData);
            res.status(201).json(newPage);
        } catch (error) {
            res.status(500).json({ message: 'Error creating page', error });
        }
    }

    async updatePage(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const pageData = req.body;
            const updatedPage = await Page.findByIdAndUpdate(id, pageData, { new: true });
            if (!updatedPage) {
                return res.status(404).json({ message: 'Page not found' });
            }
            res.json(updatedPage);
        } catch (error) {
            res.status(500).json({ message: 'Error updating page', error });
        }
    }

    async deletePage(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const deletedPage = await Page.findByIdAndDelete(id);
            if (!deletedPage) {
                return res.status(404).json({ message: 'Page not found' });
            }
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ message: 'Error deleting page', error });
        }
    }

    async getPage(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const page = await Page.findById(id);
            if (!page) {
                return res.status(404).json({ message: 'Page not found' });
            }
            res.json(page);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving page', error });
        }
    }

    async getAllPages(req: Request, res: Response) {
        try {
            const pages = await Page.find();
            res.json(pages);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving pages', error });
        }
    }
}

export default new PagesController();