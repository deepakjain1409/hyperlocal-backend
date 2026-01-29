const express = require("express");
const couriers = require("../data/couriers");

const router = express.Router();

router.get("/", (req, res) => {
  res.json(couriers);
});

router.post("/:id/move", (req, res) => {
  const courier = couriers.find(c => c.id === req.params.id);
  if (!courier) return res.status(404).json({ message: "Courier not found" });

  courier.location = req.body.location;
  res.json(courier);
});

module.exports = router;
