import { Router } from 'express';
import CIPController from '../controllers/cipController';

const router = Router();
const cipController = new CIPController();

// Route to create a Change Implementation Plan
router.post('/cip', cipController.createCIP);

// Route to get a Change Implementation Plan by ID
router.get('/cip/:id', cipController.getCIP);

// Route to update a Change Implementation Plan by ID
router.put('/cip/:id', cipController.updateCIP);

// Route to delete a Change Implementation Plan by ID
router.delete('/cip/:id', cipController.deleteCIP);

export default router;