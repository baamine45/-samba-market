import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { User } from '../models/User';

export const register = async (req: Request, res: Response) => {
    try {
        const { email, phone, password, firstName, lastName, role } = req.body;

        // Vérifier si user existe
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'Email déjà utilisé' });
        }

        // Créer user
        const user = new User({
            email,
            phone,
            password,
            firstName,
            lastName,
            role: role || 'customer',
        });

        await user.save();

        // Générer JWT
        const token = jwt.sign(
            { userId: user._id, role: user.role },
            process.env.JWT_SECRET as string,
            { expiresIn: process.env.JWT_EXPIRE as any }
        );

        res.status(201).json({
            message: 'Inscription réussie',
            token,
            user: { id: user._id, email, firstName, lastName, role: user.role }
        });
    } catch (error) {
        res.status(500).json({ message: 'Erreur serveur', error });
    }
};

export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        // Trouver user
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ message: 'Identifiants invalides' });
        }

        // Vérifier password
        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Identifiants invalides' });
        }

        // Générer JWT
        const token = jwt.sign(
            { userId: user._id, role: user.role },
            process.env.JWT_SECRET as string,
            { expiresIn: process.env.JWT_EXPIRE as any }
        );

        res.json({ token, user: { id: user._id, email, firstName: user.firstName } });
    } catch (error) {
        res.status(500).json({ message: 'Erreur serveur', error });
    }
};