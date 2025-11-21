const { createClient } = require("@supabase/supabase-js");

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
);

exports.addExpense = async (req, res) => {
  const { userId, amount, category, note } = req.body;

  const { error } = await supabase.from("expenses").insert([
    { user_id: userId, amount, category, note }
  ]);

  if (error) return res.status(400).json({ error });

  res.json({ message: "Expense added successfully" });
};

exports.getExpenses = async (req, res) => {
  const { userId } = req.query;

  const { data, error } = await supabase
    .from("expenses")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) return res.status(400).json({ error });

  res.json(data);
};
