const couriers = require("../data/couriers");
const calculateDistance = require("../utils/distance");

let lock = false;
const EXPRESS_LIMIT = 5;

function assignCourier(order) {
  if (lock) throw new Error("System busy, try again");
  lock = true;

  try {
    const availableCouriers = couriers.filter(c => c.available);

    let eligible = availableCouriers
      .map(c => ({
        ...c,
        distance: calculateDistance(c.location, order.pickup)
      }))
      .sort((a, b) => a.distance - b.distance);

    if (order.deliveryType === "EXPRESS") {
      eligible = eligible.filter(c => c.distance <= EXPRESS_LIMIT);
    }

    if (eligible.length === 0) {
      return null;
    }

    const selected = couriers.find(c => c.id === eligible[0].id);
    selected.available = false;

    return selected;
  } finally {
    lock = false;
  }
}

module.exports = assignCourier;
