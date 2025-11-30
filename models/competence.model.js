const mongoose = require("mongoose");

const competenceSchema = new mongoose.Schema({
    id : {type : Number},
    libelle: { type: String, required: true },
    description: { type: String },
    niveau: { type: Number, min: 0, max: 100 },
    categorie: { type: String },
    image: { type: String },

}, { timestamps: true });

module.exports = mongoose.model("Competence", competenceSchema);