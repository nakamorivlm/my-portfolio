// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: deep-gray; icon-glyph: tachometer-alt;

// OBSIDIAN TITANIUM // EDITION 01
// Главный приборный виджет телеметрии (Средний размер 4x2) для iPhone 14 Pro Max
// Проверенная версия с живым системным таймером времени (без задержки WidgetKit)

const w = new ListWidget();
w.backgroundColor = new Color("#121418");
w.setPadding(16, 18, 16, 18);
w.url = "calshow://";

const now = new Date();
const days = ["ВС", "ПН", "ВТ", "СР", "ЧТ", "ПТ", "СБ"];
const months = [
  "ЯНВАРЯ", "ФЕВРАЛЯ", "МАРТА", "АПРЕЛЯ", "МАЯ", "ИЮНЯ",
  "ИЮЛЯ", "АВГУСТА", "СЕНТЯБРЯ", "ОКТЯБРЯ", "НОЯБРЯ", "ДЕКАБРЯ"
];
const pad = (n) => String(n).padStart(2, "0");

const root = w.addStack();
root.layoutHorizontally();
root.centerAlignContent();

// Левая колонка: хронометр и дата
const left = root.addStack();
left.layoutVertically();
left.size = new Size(172, 118);

const tagRow = left.addStack();
tagRow.centerAlignContent();
const dot = tagRow.addText("● ");
dot.font = Font.mediumMonospacedSystemFont(9);
dot.textColor = new Color("#C6A87C");

const dateTxt = tagRow.addText(`${days[now.getDay()]} · ${now.getDate()} ${months[now.getMonth()]}`);
dateTxt.font = Font.mediumMonospacedSystemFont(10);
dateTxt.textColor = new Color("#8E939B");

left.addSpacer(8);

const liveTime = left.addDate(now);
liveTime.applyTimeStyle();
liveTime.font = Font.semiboldMonospacedSystemFont(35);
liveTime.textColor = new Color("#ECEEF2");

left.addSpacer(10);

const subTxt = left.addText("OBSIDIAN // 14 PRO MAX");
subTxt.font = Font.regularMonospacedSystemFont(9);
subTxt.textColor = new Color("#6E7480");

root.addSpacer(14);

// Правая колонка: заряд АКБ, цикл суток и следующая встреча из Календаря
const right = root.addStack();
right.layoutVertically();

const batPct = Math.round(Device.batteryLevel() * 100);
const batLbl = right.addText(`ЗАРЯД АКБ   ${batPct}%`);
batLbl.font = Font.mediumMonospacedSystemFont(10);
batLbl.textColor = new Color("#D4D7DC");
right.addSpacer(5);

const dayProgress = Math.round(((now.getHours() * 60 + now.getMinutes()) / 1440) * 100);
const cycLbl = right.addText(`ЦИКЛ СУТОК  ${dayProgress}%`);
cycLbl.font = Font.mediumMonospacedSystemFont(10);
cycLbl.textColor = new Color("#C6A87C");
right.addSpacer(14);

let upcoming = null;
try {
  const events = await CalendarEvent.today([]);
  upcoming = events.find((e) => e.endDate > now && !e.isAllDay);
} catch (err) {
  // Если доступ к Календарю ещё не выдан, выводим нейтральный статус
}

const nextHdr = right.addText(
  upcoming
    ? `ДАЛЕЕ · ${pad(upcoming.startDate.getHours())}:${pad(upcoming.startDate.getMinutes())}`
    : "КАЛЕНДАРЬ"
);
nextHdr.font = Font.semiboldMonospacedSystemFont(9);
nextHdr.textColor = new Color("#C6A87C");
right.addSpacer(3);

const nextTitle = right.addText(upcoming ? upcoming.title : "Свободный горизонт");
nextTitle.font = Font.mediumSystemFont(12);
nextTitle.textColor = new Color("#D4D7DC");
nextTitle.lineLimit = 1;

if (config.runsInWidget) {
  Script.setWidget(w);
} else {
  await w.presentMedium();
}
Script.complete();
