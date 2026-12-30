function renderTabContent(tab, filterText = "") {
  const contentArea = document.getElementById("contentArea");
  const items = (window.BERLINGO_DATA && window.BERLINGO_DATA[tab]) || [];
  const query = filterText.trim().toLowerCase();

  const filtered = items.filter((item) => {
    const textPool = [
      item.title,
      item.category,
      item.description || "",
      item.needed || "",
      ...(item.steps || [])
    ].join(" ").toLowerCase();
    return textPool.includes(query);
  });

  if (filtered.length === 0) {
    contentArea.innerHTML = `<div class="card"><p>לא נמצאו תוצאות עבור "<strong>${filterText}</strong>".</p></div>`;
    return;
  }

  contentArea.innerHTML = filtered.map((item) => {
    if (tab === "tasks") {
      const stepsHtml = item.steps.map((s) => `<li>${s}</li>`).join("");
      return `
        <article class="card">
          <div class="card-header">
            <h2>${item.title}</h2>
            <span class="badge">${item.category}</span>
          </div>
          <ol>${stepsHtml}</ol>
          <div class="tag-row"><strong>🧰 צריך בשטח:</strong> ${item.needed}</div>
        </article>`;
    }
    return `
      <article class="card">
        <div class="card-header">
          <h2>${item.title}</h2>
          <span class="badge">${item.category}</span>
        </div>
        <p>${item.description}</p>
        <div class="tag-row"><strong>💡 טיפ זהב:</strong> ${item.tip}</div>
      </article>`;
  }).join("");
}
