export function buildPrompt(task) {
  const commentsText = task.comments
    .map((c) => `- [${c.date}] ${c.author}: ${c.text}`) // date Zubair: Comment
    .join("\n");

  return `
You are a project management assistant.

Task Title:
${task.title}

Task Description:
${task.description}

Task Status:
${task.status}

Comments / Updates:
${commentsText || "No comments yet."}

Analyze this task and return:

1. Current progress
2. Work completed
3. Work still pending
4. Open questions or blockers
5. Estimated time required to complete

Respond clearly in bullet points.
`;
}
