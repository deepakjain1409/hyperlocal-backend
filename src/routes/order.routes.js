const express = require("express");
const orders = require("../data/orders");
const assignCourier = require("../services/assignment.service");
const isValidTransition = require("../services/orderState.service");

const router = express.Router();

router.post("/", (req, res) => {
  const { pickup, drop, deliveryType } = req.body;

  const order = {
    id: "O" + (orders.length + 1),
    pickup,
    drop,
    deliveryType,
    status: "CREATED",
    courier: null
  };

  try {
    const courier = assignCourier(order);
    if (courier) {
      order.status = "ASSIGNED";
      order.courier = courier.id;
    }
  } catch (e) {
    return res.status(409).json({ message: e.message });
  }

  orders.push(order);
  res.json(order);
});

router.patch("/:id/state", (req, res) => {
  const order = orders.find(o => o.id === req.params.id);
  if (!order) return res.status(404).json({ message: "Order not found" });

  const { state } = req.body;

  if (!isValidTransition(order.status, state)) {
    return res.status(400).json({ message: "Invalid state transition" });
  }

  order.status = state;
  res.json(order);
});

router.get("/", (req, res) => {
  res.json(orders);
});

module.exports = router;
