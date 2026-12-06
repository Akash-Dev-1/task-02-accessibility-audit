const API_BASE = "http://127.0.0.1:8000";
const list = document.querySelector("#issue-list");
const status = document.querySelector("#status");
const refreshButton = document.querySelector("#refresh-button");

function addTextElement(parent, tag, value, className) {
  const element = document.createElement(tag);
  element.textContent = value;
  if (className) element.className = className;
  parent.append(element);
  return element;
}

async function loadIssues() {
  status.textContent = "Loading issues…";
  list.replaceChildren();

  try {
    const response = await fetch(`${API_BASE}/api/issues`);
    if (!response.ok) throw new Error(`Request failed (${response.status})`);
    const issues = await response.json();

    for (const issue of issues) {
      const item = document.createElement("li");
      item.className = "issue-card";
      addTextElement(item, "h3", `${issue.id}: ${issue.title}`);
      addTextElement(item, "p", issue.description);
      addTextElement(item, "p", `Status: ${issue.status}`, "meta");
      list.append(item);
    }
    status.textContent = `${issues.length} sample checks loaded. These are not confirmed website defects.`;
  } catch (error) {
    status.textContent = `Could not load issues. Start the API server and refresh. (${error.message})`;
  }
}

refreshButton.addEventListener("click", loadIssues);
loadIssues();
