const categories = [
  { name: "玄幻", desc: "热血升级、异世大陆与神秘力量。" },
  { name: "都市", desc: "现实生活中的成长、逆袭与情感。" },
  { name: "仙侠", desc: "御剑飞行、修真问道与宗门争锋。" },
  { name: "历史", desc: "王朝风云、权谋与英雄传奇。" },
  { name: "言情", desc: "双向奔赴、治愈恋爱与人生百味。" },
  { name: "悬疑", desc: "迷局反转、推理探案与人性谜题。" },
];

const ranking = ["长夜问剑", "云海牧神录", "长安旧梦", "万象之城", "她与星河同眠"];

const chapters = [
  {
    title: "第一章 · 雨夜入城",
    content:
      "夜雨如丝，落在青石板上，像一首无人倾听的慢歌。\n\n林烬背着旧剑，站在城门前。守门人看了他一眼，只说：\"进城可以，别惹事。\"\n\n他笑了笑，把斗笠压低，踏进这座灯火与暗影交错的城。",
  },
  {
    title: "第二章 · 酒楼听风",
    content:
      "二层临窗的位置，最适合听消息。\n\n\"北境又起战事了。\"\n\"听说有人在黑市拍到了失传剑谱。\"\n\n林烬端着温酒，指尖敲着桌面，像是在等某个名字出现。",
  },
  {
    title: "第三章 · 夜探旧巷",
    content:
      "子时过后，旧巷只剩风声。\n\n他循着灯笼下的暗记，推开了那扇锈迹斑斑的木门。门后并不宽敞，却摆着一张完整的江湖地图。\n\n地图中央，正是他一直寻找的——天河渡口。",
  },
];

const categoryGrid = document.getElementById("categoryGrid");
const rankingList = document.getElementById("rankingList");
const chapterSelect = document.getElementById("chapterSelect");
const readerContent = document.getElementById("readerContent");
const fontSizeInput = document.getElementById("fontSizeInput");
const themeToggleBtn = document.getElementById("themeToggleBtn");
const startReadBtn = document.getElementById("startReadBtn");

categories.forEach((item) => {
  const card = document.createElement("div");
  card.className = "category-card";
  card.innerHTML = `<h3>${item.name}</h3><p>${item.desc}</p>`;
  categoryGrid.appendChild(card);
});

ranking.forEach((title) => {
  const li = document.createElement("li");
  li.textContent = title;
  rankingList.appendChild(li);
});

chapters.forEach((chapter, index) => {
  const option = document.createElement("option");
  option.value = String(index);
  option.textContent = chapter.title;
  chapterSelect.appendChild(option);
});

function renderChapter(index) {
  const current = chapters[index];
  readerContent.textContent = current.content;
}

chapterSelect.addEventListener("change", (event) => {
  renderChapter(Number(event.target.value));
});

fontSizeInput.addEventListener("input", (event) => {
  readerContent.style.fontSize = `${event.target.value}px`;
});

themeToggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("night");
});

startReadBtn.addEventListener("click", () => {
  document.getElementById("reader").scrollIntoView({ behavior: "smooth" });
});

renderChapter(0);
