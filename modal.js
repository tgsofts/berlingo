function initDonateModal() {
  const donateBtn = document.getElementById("donateBtn");
  const donateModal = document.getElementById("donateModal");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const copyPhoneBtn = document.getElementById("copyPhoneBtn");
  const copyFeedback = document.getElementById("copyFeedback");

  donateBtn.addEventListener("click", () => {
    copyFeedback.textContent = "";
    donateModal.classList.remove("hidden");
  });

  closeModalBtn.addEventListener("click", () => {
    donateModal.classList.add("hidden");
  });

  copyPhoneBtn.addEventListener("click", () => {
    navigator.clipboard.writeText("0525914007").then(() => {
      copyFeedback.textContent = "המספר 052-5914007 הועתק בהצלחה!";
    });
  });
}
