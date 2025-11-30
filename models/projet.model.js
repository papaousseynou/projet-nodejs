const mongoose = require("mongoose");

const projetSchema = new mongoose.Schema({

    id : {type: Number},
    libelle: { type: String, required: true },
    description: { type: String },
    technologies: [{ type: String }],
    image : { type: String },
    lienGithub : { type: String },
    lienDemo : { type: String },
    dateDebut : { type: String },
    dateFin : { type: String },
    statut : { type: String },



}, { timestamps: true });

module.exports = mongoose.model("Projet", projetSchema);
