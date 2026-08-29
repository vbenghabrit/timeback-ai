exports.handler = async () => {
  const ai = process.env.XAI_API_KEY
    ? "xai"
    : process.env.OPENAI_API_KEY
      ? "openai"
      : process.env.ANTHROPIC_API_KEY
        ? "anthropic"
        : "demo";
  return {
    statusCode: 200,
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ ok: true, ai })
  };
};
