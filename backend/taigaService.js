import axios from "axios";

export async function fetchTaigaTask() {
  const projectSlug = "zubairjamil418-test-project";
  const ref = 3;

  try {
    // Fetch User Story by Ref
    const taskUrl = `https://api.taiga.io/api/v1/userstories/by_ref?ref=${ref}&project__slug=${projectSlug}`;
    const taskRes = await axios.get(taskUrl);
    const taskData = taskRes.data;

    // Fetch History For ALL Comments
    const historyUrl = `https://api.taiga.io/api/v1/history/userstory/${taskData.id}`;
    const historyRes = await axios.get(historyUrl);

    // Extract Comments
    const comments = historyRes.data
      .filter((item) => item.comment && item.comment !== "")
      .map((item) => ({
        author: item.user.name,
        date: item.created_at,
        text: item.comment,
      }));

    return {
      title: taskData.subject,
      description: taskData.description || "No description",
      status: taskData.status_extra_info?.name || "Unknown",
      created_date: taskData.created_date,
      modified_date: taskData.modified_date,
      comments: comments,
    };
  } catch (error) {
    console.error("Taiga API Error:", error.message);
    if (error.response) {
       console.error("Taiga Status:", error.response.status);
       console.error("Taiga Data:", JSON.stringify(error.response.data));
    }
    throw new Error("Failed to fetch data from Taiga.");
  }
}
