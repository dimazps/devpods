const { v4: uuidv4 } = require('uuid');
const { saveGoal, getGoal, updateGoal } = require('./memory');
const { echoTool } = require('../tools/echoTool');
const { mathTool } = require('../tools/mathTool');

// Simple "planner": turns a goal string into a list of tasks
function planFromGoal(goal) {
  const tasks = [];

  if (goal.toLowerCase().includes('echo')) {
    tasks.push({
      id: uuidv4(),
      type: 'tool',
      tool: 'echo',
      params: { message: goal },
    });
  }

  if (goal.toLowerCase().includes('add')) {
    tasks.push({
      id: uuidv4(),
      type: 'tool',
      tool: 'math',
      params: { a: 2, b: 3, op: 'add' },
    });
  }

  if (tasks.length === 0) {
    tasks.push({
      id: uuidv4(),
      type: 'note',
      content: `No tools matched this goal yet. Goal received: "${goal}"`,
    });
  }

  return tasks;
}

// Tool registry
async function runTool(task) {
  switch (task.tool) {
    case 'echo':
      return await echoTool(task.params);
    case 'math':
      return await mathTool(task.params);
    default:
      throw new Error(`Unknown tool: ${task.tool}`);
  }
}

async function executePlan(goalObj) {
  const { id } = goalObj;
  const tasks = goalObj.plan;
  const results = [];

  for (const task of tasks) {
    if (task.type === 'tool') {
      try {
        const output = await runTool(task);
        results.push({
          taskId: task.id,
          status: 'success',
          output,
        });
      } catch (err) {
        results.push({
          taskId: task.id,
          status: 'error',
          error: err.message,
        });
      }
    } else if (task.type === 'note') {
      results.push({
        taskId: task.id,
        status: 'info',
        output: { note: task.content },
      });
    }
  }

  updateGoal(id, {
    status: 'completed',
    results,
  });

  return getGoal(id);
}

async function createGoal(goalText) {
  const id = uuidv4();
  const plan = planFromGoal(goalText);

  const goalObj = {
    id,
    goal: goalText,
    status: 'pending',
    plan,
    results: [],
    createdAt: new Date().toISOString(),
  };

  saveGoal(goalObj);

  // For now we execute synchronously.
  const final = await executePlan(goalObj);
  return final;
}

function getGoalStatus(id) {
  return getGoal(id);
}

module.exports = {
  createGoal,
  getGoalStatus,
};