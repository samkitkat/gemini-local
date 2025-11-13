const form = document.getElementById("ask-form");
const promptEl = document.getElementById("prompt");
const result = document.getElementById("result");
const responseText = document.getElementById("responseText");
const askBtn = document.getElementById("ask-btn");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const prompt = promptEl.value.trim();
  if (!prompt) return;

  setLoading(true);

  try {
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt })
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data?.error || "Unknown error");

    responseText.textContent = data.text || "(No text returned.)";
    result.classList.remove("hidden");
  } catch (err) {
    responseText.textContent = `Error: ${err.message}`;
    result.classList.remove("hidden");
  } finally {
    setLoading(false);
  }
});

function setLoading(isLoading) {
  askBtn.disabled = isLoading;
  askBtn.textContent = isLoading ? "Asking..." : "Ask Gemini";
}