const schedules = {
  115: [
    {
      month: "10 月",
      englishMonth: "OCT",
      theme: "準備開始",
      events: [
        { day: "01", title: "招生簡章公告", description: "各校公告招生名額與申請條件", status: "公告" },
        { day: "15", title: "備審資料準備提醒", description: "確認自傳、學習歷程與作品集內容", status: "準備中" },
      ],
    },
    {
      month: "11 月",
      englishMonth: "NOV",
      theme: "申請送出",
      events: [
        { day: "04", title: "第一階段報名開始", description: "依各校規定完成線上報名與資料上傳", status: "重要", important: true },
        { day: "18", title: "第一階段報名截止", description: "留意各校截止時間與繳費完成狀態", status: "截止", important: true },
      ],
    },
    {
      month: "12 月",
      englishMonth: "DEC",
      theme: "面試與放榜",
      events: [
        { day: "06", title: "第二階段甄試", description: "依校系通知參加面試、筆試或實作", status: "甄試" },
        { day: "27", title: "錄取結果公告", description: "至各校招生網站查詢結果與後續報到資訊", status: "放榜", important: true },
      ],
    },
  ],
  114: [
    {
      month: "09 月",
      englishMonth: "SEP",
      theme: "資訊公告",
      events: [
        { day: "20", title: "招生簡章陸續公告", description: "開始整理有興趣的校系與申請條件", status: "公告" },
      ],
    },
    {
      month: "11 月",
      englishMonth: "NOV",
      theme: "報名申請",
      events: [
        { day: "08", title: "第一階段報名開始", description: "完成報名、繳費與備審資料上傳", status: "重要", important: true },
        { day: "22", title: "第一階段報名截止", description: "確認資料送出與繳費狀態", status: "截止", important: true },
      ],
    },
    {
      month: "12 月",
      englishMonth: "DEC",
      theme: "甄試結果",
      events: [
        { day: "14", title: "第二階段甄試", description: "依校系通知參加面試或實作", status: "甄試" },
        { day: "28", title: "錄取結果公告", description: "查詢錄取結果與後續報到資訊", status: "放榜", important: true },
      ],
    },
  ],
};

const yearSelect = document.querySelector("[name='year']");
const yearLabel = document.querySelector("#schedule-year-label");
const scheduleContent = document.querySelector("#schedule-content");

function renderEvent(event, englishMonth) {
  const importantClass = event.important ? " is-important" : "";

  return `
    <article class="schedule-item">
      <div class="schedule-date"><strong>${event.day}</strong><span>${englishMonth}</span></div>
      <div><h3>${event.title}</h3><p>${event.description}</p></div>
      <span class="schedule-status${importantClass}">${event.status}</span>
    </article>
  `;
}

function renderSchedules(year) {
  const yearSchedules = schedules[year] || [];

  scheduleContent.innerHTML = yearSchedules.map((month) => `
    <section class="schedule-month" aria-label="${month.month} ${month.theme}">
      <h2 class="month-heading"><strong>${month.month}</strong><span>${month.theme}</span></h2>
      <div class="schedule-list">
        ${month.events.map((event) => renderEvent(event, month.englishMonth)).join("")}
      </div>
    </section>
  `).join("");

  yearLabel.textContent = `${year} 學年度特殊選才日程`;
}

function handleYearChange() {
  renderSchedules(yearSelect.value);
}

function init() {
  renderSchedules(yearSelect.value);
  yearSelect.addEventListener("change", handleYearChange);
}

init();
