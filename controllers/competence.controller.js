const Competence = require("../models/competence.model");

// ➕ Ajouter une compétence
exports.add = async (req, res) => {
    try {
        const { libelle, description, niveau, categorie } = req.body;

        // Chemin de l'image si upload
        const imagePath = req.file ? req.file.path : null;

        const competence = await Competence.create({
            libelle,
            description,
            niveau,
            categorie,
            image: imagePath
        });

        res.status(201).json(competence);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// 📋 Récupérer toutes les compétences
exports.getAll = async (req, res) => {
    try {
        const list = await Competence.find();
        res.json(list);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// 🔍 Récupérer une compétence par ID
exports.getOne = async (req, res) => {
    try {
        const item = await Competence.findById(req.params.id);
        if (!item) return res.status(404).json({ message: "Compétence non trouvée" });
        res.json(item);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// ✏️ Modifier une compétence avec possibilité de changer l'image
exports.update = async (req, res) => {
    try {
        const updateData = { ...req.body };

        // Si une nouvelle image est uploadée
        if (req.file) updateData.image = req.file.path;

        const updated = await Competence.findByIdAndUpdate(req.params.id, updateData, { new: true });
        if (!updated) return res.status(404).json({ message: "Compétence non trouvée" });

        res.json(updated);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// ❌ Supprimer une compétence
exports.remove = async (req, res) => {
    try {
        const deleted = await Competence.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ message: "Compétence non trouvée" });
        res.json({ message: "Compétence supprimée" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
