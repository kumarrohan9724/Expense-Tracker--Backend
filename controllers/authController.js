const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { createClient } = require("@supabase/supabase-js");

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
);

exports.signup = async (req, res) => {
  const { email, password } = req.body;

  const hash = await bcrypt.hash(password, 10);

  const { error } = await supabase.from("users").insert([
    { email, password: hash }
  ]);

  if (error) return res.status(400).json({ error });

  res.json({ message: "User created successfully" });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  const { data: users, error } = await supabase
    .from("users")
    .select("*")
    .eq("email", email);

  if (error || users.length === 0)
    return res.status(404).json({ error: "User not found" });

  const user = users[0];

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(401).json({ error: "Incorrect password" });

  const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET);

  res.json({ token, userId: user.id });
};
