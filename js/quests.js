// ===============================
// Quests
// Students choose a skill, prove it in a 5-question quest,
// and level up automatically when they pass (4+ first-try correct).
// Difficulty follows the student's rank in that skill:
//   Ranks 1-3   Stage 1  age 5 start: CVC words (cat, dog, sun)
//   Ranks 4-6   Stage 2  blends/digraphs, sight words (ship, frog, tree)
//   Ranks 7-9   Stage 3  grade 1: long vowels, sentences (cake, rabbit)
//   Ranks 10+   Stage 4  grade 2: bigger words, comprehension
// ===============================

const QUEST_SKILLS = {
    reading:  { label: "Reading",  icon: "assets/icons/reading.png",  emoji: "📖" },
    writing:  { label: "Writing",  icon: "assets/icons/writing.png",  emoji: "✏️" },
    phonics:  { label: "Spelling", icon: "assets/icons/phonics.png",  emoji: "🔤" },
    numeracy: { label: "Numeracy", icon: "assets/icons/numeracy.png", emoji: "🔢" }
};

const QUEST_WORDS = {
    1: [
        ["cat","🐱"],["dog","🐶"],["pig","🐷"],["sun","☀️"],["bus","🚌"],
        ["egg","🥚"],["bed","🛏️"],["cup","☕"],["hat","🎩"],["fox","🦊"],
        ["hen","🐔"],["cow","🐄"],["bee","🐝"],["ant","🐜"],["jam","🍓"],
        ["box","📦"],["map","🗺️"],["net","🥅"],["top","🌀"],["bat","🦇"]
    ],
    2: [
        ["ship","🚢"],["fish","🐟"],["frog","🐸"],["star","⭐"],["tree","🌳"],
        ["bird","🐦"],["duck","🦆"],["milk","🥛"],["hand","✋"],["book","📚"],
        ["moon","🌙"],["rain","🌧️"],["snow","❄️"],["bear","🐻"],["lion","🦁"],
        ["jump","🤸"],["swim","🏊"],["king","👑"],["ring","💍"],["boat","⛵"]
    ],
    3: [
        ["cake","🍰"],["bike","🚲"],["home","🏠"],["train","🚂"],["beach","🏖️"],
        ["night","🌃"],["rabbit","🐰"],["garden","🌻"],["school","🏫"],["friend","🧑‍🤝‍🧑"],
        ["window","🪟"],["yellow","🟡"],["monkey","🐵"],["tiger","🐯"],["apple","🍎"],
        ["happy","😊"],["water","💧"],["horse","🐴"],["plane","✈️"],["smile","😄"]
    ],
    4: [
        ["dragon","🐉"],["castle","🏰"],["treasure","💎"],["morning","🌅"],["thunder","⛈️"],
        ["picture","🖼️"],["library","📖"],["journey","🧭"],["surprise","🎁"],["together","🤝"],
        ["remember","🧠"],["question","❓"],["adventure","🗺️"],["butterfly","🦋"],["elephant","🐘"],
        ["rainbow","🌈"],["mountain","⛰️"],["penguin","🐧"],["dinosaur","🦕"],["umbrella","☂️"]
    ]
};

const QUEST_SENTENCES = {
    1: ["I see a cat.", "The dog is big.", "I can run.", "The sun is hot.", "I like jam.", "The pig is pink."],
    2: ["The frog can jump.", "I see a big tree.", "The bird can fly.", "We swim in the rain.", "The king has a ring.", "I drink cold milk."],
    3: ["The rabbit hops in the garden.", "My friend rides a bike.", "We play at the beach.", "The monkey likes yellow bananas.", "I smile at school.", "The train goes home at night."],
    4: ["The dragon guards the castle treasure.", "We read books together in the library.", "Thunder rumbled over the mountain.", "The butterfly surprised us in the morning.", "Remember to bring your umbrella.", "Our journey begins with a question."]
};

function questStageForRank(rank) {
    const r = Math.max(1, Number(rank) || 1);
    if (r <= 3) return 1;
    if (r <= 6) return 2;
    if (r <= 9) return 3;
    return 4;
}

function questShuffle(list, rng) {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function questPick(list, n, rng) {
    return questShuffle(list, rng).slice(0, n);
}

// Simple numeracy, same stages:
//   Stage 1  count 1-5, tap the number
//   Stage 2  count to 10, picture addition, number after
//   Stage 3  grade 1: add/subtract within 20, missing number
//   Stage 4  grade 2: within 100, groups (early multiplication), word problems
function buildNumeracyQuestions(stage, rng) {
    const questions = [];
    const num = (min, max) => min + Math.floor(rng() * (max - min + 1));
    const things = ["🍎", "⭐", "🐶", "🎈", "🍓", "🦋"];
    const choicesFor = (answer, spread) => {
        const set = new Set([answer]);
        while (set.size < 3) {
            const c = answer + num(-spread, spread);
            if (c >= 0) set.add(c);
        }
        return questShuffle([...set].map(String), rng);
    };
    const add = (prompt, display, speak, answer, spread = 2) => questions.push({
        type: "choice", prompt, display, speak,
        choices: choicesFor(answer, spread), answer: String(answer)
    });

    for (let i = 0; i < 5; i++) {
        const thing = things[num(0, things.length - 1)];
        if (stage === 1) {
            const n = num(1, 5);
            if (i % 2 === 0) {
                add("Count! How many do you see?", thing.repeat(n),
                    "Count them. How many do you see?", n, 1);
            } else {
                add("Tap the number you hear.", "🔢",
                    `Tap the number ${n}.`, n, 1);
            }
        } else if (stage === 2) {
            if (i % 3 === 0) {
                const n = num(4, 10);
                add("Count! How many do you see?", thing.repeat(n),
                    "Count them. How many do you see?", n);
            } else if (i % 3 === 1) {
                const a = num(1, 5), b = num(1, 5);
                add("How many altogether?",
                    `${thing.repeat(a)} + ${thing.repeat(b)}`,
                    `${a} plus ${b}. How many altogether?`, a + b);
            } else {
                const n = num(2, 9);
                add("What number comes after?", `${n}, ___`,
                    `What number comes after ${n}?`, n + 1);
            }
        } else if (stage === 3) {
            if (i % 3 === 0) {
                const a = num(4, 12), b = num(2, 8);
                add("Add the numbers.", `${a} + ${b} = ___`,
                    `${a} plus ${b} equals what?`, a + b, 3);
            } else if (i % 3 === 1) {
                const a = num(8, 18), b = num(2, 7);
                add("Take away.", `${a} − ${b} = ___`,
                    `${a} take away ${b} equals what?`, a - b, 3);
            } else {
                const a = num(3, 9), total = a + num(2, 8);
                add("What number is missing?", `${a} + ___ = ${total}`,
                    `${a} plus what equals ${total}?`, total - a, 3);
            }
        } else {
            if (i % 4 === 0) {
                const a = num(15, 60), b = num(9, 35);
                add("Add the numbers.", `${a} + ${b} = ___`,
                    `${a} plus ${b} equals what?`, a + b, 5);
            } else if (i % 4 === 1) {
                const a = num(30, 90), b = num(11, 29);
                add("Take away.", `${a} − ${b} = ___`,
                    `${a} take away ${b} equals what?`, a - b, 5);
            } else if (i % 4 === 2) {
                const groups = num(2, 5), each = num(2, 5);
                add("How many altogether?",
                    Array(groups).fill(thing.repeat(each)).join("  "),
                    `${groups} groups of ${each}. How many altogether?`,
                    groups * each, 4);
            } else {
                const a = num(8, 25), b = num(4, 15);
                add("Read and solve.",
                    `You have ${a} stickers. You get ${b} more. How many now?`,
                    `You have ${a} stickers. You get ${b} more. How many now?`,
                    a + b, 5);
            }
        }
    }
    return questions;
}

// Build one quest: 5 questions for a skill at a rank.
// Question types rotate so a quest never feels like one drill repeated.
function buildQuest(skill, rank, rng = Math.random) {
    const stage = questStageForRank(rank);
    if (skill === "numeracy") {
        return { skill, stage, questions: buildNumeracyQuestions(stage, rng) };
    }
    const words = questPick(QUEST_WORDS[stage], 5, rng);
    const sentences = questPick(QUEST_SENTENCES[stage], 5, rng);
    const questions = [];

    words.forEach(([word, emoji], i) => {
        const others = questPick(QUEST_WORDS[stage].filter(w => w[0] !== word), 2, rng);

        if (skill === "reading") {
            if (stage >= 3 && i % 2 === 1) {
                const sentence = stage === 3
                    ? `I see a ${word}.`
                    : `The ${word} is amazing!`;
                questions.push({
                    type: "choice",
                    prompt: "Read the sentence. Tap the picture.",
                    display: sentence,
                    speak: sentence,
                    choices: questShuffle([emoji, ...others.map(w => w[1])], rng),
                    answer: emoji,
                    bigChoices: true
                });
            } else {
                questions.push({
                    type: "choice",
                    prompt: "Read the word. Tap the picture.",
                    display: word,
                    speak: word,
                    choices: questShuffle([emoji, ...others.map(w => w[1])], rng),
                    answer: emoji,
                    bigChoices: true
                });
            }
        } else if (skill === "phonics") {
            if (stage === 1 || i % 2 === 0) {
                // Missing-letter spelling: c _ t
                const pos = stage === 1 ? 1 : Math.floor(rng() * word.length);
                const missing = word[pos];
                const letters = questShuffle(
                    [missing, ...questPick("abcdefghijklmnopqrstuvwxyz".split("").filter(l => l !== missing), 2, rng)],
                    rng
                );
                questions.push({
                    type: "choice",
                    prompt: "Listen. Which letter is missing?",
                    display: word.split("").map((l, j) => j === pos ? "_" : l).join(" "),
                    speak: word,
                    choices: letters,
                    answer: missing
                });
            } else {
                questions.push({
                    type: "build",
                    prompt: "Listen. Build the word.",
                    display: emoji,
                    speak: word,
                    tiles: questShuffle(word.split(""), rng),
                    answer: word
                });
            }
        } else if (skill === "writing") {
            const sentence = sentences[i];
            const parts = sentence.replace(".", "").split(" ");
            if (i % 2 === 0) {
                questions.push({
                    type: "build",
                    prompt: "Build the sentence.",
                    display: "✏️",
                    speak: sentence,
                    tiles: questShuffle(parts, rng),
                    answer: parts.join(" "),
                    sentence: true
                });
            } else {
                const pos = Math.floor(rng() * parts.length);
                const missing = parts[pos];
                const pool = [...new Set([
                    ...QUEST_WORDS[stage].map(w => w[0]),
                    "I", "the", "a", "is", "can", "see", "like", "we", "my", "in", "on", "at"
                ])].filter(w => w.toLowerCase() !== missing.toLowerCase());
                const distractors = questPick(pool, 2, rng);
                questions.push({
                    type: "choice",
                    prompt: "Which word finishes the sentence?",
                    display: parts.map((w, j) => j === pos ? "____" : w).join(" ") + ".",
                    speak: sentence,
                    choices: questShuffle([missing, ...distractors], rng),
                    answer: missing
                });
            }
        }
    });

    return { skill, stage, questions };
}

// Exposed for local tests and the teacher preview.
window.QuestEngine = { buildQuest, stageForRank: questStageForRank, SKILLS: QUEST_SKILLS };

// ===============================
// Quest screen UI
// ===============================

const questState = {
    skill: null,
    quest: null,
    index: 0,
    score: 0,
    tries: 0,
    built: []
};

const questEls = {};
[
    "quest-board", "quest-play", "quest-result", "quest-title", "quest-progress",
    "quest-prompt", "quest-display", "quest-choices", "quest-built",
    "quest-feedback", "quest-speak", "quest-next", "quest-result-title",
    "quest-result-text", "quest-again", "quest-back", "quest-result-back"
].forEach(id => questEls[id] = document.getElementById(id));

function questSpeak(text) {
    if (!("speechSynthesis" in window) || !text) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = 0.8;
    speechSynthesis.speak(u);
}

function questTodayKey(student, skill) {
    const d = new Date();
    return `lexari-quest-${student.name}-${skill}-${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

function questAlreadyLeveledToday(student, skill) {
    if (student.dailyProgress && student.dailyProgress[skill]) return true;
    try { return localStorage.getItem(questTodayKey(student, skill)) === "done"; }
    catch (e) { return false; }
}

function questMarkLeveledToday(student, skill) {
    try { localStorage.setItem(questTodayKey(student, skill), "done"); } catch (e) {}
}

window.openQuestBoard = function () {
    const student = game.getCurrentStudent();
    questEls["quest-board"].style.display = "block";
    questEls["quest-play"].style.display = "none";
    questEls["quest-result"].style.display = "none";

    document.querySelectorAll(".quest-skill-card").forEach(card => {
        const skill = card.dataset.skill;
        const rank = student ? (student.skills[skill] || 1) : 1;
        const stage = questStageForRank(rank);
        const done = student ? questAlreadyLeveledToday(student, skill) : false;
        card.querySelector(".quest-skill-rank").textContent =
            done ? `Rank ${rank} · ⭐ Done today` : `Rank ${rank} · Stage ${stage}`;
        card.classList.toggle("quest-done", done);
    });
};

function startQuest(skill) {
    const student = game.getCurrentStudent();
    const rank = student ? (student.skills[skill] || 1) : 1;
    questState.skill = skill;
    questState.quest = buildQuest(skill, rank);
    questState.index = 0;
    questState.score = 0;
    questEls["quest-board"].style.display = "none";
    questEls["quest-result"].style.display = "none";
    questEls["quest-play"].style.display = "block";
    questEls["quest-title"].textContent =
        `${QUEST_SKILLS[skill].emoji} ${QUEST_SKILLS[skill].label} Quest · Stage ${questState.quest.stage}`;
    showQuestQuestion();
}

function showQuestQuestion() {
    const q = questState.quest.questions[questState.index];
    questState.tries = 0;
    questState.built = [];
    questEls["quest-progress"].textContent =
        "⭐".repeat(questState.score) +
        `  Question ${questState.index + 1} of ${questState.quest.questions.length}`;
    questEls["quest-prompt"].textContent = q.prompt;
    questEls["quest-display"].textContent = q.display;
    questEls["quest-feedback"].textContent = "";
    questEls["quest-next"].style.display = "none";
    questEls["quest-built"].textContent = "";
    questEls["quest-choices"].innerHTML = "";

    if (q.type === "choice") {
        q.choices.forEach(choice => {
            const btn = document.createElement("button");
            btn.className = "quest-choice" + (q.bigChoices ? " quest-choice-big" : "");
            btn.textContent = choice;
            btn.addEventListener("click", () => answerQuest(choice, btn));
            questEls["quest-choices"].appendChild(btn);
        });
    } else {
        q.tiles.forEach(tile => {
            const btn = document.createElement("button");
            btn.className = "quest-choice quest-tile";
            btn.textContent = tile;
            btn.addEventListener("click", () => {
                btn.disabled = true;
                btn.classList.add("quest-tile-used");
                questState.built.push(tile);
                questEls["quest-built"].textContent =
                    questState.built.join(q.sentence ? " " : "");
                const targetLength = q.sentence
                    ? q.answer.split(" ").length
                    : q.answer.length;
                if (questState.built.length === targetLength) {
                    answerQuest(questState.built.join(q.sentence ? " " : ""), null);
                }
            });
            questEls["quest-choices"].appendChild(btn);
        });
    }
    questSpeak(q.speak);
}

function answerQuest(given, btn) {
    const q = questState.quest.questions[questState.index];
    const correct = String(given).toLowerCase() === String(q.answer).toLowerCase();

    if (correct) {
        if (questState.tries === 0) questState.score++;
        questEls["quest-feedback"].textContent = "🎉 Yes! Great job!";
        if (btn) btn.classList.add("quest-correct");
        questSpeak("Yes! Great job!");
        finishQuestQuestion();
        return;
    }

    questState.tries++;
    if (btn) btn.classList.add("quest-wrong");
    if (questState.tries < 2) {
        questEls["quest-feedback"].textContent = "💪 Good try! Listen again and try once more.";
        questSpeak(q.speak);
        if (q.type === "build") {
            // Reset tiles for the second try.
            questState.built = [];
            questEls["quest-built"].textContent = "";
            questEls["quest-choices"].querySelectorAll("button").forEach(b => {
                b.disabled = false;
                b.classList.remove("quest-tile-used");
            });
        }
    } else {
        questEls["quest-feedback"].textContent = `The answer is: ${q.answer}`;
        questSpeak(q.speak);
        finishQuestQuestion();
    }
}

function finishQuestQuestion() {
    questEls["quest-choices"].querySelectorAll("button").forEach(b => b.disabled = true);
    questEls["quest-next"].style.display = "inline-block";
    questEls["quest-next"].textContent =
        questState.index + 1 >= questState.quest.questions.length ? "Finish ⭐" : "Next ➜";
}

async function finishQuest() {
    const student = game.getCurrentStudent();
    const skill = questState.skill;
    const score = questState.score;
    const passed = score >= 4;

    questEls["quest-play"].style.display = "none";
    questEls["quest-result"].style.display = "block";

    if (!passed) {
        questEls["quest-result-title"].textContent = "🌱 Good Practice!";
        questEls["quest-result-text"].textContent =
            `You got ${score} of 5. Try another quest — you can do it!`;
        return;
    }

    // Demo / preview mode: no student, no saving.
    if (!student || window.QUEST_DEMO) {
        questEls["quest-result-title"].textContent = "🏆 Quest Complete!";
        questEls["quest-result-text"].textContent =
            `${score} of 5! In the real game this levels up ${QUEST_SKILLS[skill].label} automatically.`;
        return;
    }

    if (questAlreadyLeveledToday(student, skill)) {
        questEls["quest-result-title"].textContent = "⭐ Quest Complete!";
        questEls["quest-result-text"].textContent =
            `${score} of 5! You already leveled up ${QUEST_SKILLS[skill].label} today. Come back tomorrow!`;
        return;
    }

    questEls["quest-result-title"].textContent = "🏆 Quest Complete!";
    questEls["quest-result-text"].textContent = "Saving your level up...";

    const newRank = (student.skills[skill] || 1) + 1;
    const savedSkill = await Data.saveSkillUpdateToGoogle(
        student.name, skill, newRank, `Quest passed ${score}/5 stage ${questState.quest.stage}`
    );
    const savedStars = savedSkill
        ? await Data.saveStarsToGoogle(student.name, score, `${QUEST_SKILLS[skill].label} quest`)
        : false;

    if (!savedSkill) {
        questEls["quest-result-text"].textContent =
            "We could not save your level up. Please tell your teacher and try again.";
        return;
    }

    Data.rankUpSkill(skill);
    if (savedStars) Data.addStars(score);
    questMarkLeveledToday(student, skill);
    if (window.updateDashboard) updateDashboard();

    questEls["quest-result-text"].textContent =
        `${score} of 5! ${QUEST_SKILLS[skill].label} is now Rank ${newRank}! +${score * GAME.XP_PER_STAR} XP`;
    questSpeak(`Quest complete! ${QUEST_SKILLS[skill].label} level up!`);
}

document.querySelectorAll(".quest-skill-card").forEach(card => {
    card.addEventListener("click", () => startQuest(card.dataset.skill));
});

questEls["quest-speak"].addEventListener("click", () => {
    const q = questState.quest && questState.quest.questions[questState.index];
    if (q) questSpeak(q.speak);
});

questEls["quest-next"].addEventListener("click", () => {
    questState.index++;
    if (questState.index >= questState.quest.questions.length) finishQuest();
    else showQuestQuestion();
});

questEls["quest-again"].addEventListener("click", () => startQuest(questState.skill));

function questBackToDashboard() {
    if (window.QUEST_DEMO) { openQuestBoard(); return; }
    Navigation.change(
        document.getElementById("quests-screen"),
        document.getElementById("dashboard-screen")
    );
}
questEls["quest-back"].addEventListener("click", questBackToDashboard);
questEls["quest-result-back"].addEventListener("click", questBackToDashboard);
