const BERLINGO_CHECKLIST_DATA = [
  {
    category: "חומרי איטום והדבקה",
    items: [
      "פשתן + משחת איטום להברגות",
      "סרט טפלון עבה (תעשייתי)",
      "סיליקון סניטרי ניטרלי (שקוף/לבן) + אקדח סיליקון",
      "דבק PVC לצנרת ביוב",
      "סט גומיות איטום ואטמי O-Ring בגדלים שונים"
    ]
  },
  {
    category: "ברזים ומחברי פליז (1/2 ו-3/4 צול)",
    items: [
      "ברזי ניל 1/2 ל-3/8 (לפחות 3 יחידות)",
      "ניפלים ומופות פליז 1/2 ו-3/4 צול",
      "פקקי בדיקה מפלסטיק/פליז 1/2 צול",
      "צינורות גמישים מחוזקים (30, 40, 50 ס\"מ)",
      "שסתום אל-חזור ופורק לחץ לדוד שמש"
    ]
  },
  {
    category: "אביזרי צנרת SP / PEX (16 ו-20 מ\"מ)",
    items: [
      "מחברי מעבר (זכר/נקבה) 16 מ\"מ ל-1/2 צול",
      "מחברי מעבר 20 מ\"מ ל-3/4 צול",
      "זוויות 90 מעלות ומחברי T (16 ו-20 מ\"מ)",
      "מופות חיבור (תיקון) 16 ו-20 מ\"מ"
    ]
  },
  {
    category: "דלוחין, סיפונים וניקוז",
    items: [
      "סיפון קשיח לכיור מטבח (1.5 צול)",
      "גומיות מעבר לקיר (מנג'ט) 40 מ\"מ ו-50 מ\"מ",
      "מחברי PVC וזוויות 45/90 בקוטר 40 ו-50 מ\"מ",
      "אטמים תחתונים למנגנון ניאגרה סמויה"
    ]
  },
  {
    category: "כלי עבודה ומדידה חובה ברכב",
    items: [
      "מפתח צינורות (סטילסון) + מפתח שוודי",
      "חותך צנרת פלסטיק + מקודד (קליבר 16/20)",
      "קפיץ ידני/חשמלי לפתיחת סתימות",
      "מד לחץ מים (מנומטר) + טסטר חשמל",
      "פנס ראש נטען + סמרטוטי מיקרופייבר ודלי"
    ]
  }
];

function renderChecklist() {
  const contentArea = document.getElementById("contentArea");
  const savedState = JSON.parse(localStorage.getItem("berlingo_checklist") || "{}");

  const totalItems = BERLINGO_CHECKLIST_DATA.reduce((sum, group) => sum + group.items.length, 0);
  const checkedCount = Object.values(savedState).filter(Boolean).length;

  let html = `
    <div class="checklist-summary">
      <div>📦 מוכנות הרכב: <strong>${checkedCount} / ${totalItems}</strong> פריטים</div>
      <button id="resetChecklistBtn" class="btn-reset">🔄 אפס סימונים</button>
    </div>
  `;

  html += BERLINGO_CHECKLIST_DATA.map((group, gIdx) => {
    const itemsHtml = group.items.map((item, iIdx) => {
      const key = `item_${gIdx}_${iIdx}`;
      const isChecked = savedState[key] ? "checked" : "";
      const rowClass = savedState[key] ? "check-row done" : "check-row";
      return `
        <label class="${rowClass}">
          <input type="checkbox" data-key="${key}" ${isChecked} />
          <span>${item}</span>
        </label>
      `;
    }).join("");

    return `
      <article class="card">
        <div class="card-header">
          <h2>${group.category}</h2>
        </div>
        <div class="check-list-group">${itemsHtml}</div>
      </article>
    `;
  }).join("");

  contentArea.innerHTML = html;

  // שמירת סימון ב-localStorage
  contentArea.querySelectorAll('input[type="checkbox"]').forEach((checkbox) => {
    checkbox.addEventListener("change", (e) => {
      const key = e.target.dataset.key;
      savedState[key] = e.target.checked;
      localStorage.setItem("berlingo_checklist", JSON.stringify(savedState));
      renderChecklist();
    });
  });

  // איפוס מלא
  document.getElementById("resetChecklistBtn").addEventListener("click", () => {
    localStorage.removeItem("berlingo_checklist");
    renderChecklist();
  });
}
