function initDonateModal() {
  const phone = "0525914007";
  const intlPhone = "972" + phone.substring(1);

  // הרכבת קישור וואטסאפ מלא ותקני
  const thanksBtn = document.getElementById("thanksBtn");
  if (thanksBtn) {
    const msg = encodeURIComponent("תודה רבה על אפליקציית האינסטלטור Berlingo!");
    // const baseUrl = ["https://", "https://whatsapp.com", "/send?phone="].join("");
    const baseUrl = ["https://api.", "whatsapp.com", "/send?phone="].join("");

    thanksBtn.href = baseUrl + intlPhone + "&text=" + msg;
  }

  // טיפול במודל תרומה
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
    navigator.clipboard.writeText(phone).then(() => {
      copyFeedback.textContent = "המספר 052-5914007 הועתק בהצלחה!";
    });
  });
}
