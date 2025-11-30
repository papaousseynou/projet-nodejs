const Projet = require("../models/projet.model");

// ➕ Ajouter un projet avec image
exports.add = async (req, res) => {
    try {
        const { libelle, description, technologies, lienGithub, dateDebut, dateFin, statut } = req.body;

        // Récupérer le chemin de l'image si upload
        const imagePath = req.file ? req.file.path : null;

        // Créer le projet
        const projet = await Projet.create({
            libelle,
            description,
            technologies: technologies ? technologies.split(",") : [],
            image: imagePath,
            lienGithub,
            dateDebut,
            dateFin,
            statut
        });

        res.status(201).json(projet);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// 📋 Récupérer tous les projets
exports.getAll = async (req, res) => {
    try {
        const projets = await Projet.find();
        res.json(projets);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// 🔍 Récupérer un projet par ID
exports.getOne = async (req, res) => {
    try {
        const projet = await Projet.findById(req.params.id);
        if (!projet) return res.status(404).json({ message: "Projet non trouvé" });
        res.json(projet);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// ✏️ Modifier un projet avec possibilité de changer l'image
exports.update = async (req, res) => {
    try {
        const updateData = { ...req.body };

        // Mettre à jour l'image si une nouvelle est uploadée
        if (req.file) updateData.image = req.file.path;

        // Si technologies envoyé en string, convertir en tableau
        if (updateData.technologies) updateData.technologies = updateData.technologies.split(",");

        const updated = await Projet.findByIdAndUpdate(req.params.id, updateData, { new: true });
        if (!updated) return res.status(404).json({ message: "Projet non trouvé" });

        res.json(updated);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// ❌ Supprimer un projet
exports.remove = async (req, res) => {
    try {
        await Projet.findByIdAndDelete(req.params.id);
        res.json({ message: "Projet supprimé" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
