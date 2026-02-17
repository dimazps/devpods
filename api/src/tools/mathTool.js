async function mathTool(params) {
  const { a, b, op } = params;

  let result;
  switch (op) {
    case 'add':
      result = a + b;
      break;
    case 'sub':
      result = a - b;
      break;
    case 'mul':
      result = a * b;
      break;
    case 'div':
      result = b !== 0 ? a / b : null;
      break;
    default:
      throw new Error(`Unsupported operation: ${op}`);
  }

  return {
    type: 'math',
    op,
    a,
    b,
    result,
  };
}

module.exports = { mathTool };