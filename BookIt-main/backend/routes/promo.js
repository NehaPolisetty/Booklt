import express from "express";
const router = express.Router();

// A simple in-memory list of valid promo codes
const VALID_PROMOS = {
  SAVE10: { type: "percent", value: 10 },
  FLAT100: { type: "flat", value: 100 },
};

// POST /api/promo/validate
router.post("/validate", (req, res) => {
  const { promoCode, subtotal } = req.body;

  if (!promoCode || subtotal === undefined) {
    return res
      .status(400)
      .json({ message: "Promo code and subtotal are required" });
  }

  const code = promoCode.toUpperCase();
  const promo = VALID_PROMOS[code];

  if (!promo) {
    return res.status(404).json({ message: "Invalid promo code" });
  }

  // Calculate discount
  let discount = 0;
  if (promo.type === "percent") {
    discount = (subtotal * promo.value) / 100;
  } else if (promo.type === "flat") {
    discount = promo.value;
  }

  // Ensure discount doesn't exceed subtotal
  if (discount > subtotal) {
    discount = subtotal;
  }

  res.json({
    message: "Promo code applied!",
    discount: Math.round(discount),
    promoCode: code,
  });
});

export default router;
