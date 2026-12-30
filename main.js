document.addEventListener("DOMContentLoaded", () => {
  let currentTab = "tasks";
  const searchInput = document.getElementById("searchInput");
  const navButtons = document.querySelectorAll(".nav-btn");

  function refreshView() {
  if (currentTab === "calc") {
    searchInput.disabled = true;
    searchInput.placeholder = "מחשבוני שטח פעילים...";
    renderCalculators();
  } else if (currentTab === "checklist") {
    searchInput.disabled = true;
    searchInput.placeholder = "צ'ק-ליסט ציוד ברלינגו...";
    renderChecklist();
  } else {
    searchInput.disabled = false;
    searchInput.placeholder = "חפש תקלה, ניפל, פשתן, דוד...";
    renderTabContent(currentTab, searchInput.value);
  }
}


  navButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      navButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentTab = btn.dataset.tab;
      refreshView();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  searchInput.addEventListener("input", () => {
    if (currentTab !== "calc") {
      refreshView();
    }
  });

  initDonateModal();
  refreshView();
});
