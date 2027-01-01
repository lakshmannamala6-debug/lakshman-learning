const alphabetQuestions = [
  {
    question: "If it is possible to make a meaningful word from the second, third, fourth, fifth and eighth letters of the word MANGROVES, the first letter of the word is your answer. If more than one such word can be formed, your answer is 'X', and if no such word can be formed, your answer is 'Z'.",
    options: ["A", "R", "G", "X", "Z"],
    answer: 3,
    pattern: "Word Formation",
    solution: "The selected letters are A, N, G, R and E. ANGER and RANGE are both meaningful words, so more than one word can be formed. Answer: X.",
},
{
question: "If it is possible to make only one meaningful word with the first, third, fourth and sixth letters of the word LEARNING, using each letter only once, which of the following will be the third letter of that word? If more than one such word can be formed, your answer is 'Y', and if no such word can be formed, your answer is 'Z'.",
options: ["I", "R", "A", "Y", "Z"],
answer: 3,
pattern: "Word Formation",
solution: "The selected letters are L, A, R and I. LIAR and RAIL are both meaningful words, so more than one word can be formed. Answer: Y."
}
];
function startAlphabetTestAgain() {
sessionStorage.setItem("lakshman_previous_app_page", "home");
startFreshRetest("Alphabet Number Series", alphabetQuestions);
}

document.addEventListener("DOMContentLoaded", function() {
const source = document.querySelector('[data-result-subject="Mirror Image"]');
if (!source) return;
const section = source.cloneNode(true);
section.setAttribute("data-result-subject", "Alphabet Number Series");
section.innerHTML = section.innerHTML.replaceAll("Mirror Image", "Alphabet Number Series").replaceAll("mirrorImage", "alphabet").replaceAll("MirrorImage", "Alphabet");
source.before(section);
const originalRender = renderTestResults;
renderTestResults = function() { originalRender(); renderAlphabetResult(section); };
renderTestResults();
});

function renderAlphabetResult(section) {
const records = getTestHistory().map((item, index) => ({item, index})).filter(r => ["alphabet", "alphabet number series"].includes(String(r.item.subject || "").trim().toLowerCase()));
const scores = records.map(r => Number(r.item.score) || 0);
const set = (id, value) => { const el = section.querySelector("#alphabet" + id); if (el) el.textContent = value; };
set("TotalTests", records.length);
const best = records.reduce((b, r) => !b || (Number(r.item.score) || 0) / (Number(r.item.total) || alphabetQuestions.length) >= (Number(b.item.score) || 0) / (Number(b.item.total) || alphabetQuestions.length) ? r : b, null);
set("BestScore", best ? (Number(best.item.score) || 0) + "/" + (Number(best.item.total) || alphabetQuestions.length) : "0/" + alphabetQuestions.length);

const average = records.length ? Math.round(records.reduce((sum, r) => sum + 100 * (Number(r.item.score) || 0) / (Number(r.item.total) || alphabetQuestions.length), 0) / records.length) : 0;
set("AverageScore", average + "%");
const latest = records[records.length - 1];
set("LatestScore", latest ? (Number(latest.item.score) || 0) + "/" + (Number(latest.item.total) || alphabetQuestions.length) : "0/" + alphabetQuestions.length);
const body = section.querySelector("#alphabetHistoryBody");
if (!body) return;
body.replaceChildren();
if (!records.length) body.innerHTML = '<tr><td colspan="7" class="history-empty">No Alphabet Number Series tests attempted yet.</td></tr>';
records.forEach(({item, index}, i) => {
const row = body.insertRow();
[i + 1, item.date || "-", item.time || "-", item.month || "-", item.year || "-", (Number(item.score) || 0) + "/" + (Number(item.total) || alphabetQuestions.length)].forEach(v => { row.insertCell().textContent = v; });
const button = document.createElement("button");
button.type = "button"; button.className = "history-view-btn"; button.textContent = "View Details"; button.dataset.historyIndex = index;
row.insertCell().appendChild(button);
});
}
alphabetQuestions[0].questionHTML = alphabetQuestions[0].question + "<br><br><span lang='te'>MANGROVES అనే పదంలోని 2, 3, 4, 5 మరియు 8వ అక్షరాలతో అర్థవంతమైన పదాన్ని ఏర్పరచగలిగితే, ఆ పదంలోని మొదటి అక్షరం మీ సమాధానం. ఒకటి కంటే ఎక్కువ పదాలు ఏర్పడితే X, ఏ పదమూ ఏర్పడకపోతే Z సమాధానంగా ఇవ్వండి.</span>";
alphabetQuestions[1].questionHTML = alphabetQuestions[1].question + "<br><br><span lang='te'>LEARNING అనే పదంలోని 1, 3, 4 మరియు 6వ అక్షరాలను ఒక్కొక్కటి ఒక్కసారి ఉపయోగించి ఒకే అర్థవంతమైన పదం ఏర్పరచగలిగితే, ఆ పదంలోని మూడవ అక్షరం ఏది? ఒకటి కంటే ఎక్కువ పదాలు ఏర్పడితే Y, ఏ పదమూ ఏర్పడకపోతే Z సమాధానంగా ఇవ్వండి.</span>";
alphabetQuestions.push(
{ question: "If it is possible to make only one meaningful word with the first, second, fifth and ninth letters of MEDIATION, which will be the third letter of that word? If no such word can be made, give X as the answer; if more than one such word can be made, give Z.", options: ["A", "N", "M", "X", "Z"], answer: 4, pattern: "Word Formation", solution: "The selected letters are M, E, A and N. MEAN and NAME are both meaningful words, so the answer is Z." },
{ question: "How many meaningful English words can be formed with the letters EDOM, using each letter only once in each word?", options: ["None / ఏదీ కాదు", "One / ఒకటి", "Two / రెండు", "Three / మూడు", "More than three / మూడు కంటే ఎక్కువ"], answer: 3, pattern: "Word Formation", solution: "MODE, DOME and DEMO can be formed. Answer: Three." },
{ question: "How many meaningful English words can be made with the letters ONDE using each letter only once in each word?", options: ["None / ఏదీ కాదు", "One / ఒకటి", "Two / రెండు", "Three / మూడు", "More than three / మూడు కంటే ఎక్కువ"], answer: 2, pattern: "Word Formation", solution: "NODE and DONE can be formed. Answer: Two." },
{ question: "How many meaningful four-letter English words can be formed with the letters TPSI using each letter only once in each word?", options: ["One / ఒకటి", "Two / రెండు", "Three / మూడు", "Four / నాలుగు", "More than four / నాలుగు కంటే ఎక్కువ"], answer: 2, pattern: "Word Formation", solution: "TIPS, SPIT and PITS can be formed. Answer: Three." }
);
[
"MEDIATION అనే పదంలోని మొదటి, రెండవ, ఐదవ మరియు తొమ్మిదవ అక్షరాలతో ఒకే అర్థవంతమైన పదం ఏర్పడితే, ఆ పదంలోని మూడవ అక్షరం ఏది? ఏ పదమూ ఏర్పడకపోతే X, ఒకటి కంటే ఎక్కువ పదాలు ఏర్పడితే Z సమాధానంగా ఇవ్వండి.",
"EDOM అనే అక్షరాలను ప్రతి పదంలో ఒక్కొక్కసారి మాత్రమే ఉపయోగించి ఎన్ని అర్థవంతమైన ఆంగ్ల పదాలను రూపొందించవచ్చు?",
"ONDE అనే అక్షరాలను ప్రతి పదంలో ఒక్కొక్కసారి మాత్రమే ఉపయోగించి ఎన్ని అర్థవంతమైన ఆంగ్ల పదాలను రూపొందించవచ్చు?",
"TPSI అనే అక్షరాలను ప్రతి పదంలో ఒక్కొక్కసారి మాత్రమే ఉపయోగించి ఎన్ని అర్థవంతమైన నాలుగు అక్షరాల ఆంగ్ల పదాలను రూపొందించవచ్చు?"
].forEach((t, i) => { const q = alphabetQuestions[i + 2]; q.questionHTML = q.question + "<br><br><span lang='te'>" + t + "</span>"; });