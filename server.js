const express = require("express");
const app = express();

app.use(express.json());

let orders = [];

// בדיקה שהשרת חי
app.get("/", (req, res) => {
  res.send("GADA Smart Distribution API is running");
});

// יצירת הזמנה
app.post("/orders", (req, res) => {
  const order = {
    id: Date.now(),
    chain: req.body.chain,
    branch: req.body.branch,
    city: req.body.city,
    address: req.body.address,
    notes: req.body.notes,
    status: "new",
    pallets: 0,
    createdAt: new Date()
  };

  orders.push(order);
  res.json(order);
});

// כל ההזמנות
app.get("/orders", (req, res) => {
  res.json(orders);
});

// עדכון הזמנה
app.patch("/orders/:id", (req, res) => {
  const order = orders.find(o => o.id == req.params.id);

  if (!order) return res.status(404).json({ error: "not found" });

  order.status = req.body.status || order.status;
  order.pallets = req.body.pallets ?? order.pallets;

  res.json(order);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
