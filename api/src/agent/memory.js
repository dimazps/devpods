const goals = new Map();

function saveGoal(goal) {
  goals.set(goal.id, goal);
}

function getGoal(id) {
  return goals.get(id);
}

function updateGoal(id, updates) {
  const existing = goals.get(id);
  if (!existing) return null;
  const updated = { ...existing, ...updates };
  goals.set(id, updated);
  return updated;
}

module.exports = {
  saveGoal,
  getGoal,
  updateGoal,
};