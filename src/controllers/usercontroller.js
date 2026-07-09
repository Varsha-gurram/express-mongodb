import UserModel from '../models/usermodel.js';
export async function createUser(req, res) {
    try {
        const user = await UserModel.create(req.body);
        res.status(201).json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}
