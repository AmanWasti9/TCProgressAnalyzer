export async function analyzeTask() {
  const response = await fetch("http://localhost:5000/analyze-task", {
    method: "POST"
  });

  return response.json();
}
