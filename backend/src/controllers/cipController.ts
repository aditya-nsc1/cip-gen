import { Request, Response } from 'express';
import { CIPService } from '../services/cipService';

export class CIPController {
    private cipService: CIPService;

    constructor() {
        this.cipService = new CIPService();
    }

    public async generateCIP(req: Request, res: Response): Promise<void> {
        try {
            const { problemStatement } = req.body;
            const cip = await this.cipService.createCIP(problemStatement);
            res.status(200).json(cip);
        } catch (error) {
            res.status(500).json({ message: 'Error generating Change Implementation Plan', error: error.message });
        }
    }

    public async getCIP(req: Request, res: Response): Promise<void> {
        try {
            const { id } = req.params;
            const cip = await this.cipService.getCIPById(id);
            if (cip) {
                res.status(200).json(cip);
            } else {
                res.status(404).json({ message: 'CIP not found' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving Change Implementation Plan', error: error.message });
        }
    }
}