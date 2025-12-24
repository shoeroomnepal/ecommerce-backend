import express from "express";

const router = express.Router();

// In-memory cart storage (for now)
let cart = [];

// Get all cart items
router.get("/", (req, res) => {
  res.json(cart);
});

// Add item to cart
router.post("/add", (req, res) => {
  const { id, name, price, quantity } = req.body;
  const exists = cart.find(item => item.id === id);

  if (exists) {
    cart = cart.map(item =>
      item.id === id ? { ...item, quantity: item.quantity + quantity } : item
    );
  } else {
    cart.push({ id, name, price, quantity });
  }

  res.json(cart);
});

// Remove item from cart
router.delete("/remove/:id", (req, res) => {
  const id = parseInt(req.params.id);
  cart = cart.filter(item => item.id !== id);
  res.json(cart);
});

// Clear cart
router.delete("/clear", (req, res) => {
  cart = [];
  res.json(cart);
});

export default router;
