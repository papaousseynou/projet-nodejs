const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true }
});

// Hash du password avant sauvegarde
userSchema.pre("save", async function() {
  if (!this.isModified("password")) return; // plus besoin de next
  this.password = await bcrypt.hash(this.password, 10);
});

// Méthode pour comparer le mot de passe
userSchema.methods.comparePassword = async function(password) {
  return await bcrypt.compare(password, this.password);
};

module.exports = mongoose.model("User", userSchema);
