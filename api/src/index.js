const express = require('express');
const bodyParser = require('body-parser');
const { createGoal, getGoalStatus } = require('./agent/orchestrator');

const app = express();
const port = 3000;

app.use(bodyParser.json());

// Healthcheck
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'agent-orchestrator' });
});

// Create a new goal
app.post('/agent/goal', async (req, res) => {
  const { goal } = req.body;
  if (!goal || typeof goal !== 'string') {
    return res.status(400).json({ error: 'goal (string) is required' });
  }

  const result = await createGoal(goal);
  res.status(201).json(result);
});

// Check goal status
app.get('/agent/goal/:id', (req, res) => {
  const { id } = req.params;
  const status = getGoalStatus(id);
  if (!status) {
    return res.status(404).json({ error: 'goal not found' });
  }
  res.json(status);
});

app.listen(port, () => {
  console.log(`Agent Orchestrator API listening on port ${port}`);
});