import { dynasties, references } from "./dynasties.js";
import { HistoryMap } from "./map.js";

const byId = (id) => document.getElementById(id);
const getAsset = (id) => new URL(`./assets/${id}.webp`, import.meta.url).href;
const dynastiesById = new Map(dynasties.map((dynasty) => [dynasty.id, dynasty]));
const optionKeys = ["1", "2", "3", "4"];
const game = byId("game");
const results = byId("results");
const options = byId("options");
const feedback = byId("feedback");
const submit = byId("submit");
const toggleMap = byId("toggle-map");
const atlas = byId("atlas");
const atlasSelect = byId("atlas-select");
const sources = byId("sources");
const quizMap = new HistoryMap(byId("quiz-map"));
const atlasMap = new HistoryMap(byId("atlas-map"));

let questions = [];
let answers = [];
let questionIndex = 0;
let selection = null;
let score = 0;
let territoryVisible = true;
let choiceButtons = [];

function shuffle(values) {
  const list = [...values];
  for (let index = list.length - 1; index > 0; index--) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [list[index], list[randomIndex]] = [list[randomIndex], list[index]];
  }
  return list;
}

function startGame() {
  questions = shuffle(dynasties).map((dynasty) => ({
    dynasty,
    choices: shuffle([dynasty.id, ...dynasty.rivals]),
  }));
  questionIndex = 0;
  answers = [];
  score = 0;
  territoryVisible = true;
  results.hidden = true;
  game.hidden = false;
  byId("question-total").textContent = questions.length;
  renderQuestion();
}

function renderProgress() {
  const progress = byId("progress");
  byId("question-number").textContent = questionIndex + 1;
  byId("score").textContent = score;
  const segments = questions.map((_, index) => {
    const cell = document.createElement("span");
    if (answers[index]) cell.className = answers[index].correct ? "correct" : "missed";
    else if (index === questionIndex) cell.className = "current";
    return cell;
  });
  progress.replaceChildren(...segments);
}

function renderQuestion() {
  selection = null;
  const { dynasty, choices } = questions[questionIndex];
  const portrait = byId("portrait");
  portrait.src = getAsset(dynasty.id);
  portrait.alt = `${dynasty.founder}の肖像画`;
  const portraitBack = byId("portrait-back");
  portraitBack.style.setProperty("--portrait-image", `url("${portrait.src}")`);
  portraitBack.style.setProperty("--portrait-position", dynasty.position);
  byId("founder-name").textContent = dynasty.founder;
  byId("founder-reading").textContent = dynasty.reading;
  feedback.hidden = true;
  feedback.replaceChildren();
  submit.textContent = "回答する";
  submit.disabled = true;

  choiceButtons = choices.map((id, index) => {
    const button = document.createElement("button");
    button.className = "option";
    button.type = "button";
    button.setAttribute("aria-pressed", "false");
    const key = document.createElement("span");
    key.className = "option-key";
    key.setAttribute("aria-hidden", "true");
    key.textContent = optionKeys[index];
    const title = document.createElement("span");
    title.textContent = dynastiesById.get(id).realm;
    button.append(key, title);
    button.addEventListener("click", () => select(index));
    return button;
  });
  options.replaceChildren(...choiceButtons);
  renderProgress();
  renderMap();
  const next = questions[questionIndex + 1];
  if (next) {
    const preload = new Image();
    preload.src = getAsset(next.dynasty.id);
  }
}

function renderMap() {
  const { dynasty } = questions[questionIndex];
  const answered = Boolean(answers[questionIndex]);
  toggleMap.setAttribute("aria-pressed", String(territoryVisible));
  toggleMap.querySelector("span").textContent = territoryVisible ? "版図を隠す" : "版図を表示";
  const caption = byId("map-caption");
  caption.previousElementSibling.classList.toggle("is-muted", !territoryVisible);
  if (!territoryVisible) caption.textContent = "版図を非表示";
  else if (answered) caption.textContent = `${dynasty.realm}の最盛期 · ${dynasty.peak}`;
  else caption.textContent = "最盛期の版図";
  quizMap.show(dynasty, territoryVisible, answered);
}

function select(index) {
  if (answers[questionIndex]) return;
  selection = index;
  choiceButtons.forEach((button, index) => button.setAttribute("aria-pressed", String(index === selection)));
  submit.disabled = false;
}

function submitAnswer() {
  if (answers[questionIndex]) {
    if (questionIndex === questions.length - 1) return showResults();
    questionIndex++;
    renderQuestion();
    byId("founder-name").focus({ preventScroll: true });
    game.scrollIntoView({ block: "start" });
    return;
  }

  if (selection === null) return;
  const { dynasty, choices } = questions[questionIndex];
  const chosen = choices[selection];
  const correct = dynasty.id === chosen;
  answers[questionIndex] = { chosen, correct };
  if (correct) score++;

  choiceButtons.forEach((button, index) => {
    button.setAttribute("aria-disabled", "true");
    const isAnswer = choices[index] === dynasty.id;
    if (!isAnswer && index !== selection) return;
    button.classList.add(isAnswer ? "is-correct" : "is-wrong");
    const mark = document.createElement("span");
    mark.className = "option-mark";
    mark.textContent = isAnswer ? "✓" : "×";
    mark.setAttribute("aria-label", isAnswer ? "正解" : "不正解");
    button.append(mark);
  });
  const resultTitle = document.createElement("strong");
  resultTitle.textContent = correct ? `正解！ ${dynasty.realm}` : `正解は「${dynasty.realm}」です`;
  const explanation = document.createElement("p");
  explanation.textContent = `${dynasty.founding}。 ${dynasty.fact}`;
  feedback.classList.toggle("success", correct);
  feedback.hidden = false;
  feedback.replaceChildren(resultTitle, explanation);
  submit.textContent = questionIndex === questions.length - 1 ? "結果を見る" : "次の問題";
  territoryVisible = true;
  renderProgress();
  renderMap();
}

function showResults() {
  game.hidden = true;
  results.hidden = false;
  byId("final-score").textContent = `${questions.length} 問中 ${score} 問正解`;
  byId("review-list").replaceChildren(...questions.map(({ dynasty }, index) => {
    const row = document.createElement("li");
    row.className = answers[index].correct ? "correct" : "missed";
    const description = document.createElement("span");
    const indicator = document.createElement("strong");
    indicator.className = "review-label";
    indicator.textContent = answers[index].correct ? "○" : "×";
    indicator.setAttribute("aria-label", answers[index].correct ? "正解" : "不正解");
    description.append(indicator, `${dynasty.founder} ／ ${dynasty.realm}`);
    const detail = document.createElement("button");
    detail.className = "text-button";
    detail.type = "button";
    detail.textContent = "版図を見る";
    detail.setAttribute("aria-label", `${dynasty.realm}の版図を見る`);
    detail.addEventListener("click", () => openAtlas(dynasty.id));
    row.append(description, detail);
    return row;
  }));
  byId("results-heading").focus();
}

function updateAtlas() {
  const dynasty = dynastiesById.get(atlasSelect.value);
  const portrait = byId("atlas-portrait");
  portrait.src = getAsset(dynasty.id);
  portrait.alt = `${dynasty.founder}の肖像画`;
  portrait.style.objectPosition = `50% ${dynasty.position}`;
  byId("atlas-title").textContent = dynasty.realm;
  byId("atlas-founder").textContent = `${dynasty.founder}（${dynasty.reading}） · 建国 ${dynasty.founding}`;
  byId("atlas-fact").textContent = dynasty.fact;
  byId("atlas-caption").textContent = `${dynasty.realm}の最盛期 · ${dynasty.peak}`;
  atlasMap.show(dynasty, true, true);
}

function openAtlas(initial) {
  atlasSelect.value = initial;
  atlas.showModal();
  updateAtlas();
  atlasSelect.focus();
}

function referenceItem(title, url) {
  const item = document.createElement("li");
  const link = document.createElement("a");
  link.textContent = title;
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  item.append(link);
  return item;
}

atlasSelect.replaceChildren(...dynasties.map(({ id, realm }) => new Option(realm, id)));
byId("source-list").append(...references.map(([title, url]) => referenceItem(title, url)));
const portraitsItem = document.createElement("li");
const portraitList = document.createElement("ul");
portraitList.append(...dynasties.map(({ founder, portrait }) => referenceItem(founder, `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(portrait)}`)));
portraitsItem.append("肖像画（作品・所蔵先は Wikimedia Commons の各ページを参照）", portraitList);
byId("source-list").append(portraitsItem);

submit.addEventListener("click", submitAnswer);
toggleMap.addEventListener("click", () => {
  territoryVisible = !territoryVisible;
  renderMap();
});
byId("open-atlas").addEventListener("click", () => openAtlas(game.hidden ? "qin" : questions[questionIndex].dynasty.id));
atlasSelect.addEventListener("change", updateAtlas);
byId("open-sources").addEventListener("click", () => sources.showModal());
for (const dialog of [atlas, sources]) {
  dialog.querySelector("[data-close]").addEventListener("click", () => dialog.close());
}
byId("restart").addEventListener("click", () => {
  startGame();
  byId("founder-name").focus();
});
document.addEventListener("keydown", (event) => {
  if (game.hidden || atlas.open || sources.open || event.altKey || event.ctrlKey || event.metaKey || event.isComposing) return;
  const index = optionKeys.indexOf(event.key);
  if (index !== -1) {
    event.preventDefault();
    select(index);
  } else if (event.key === "Enter" && !event.repeat && !submit.disabled && (!event.target.closest("button, a, select") || event.target.classList.contains("option"))) {
    event.preventDefault();
    submitAnswer();
  }
});

startGame();
