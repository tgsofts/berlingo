function renderCalculators() {
  const contentArea = document.getElementById("contentArea");
  contentArea.innerHTML = `
    <article class="card">
      <div class="card-header">
        <h2>📐 מחשבון שיפוע ביוב (תקן 1205)</h2>
        <span class="badge">תכנון וביצוע</span>
      </div>
      <p>חשב את הפרש הגובה הנדרש בין נקודת ההתחלה לנקודת הסיום:</p>
      <div class="calc-group">
        <label>אורך הקו (במטרים):</label>
        <input type="number" id="pipeLength" value="3" min="0.5" step="0.5" class="calc-input" />
      </div>
      <div class="calc-group">
        <label>אחוז שיפוע נדרש:</label>
        <select id="pipeSlope" class="calc-input">
          <option value="1.5">1.5% (סטנדרט לקו 110 מ"מ / 4 צול)</option>
          <option value="2" selected>2.0% (סטנדרט לקו 40–50 מ"מ)</option>
          <option value="2.5">2.5% (שיפוע מוגבר למרחקים קצרים)</option>
        </select>
      </div>
      <div id="slopeResult" class="calc-result"></div>
    </article>

    <article class="card">
      <div class="card-header">
        <h2>💰 מחשבון הצעת מחיר מהירה ללקוח</h2>
        <span class="badge">תמחור בשטח</span>
      </div>
      <div class="calc-group">
        <label>עלות חומרים ואביזרים (₪):</label>
        <input type="number" id="matCost" value="150" min="0" step="10" class="calc-input" />
      </div>
      <div class="calc-group">
        <label>עלות עבודה וביקור (₪):</label>
        <input type="number" id="laborCost" value="350" min="0" step="50" class="calc-input" />
      </div>
      <div class="calc-group">
        <label>תוספת מורכבות / חירום / לילה (%):</label>
        <select id="extraPct" class="calc-input">
          <option value="0" selected>0% (עבודה רגילה בשעות היום)</option>
          <option value="25">25% (גישה מורכבת / חציבה קלה)</option>
          <option value="50">50% (קריאת חירום / ערב / שבת)</option>
        </select>
      </div>
      <div id="priceResult" class="calc-result"></div>
    </article>
  `;

  // חישוב שיפוע בזמן אמת
  const lenInput = document.getElementById("pipeLength");
  const slopeInput = document.getElementById("pipeSlope");
  const slopeRes = document.getElementById("slopeResult");

  function updateSlope() {
    const len = parseFloat(lenInput.value) || 0;
    const pct = parseFloat(slopeInput.value) || 0;
    const dropCm = (len * pct).toFixed(1);
    slopeRes.innerHTML = `⬇️ הפרש גובה נדרש: <strong>${dropCm} ס"מ</strong> (${pct} ס"מ לכל מטר אורך)`;
  }

  lenInput.addEventListener("input", updateSlope);
  slopeInput.addEventListener("change", updateSlope);
  updateSlope();

  // חישוב הצעת מחיר בזמן אמת
  const matInput = document.getElementById("matCost");
  const laborInput = document.getElementById("laborCost");
  const extraInput = document.getElementById("extraPct");
  const priceRes = document.getElementById("priceResult");

  function updatePrice() {
    const mat = parseFloat(matInput.value) || 0;
    const labor = parseFloat(laborInput.value) || 0;
    const extra = parseFloat(extraInput.value) || 0;
    const subTotal = mat + labor * (1 + extra / 100);
    const withVat = Math.round(subTotal * 1.18);
    priceRes.innerHTML = `
      לפני מע"מ: <strong>${Math.round(subTotal)} ₪</strong><br/>
      כולל מע"מ (18%): <strong>${withVat} ₪</strong>
    `;
  }

  [matInput, laborInput, extraInput].forEach((el) => el.addEventListener("input", updatePrice));
  updatePrice();
}
