import express from "express";
const router = express.Router();

router.post("/", (req, res) => {
  const { productId, amount } = req.body;

  res.json({
    success: true,
    message: `Payment successful for Rs ${amount}`,
  });
});

export default router;
