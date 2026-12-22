const admissions = [
  { school: "國立臺灣藝術大學", department: "設計學系｜視覺傳達設計組", field: "藝術與設計", region: "北部", year: "115 學年度", quota: 2, city: "新北市" },
  { school: "國立政治大學", department: "傳播學院｜數位內容與科技組", field: "人文與社會", region: "北部", year: "115 學年度", quota: 3, city: "臺北市" },
  { school: "國立臺灣大學", department: "電機工程學系｜資訊組", field: "理工與資訊", region: "北部", year: "115 學年度", quota: 1, city: "臺北市" },
  { school: "長庚大學", department: "生物醫學系｜跨域人才組", field: "醫學與生命科學", region: "北部", year: "115 學年度", quota: 2, city: "桃園市" },
];

const list = document.querySelector("#admission-list");
const form = document.querySelector(".admission-search");
const keywordInput = document.querySelector("#keyword");
const regionSelect = document.querySelector("[name='region']");
const fieldSelect = document.querySelector("[name='field']");
const yearSelect = document.querySelector("[name='year']");
const resultCount = document.querySelector(".result-count");

function getFilters() {
  return {
    keyword: keywordInput.value.trim().toLowerCase(),
    region: regionSelect.value,
    field: fieldSelect.value,
    year: yearSelect.value,
  };
}

function filterAdmissions(filters) {
  return admissions.filter((item) => {
    const searchableText = `${item.school} ${item.department} ${item.field}`.toLowerCase();
    const matchesKeyword = !filters.keyword || searchableText.includes(filters.keyword);
    const matchesRegion = !filters.region || item.region === filters.region;
    const matchesField = !filters.field || item.field === filters.field;
    const matchesYear = !filters.year || item.year === filters.year;

    return matchesKeyword && matchesRegion && matchesField && matchesYear;
  });
}

function renderAdmissions(items) {
  if (items.length === 0) {
    list.innerHTML = `<div class="no-results">找不到符合條件的校系，請換個關鍵字或篩選條件。</div>`;
  } else {
    list.innerHTML = items.map((item) => `
      <article class="admission-card">
        <div class="card-meta"><span class="card-tag">${item.field}</span><span>${item.year}</span></div>
        <h3>${item.school}</h3>
        <p class="department">${item.department}</p>
        <div class="card-details"><span>名額 ${item.quota} 名</span><span>${item.city}</span></div>
        <a class="card-link" href="admissions.html">查看招生資訊</a>
      </article>
    `).join("");
  }

  resultCount.textContent = `共 ${items.length} 個校系`;
}

function handleSearch(event) {
  event.preventDefault();
  renderAdmissions(filterAdmissions(getFilters()));
}

function init() {
  renderAdmissions(admissions);
  form.addEventListener("submit", handleSearch);
  regionSelect.addEventListener("change", handleSearch);
  fieldSelect.addEventListener("change", handleSearch);
  yearSelect.addEventListener("change", handleSearch);
}

init();
