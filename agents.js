(() => {
  if (!navigator.modelContext?.registerTool) return;
  for (const [name, path, description] of [
    ['read_portfolio', '/portfolio.md', 'Read Kalana Hewapathirana’s projects, background and public contact links.'],
    ['read_lab', '/lab/lab.md', 'List Learnova AI Lab learning tools, demos and source repositories.']
  ]) {
    navigator.modelContext.registerTool({
      name, description,
      inputSchema: { type: 'object', properties: {}, additionalProperties: false },
      annotations: { readOnlyHint: true },
      async execute() {
        const response = await fetch(path);
        if (!response.ok) throw new Error('Portfolio resource unavailable');
        return { content: [{ type: 'text', text: await response.text() }] };
      }
    });
  }
})();
