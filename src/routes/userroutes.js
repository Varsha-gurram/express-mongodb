import {Router} from 'express';
import { createUser } from '../controllers/usercontroller.js';
const router = Router();
router.post('/', createUser);
export default router;