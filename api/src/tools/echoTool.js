async function echoTool(params) {
  const { message } = params;
  return {
    type: 'echo',
    input: message,
    output: `Echo: ${message}`,
  };
}

module.exports = { echoTool };