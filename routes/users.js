import express from "express";
const router = express.Router()
const database = require("dotenv")

router.get('/:id', async (req, res) => {
    try {
        const user = 
    } catch (error) {
        
    }
    console.log('params:', req.params);
    const id = parseInt(req.params.id);

    if (!id) {
        return res.status(400).json({ error: 'ID manquant ou invalide' });
    }

    if (!user) { 
        return res.status(404).json({ error: 'Utilisateur non trouvé' });
    }

    res.json(user);
});

export default router; 