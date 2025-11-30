const User = require("../models/user.model");
const jwt = require("jsonwebtoken");

// Lister tous les utilisateurs
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password"); // On retire le mot de passe
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



// Register
exports.register = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password)
      return res.status(400).json({ message: "Username et password requis" });

    // Vérifier si l'utilisateur existe déjà
    const existing = await User.findOne({ username });
    if (existing) return res.status(400).json({ message: "Utilisateur déjà existant" });

    const user = await User.create({ username, password });
    res.status(201).json({ message: "Utilisateur créé", userId: user._id });
  } catch (err) {
    console.error(err);  // 🔍 Voir l'erreur exacte dans la console
    res.status(400).json({ error: err.message });
  }
};

// Login
exports.login = async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (!user) return res.status(404).json({ message: "Utilisateur non trouvé" });

  const valid = await user.comparePassword(password);
  if (!valid) return res.status(401).json({ message: "Mot de passe incorrect" });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });
  res.json({ token });
};


// Supprimer son compte
exports.deleteAccount = async (req, res) => {
  try {
    const userId = req.userId; // récupéré par le middleware JWT
    const user = await User.findByIdAndDelete(userId);
    if (!user) return res.status(404).json({ message: "Utilisateur non trouvé" });

    res.json({ message: "Compte supprimé avec succès" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
