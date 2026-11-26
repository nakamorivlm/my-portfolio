// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: deep-gray; icon-glyph: clock;

// OBSIDIAN TITANIUM // EDITION 01
// Компактный квадратный модуль хронометрии и АКБ (Малый размер 2x2)

const w = new ListWidget();
w.backgroundColor = new Color("#121418");
w.setPadding(14, 15, 14, 15);

const now = new Date();
const days = ["ВС", "ПН", "ВТ", "СР", "ЧТ", "ПТ", "СБ"];

const top = w.addStack();
top.centerAlignContent();
const dot = top.addText("● ");
dot.font = Font.mediumMonospacedSystemFont(8);
dot.textColor = new Color("#C6A87C");
const dTxt = top.addText(`${days[now.getDay()]} · ${now.getDate()}`);
dTxt.font = Font.semiboldMonospacedSystemFont(10);
dTxt.textColor = new Color("#8E939B");

w.addSpacer();

const liveTime = w.addDate(now);
liveTime.applyTimeStyle();
liveTime.font = Font.semiboldMonospacedSystemFont(28);
liveTime.textColor = new Color("#ECEEF2");

w.addSpacer();

const batPct = Math.round(Device.batteryLevel() * 100);
const bot = w.addText(`АКБ ${batPct}%`);
bot.font = Font.mediumMonospacedSystemFont(10);
bot.textColor = new Color("#C6A87C");

if (config.runsInWidget) {
  Script.setWidget(w);
} else {
  await w.presentSmall();
}
Script.complete();
