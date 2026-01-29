const allowedTransitions = {
  CREATED: ["ASSIGNED", "CANCELLED"],
  ASSIGNED: ["PICKED_UP", "CANCELLED"],
  PICKED_UP: ["IN_TRANSIT"],
  IN_TRANSIT: ["DELIVERED"]
};

function isValidTransition(current, next) {
  return allowedTransitions[current]?.includes(next);
}

module.exports = isValidTransition;
