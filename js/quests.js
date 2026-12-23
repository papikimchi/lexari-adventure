// ===============================
// Quests
// Students choose a skill, prove it in a 5-question quest,
// and level up automatically when they pass (at least 4 of 5
// correct on the first try). Five stages, one per rank,
// starting from rank 4 as the base:
//   Rank 4   Stage 1  short-vowel CVC words (cat, bed, pig)
//   Rank 5   Stage 2  blends and digraphs (black, chair, fish)
//   Rank 6   Stage 3  long vowels, silent e (cake, bike, home)
//   Rank 7   Stage 4  soft c/g, r-controlled, longer words (city, bird)
//   Rank 8+  Stage 5  grade 2 multisyllable words (elephant, library)
// Word banks come mainly from the class K2 phonics cards
// (K2_B_W_Phonics), with a few new words added that follow
// the same phonetic focus at each stage. Sentences grow
// longer and harder at every stage.
// ===============================

const QUEST_SKILLS = {
    reading:  { label: "Reading",  icon: "assets/icons/reading.png",  emoji: "📖" },
    writing:  { label: "Writing",  icon: "assets/icons/writing.png",  emoji: "✏️" },
    phonics:  { label: "Spelling", icon: "assets/icons/phonics.png",  emoji: "🔤" },
    numeracy: { label: "Numeracy", icon: "assets/icons/numeracy.png", emoji: "🔢" }
};

const QUEST_WORDS = {
    // Stage 1 (rank 4): short vowels, CVC — from the cards,
    // plus pan, pen, pot, run, sun, web in the same pattern.
    1: [
        ["cat","🐱"],["cap","🧢"],["can","🥫"],["bat","🦇"],["bag","👜"],
        ["bed","🛏️"],["bib","👶"],["box","📦"],["bug","🐛"],["bus","🚌"],
        ["cub","🐻"],["cup","☕"],["dog","🐶"],["doll","🪆"],["duck","🦆"],
        ["egg","🥚"],["fin","🦈"],["fox","🦊"],["gum","🍬"],["ham","🍖"],
        ["hat","🎩"],["hen","🐔"],["hop","🐰"],["hot","🔥"],["jam","🍓"],
        ["jet","✈️"],["jug","🏺"],["keg","🛢️"],["kit","🧰"],["leg","🦵"],
        ["lip","👄"],["log","🪵"],["man","👨"],["map","🗺️"],["mat","🧘"],
        ["mop","🧹"],["mud","🟤"],["mug","🍵"],["pan","🍳"],["pen","🖊️"],
        ["pig","🐷"],["pot","🍲"],["run","🏃"],["sun","☀️"],["web","🕸️"]
    ],
    // Stage 2 (rank 5): blends and digraphs — from the cards,
    // plus ship, shop, frog, tree, star, swim in the same focus.
    2: [
        ["black","⚫"],["blanket","🛏️"],["branch","🌿"],["brick","🧱"],["bread","🍞"],
        ["bridge","🌉"],["chair","🪑"],["cheese","🧀"],["chick","🐤"],["chicken","🐔"],
        ["chin","😊"],["clock","🕐"],["cloud","☁️"],["clown","🤡"],["crab","🦀"],
        ["crayon","🖍️"],["crown","👑"],["fish","🐟"],["flag","🚩"],["flower","🌸"],
        ["flute","🪈"],["fruit","🍎"],["fridge","🧊"],["friend","🧑‍🤝‍🧑"],["glasses","👓"],
        ["globe","🌍"],["glove","🧤"],["grapes","🍇"],["grass","🌱"],["king","🤴"],
        ["milk","🥛"],["ship","🚢"],["shop","🏪"],["frog","🐸"],["tree","🌳"],
        ["star","⭐"],["swim","🏊"],["jump","🤸"],["duck","🦆"],["hand","✋"]
    ],
    // Stage 3 (rank 6): long vowels and silent e — from the cards,
    // plus name, game, ride, nose, rain, train, read, boat, beach.
    3: [
        ["cake","🍰"],["cape","🦸"],["cane","🦯"],["coat","🧥"],["cone","🍦"],
        ["cube","🟦"],["bike","🚲"],["bone","🦴"],["home","🏠"],["hope","🌈"],
        ["hose","🚿"],["huge","🐘"],["ice","🧊"],["kite","🪁"],["lake","🏞️"],
        ["lion","🦁"],["mane","🧡"],["mate","🧑‍🤝‍🧑"],["mice","🐭"],["mine","⛏️"],
        ["mule","🫏"],["name","🏷️"],["game","🎮"],["ride","🚴"],["nose","👃"],
        ["rain","🌧️"],["train","🚂"],["read","📖"],["boat","⛵"],["beach","🏖️"],
        ["baby","👶"],["goat","🐐"],["gold","🥇"],["gate","🚪"],["light","💡"],
        ["night","🌃"],["leaf","🍃"],["lemon","🍋"],["key","🔑"],["bee","🐝"],
        ["garden","🌻"],["rabbit","🐰"],["window","🪟"],["yellow","🟡"],["tiger","🐯"],["apple","🍎"],["happy","😊"],["water","💧"],["school","🏫"],["monkey","🐵"]
    ],
    // Stage 4 (rank 7): soft c/g, r-controlled vowels, longer
    // card words, plus garden, rabbit, window, yellow, tiger.
    4: [
        ["city","🏙️"],["circle","⭕"],["circus","🎪"],["cereal","🥣"],["celery","🥬"],
        ["giant","🧌"],["giraffe","🦒"],["gems","💎"],["gym","🏋️"],["bird","🐦"],
        ["girl","👧"],["horse","🐴"],["money","💰"],["dolphin","🐬"],
        ["elephant","🐘"],["jacket","🧥"],["jellyfish","🪼"],["concert","🎵"],
        
        ["mouth","👄"],["lunch","🍱"],
        ["koala","🐨"],["insects","🐜"],["igloo","🧊"],["guitar","🎸"],["farmer","🧑‍🌾"],
        ["park","🌳"],["shark","🦈"],["fork","🍴"],["corn","🌽"],["storm","⛈️"]
    ],
    // Stage 5 (rank 8+): grade 2 multisyllable words — card words
    // like alphabet and gingerbread, plus adventure-story words.
    5: [
        ["alphabet","🔤"],["astronaut","🧑‍🚀"],["blanket","🛏️"],["blossoms","🌸"],["gingerbread","🍪"],
        ["dragon","🐉"],["castle","🏰"],["treasure","💎"],["morning","🌅"],["thunder","⛈️"],
        ["picture","🖼️"],["library","📖"],["journey","🧭"],["together","🤝"],["remember","🧠"],
        ["question","❓"],["adventure","🗺️"],["butterfly","🦋"],["rainbow","🌈"],["mountain","⛰️"],
        ["penguin","🐧"],["dinosaur","🦕"],["umbrella","☂️"],["elephant","🐘"],["jellyfish","🪼"],
        ["banana","🍌"],["camera","📷"],["holiday","🏖️"],["computer","💻"],["hospital","🏥"],
        ["volcano","🌋"],["kangaroo","🦘"],["crocodile","🐊"],["helicopter","🚁"],["watermelon","🍉"],
        ["chocolate","🍫"],["strawberry","🍓"],["pineapple","🍍"],["vegetable","🥕"],["octopus","🐙"]
    ]
};

// Sentences by word count. Rank 4 builds 3-word sentences;
// each rank adds a little length, reaching grade 1 sentences
// of 9-10 words at rank 20.
const QUEST_SENTENCES = {
    3: ["Cats can run.", "Dogs are big.", "I like jam.", "Pigs are pink.", "Birds can fly.", "Fish can swim."],
    4: ["I see a cat.", "The dog is big.", "I can run fast.", "The sun is hot.", "I like red jam.", "The pig is pink."],
    5: ["The black cat can jump.", "I see a big tree.", "The bird can fly high.", "We swim in the pool.", "The king has a crown.", "I drink cold milk today."],
    6: ["The frog can jump very high.", "My friend has a red crayon.", "The clown has a big crown.", "We drink milk with our bread.", "I see a fish in the pool.", "The black dog runs in the grass."],
    7: ["The baby goat plays by the lake.", "I ride my bike to the beach.", "We read a book at home tonight.", "My mate has a kite and cake.", "The train goes over the bridge slowly.", "The lion has a big golden mane."],
    8: ["The giraffe eats green leaves in the garden.", "My friend rides a bike to school today.", "The monkey eats a banana by the window.", "We play in the sand at the beach.", "The dolphin jumps high over the blue water.", "A yellow bird sings in the tall tree."],
    9: ["The dragon guards the treasure in the old castle.", "We read adventure books together in the quiet library.", "A butterfly lands on a flower in the morning.", "Our journey begins with a map and a question.", "The elephant and giraffe drink water by the mountain.", "My friend and I play together in the garden."],
    10: ["Please remember to bring your umbrella because it may rain.", "The rabbit hops through the garden and eats a carrot.", "We can see a rainbow over the mountain after rain.", "My teacher reads a story about a brave little dragon.", "The monkey and the elephant play together near the river.", "I put my book and crayons in my bag for school."]
};

// Missing-word writing questions are curated so only one choice
// makes a sensible, correct sentence.
const QUEST_MISSING_WORD = {
    0: [
        { sentence: "Cats can ___.", answer: "run", choices: ["run", "hot", "cat"] },
        { sentence: "Dogs are ___.", answer: "big", choices: ["big", "run", "cat"] },
        { sentence: "Birds can ___.", answer: "fly", choices: ["fly", "hot", "dog"] },
        { sentence: "Fish can ___.", answer: "swim", choices: ["swim", "big", "cat"] },
        { sentence: "Pigs are ___.", answer: "pink", choices: ["pink", "jump", "dog"] }
    ],
    1: [
        { sentence: "I ___ a cat.", answer: "see", choices: ["see", "is", "can"] },
        { sentence: "The dog ___ big.", answer: "is", choices: ["is", "are", "am"] },
        { sentence: "I ___ run fast.", answer: "can", choices: ["can", "is", "see"] },
        { sentence: "The sun is ___.", answer: "hot", choices: ["hot", "cat", "run"] },
        { sentence: "The pig is ___.", answer: "pink", choices: ["pink", "dog", "jump"] }
    ],
    2: [
        { sentence: "The black cat can ___ high.", answer: "jump", choices: ["jump", "tree", "big"] },
        { sentence: "The fish can swim in the ___.", answer: "pool", choices: ["pool", "jump", "cold"] },
        { sentence: "My friend has a red ___.", answer: "crayon", choices: ["crayon", "swim", "grass"] },
        { sentence: "The clown has a big ___.", answer: "crown", choices: ["crown", "milk", "jump"] },
        { sentence: "We drink milk with our ___.", answer: "bread", choices: ["bread", "frog", "black"] }
    ],
    3: [
        { sentence: "The baby goat plays by the ___.", answer: "lake", choices: ["lake", "bike", "happy"] },
        { sentence: "I ride my bike to the ___.", answer: "beach", choices: ["beach", "monkey", "night"] },
        { sentence: "The lion has a big ___.", answer: "mane", choices: ["mane", "window", "train"] },
        { sentence: "We read a book at ___ tonight.", answer: "home", choices: ["home", "rabbit", "yellow"] },
        { sentence: "My mate has a kite and a ___.", answer: "cake", choices: ["cake", "swim", "gold"] }
    ],
    4: [
        { sentence: "The giraffe eats leaves in the ___.", answer: "garden", choices: ["garden", "bike", "happy"] },
        { sentence: "My friend rides a ___ to school every day.", answer: "bike", choices: ["bike", "beach", "smile"] },
        { sentence: "The monkey eats a banana by the ___.", answer: "window", choices: ["window", "train", "yellow"] },
        { sentence: "The dolphin jumps high over the blue ___.", answer: "water", choices: ["water", "monkey", "night"] },
        { sentence: "A yellow bird sings in the tall ___.", answer: "tree", choices: ["tree", "rabbit", "lunch"] }
    ],
    5: [
        { sentence: "The dragon guards the treasure in the old ___.", answer: "castle", choices: ["castle", "morning", "together"] },
        { sentence: "We read adventure books together in the quiet ___.", answer: "library", choices: ["library", "thunder", "dragon"] },
        { sentence: "A butterfly lands on a flower in the warm ___.", answer: "morning", choices: ["morning", "umbrella", "picture"] },
        { sentence: "Please remember to bring your umbrella because it may ___.", answer: "rain", choices: ["rain", "journey", "castle"] },
        { sentence: "Our journey begins with a map and a big ___.", answer: "question", choices: ["question", "butterfly", "morning"] }
    ]
};

// Phonics band for the word bank (1-5), while sentence length,
// word length and numeracy range climb every single rank.
function questStageForRank(rank) {
    const r = Math.min(20, Math.max(4, Number(rank) || 4));
    if (r <= 6) return 1;
    if (r <= 9) return 2;
    if (r <= 12) return 3;
    if (r <= 15) return 4;
    return 5;
}

// Sentence length in words: rank 4 = 3 words, rank 20 = 9-10.
function questSentenceWords(rank) {
    const r = Math.min(20, Math.max(4, Number(rank) || 4));
    const table = { 4:3, 5:3, 6:4, 7:4, 8:5, 9:5, 10:6, 11:6,
                    12:6, 13:7, 14:7, 15:7, 16:8, 17:8, 18:8, 19:9, 20:10 };
    return table[r];
}

// Longest word a rank is asked to read/spell.
function questMaxWordLength(rank) {
    const r = Math.min(20, Math.max(4, Number(rank) || 4));
    if (r <= 5) return 3;
    if (r <= 7) return 4;
    if (r <= 8) return 5;
    if (r <= 11) return 6;
    if (r <= 13) return 7;
    if (r <= 16) return 8;
    return 11;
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

// Numeracy climbs rank by rank: number recognition, adding
// and subtracting. Numbers stay within 100 up to rank 19;
// rank 20 reaches 1000.
function questNumeracyMax(rank) {
    const r = Math.min(20, Math.max(4, Number(rank) || 4));
    const table = { 4:5, 5:10, 6:10, 7:20, 8:20, 9:30, 10:40, 11:50,
                    12:60, 13:70, 14:80, 15:90, 16:100, 17:100,
                    18:100, 19:100, 20:1000 };
    return table[r];
}

function buildNumeracyQuestions(rank, rng) {
    const r = Math.min(20, Math.max(4, Number(rank) || 4));
    const max = questNumeracyMax(r);
    const questions = [];
    const num = (min, hi) => min + Math.floor(rng() * (hi - min + 1));
    const things = ["🍎", "⭐", "🐶", "🎈", "🍓", "🦋"];
    const choicesFor = (answer) => {
        const spread = Math.max(1, Math.round(max / 10));
        const set = new Set([answer]);
        while (set.size < 3) {
            const c = answer + num(-spread, spread);
            if (c >= 0 && c !== answer) set.add(c);
        }
        return questShuffle([...set].map(String), rng);
    };
    const add = (prompt, display, speak, answer) => questions.push({
        type: "choice", prompt, display, speak,
        choices: choicesFor(answer), answer: String(answer)
    });

    for (let i = 0; i < 5; i++) {
        const thing = things[num(0, things.length - 1)];
        const kind = i % 5;
        if (kind === 0 && r <= 6) {
            const n = num(1, Math.min(max, 10));
            add("Count! How many do you see?", thing.repeat(n),
                "Count them. How many do you see?", n);
        } else if (kind === 0 || kind === 3) {
            // Number recognition: hear it, tap it / read it
            const n = r >= 20 ? num(101, 1000) : num(1, max);
            if (kind === 0) {
                add("Tap the number you hear.", "🔢", `Tap the number ${n}.`, n);
            } else {
                const before = rng() < 0.5 && n > 1;
                add(before ? "What number comes before?" : "What number comes after?",
                    before ? `___, ${n}` : `${n}, ___`,
                    `What number comes ${before ? "before" : "after"} ${n}?`,
                    before ? n - 1 : n + 1);
            }
        } else if (kind === 1 || kind === 4) {
            const a = num(1, Math.max(2, Math.floor(max * 0.7)));
            const b = num(1, Math.max(1, max - a));
            if (r <= 6 && kind === 1) {
                const x = num(1, 5), y = num(1, 5);
                add("How many altogether?",
                    `${thing.repeat(x)} + ${thing.repeat(y)}`,
                    `${x} plus ${y}. How many altogether?`, x + y);
            } else {
                add("Add the numbers.", `${a} + ${b} = ___`,
                    `${a} plus ${b} equals what?`, a + b);
            }
        } else {
            const a = num(Math.max(2, Math.floor(max * 0.3)), max);
            const b = num(1, a - 1);
            add("Take away.", `${a} − ${b} = ___`,
                `${a} take away ${b} equals what?`, a - b);
        }
    }
    return questions;
}

// Build one quest: 5 questions for a skill at a rank.
// Question types rotate so a quest never feels like one drill repeated.
function buildQuest(skill, rank, rng = Math.random) {
    const r = Math.min(20, Math.max(4, Number(rank) || 4));
    const stage = questStageForRank(r);
    if (skill === "numeracy") {
        return { skill, stage, rank: r, questions: buildNumeracyQuestions(r, rng) };
    }
    const bank = QUEST_WORDS[stage].filter(w => w[0].length <= questMaxWordLength(r));
    const words = questPick(bank.length >= 5 ? bank : QUEST_WORDS[stage], 5, rng);
    const sentences = questPick(QUEST_SENTENCES[questSentenceWords(r)], 5, rng);
    const questions = [];

    words.forEach(([word, emoji], i) => {
        const others = questPick(bank.filter(w => w[0] !== word), 2, rng);

        if (skill === "reading") {
            if (r >= 6 && i % 2 === 1) {
                const sentence = r <= 8 ? `I see a ${word}.`
                    : r <= 11 ? `I see a ${word} today.`
                    : r <= 14 ? `I can see a ${word} near school.`
                    : r <= 17 ? `I can see a ${word} and smile.`
                    : `I can see a ${word} and it makes me smile.`;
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
            if (r <= 5 || i % 2 === 0) {
                // Missing-letter spelling: c _ t
                const pos = r <= 7 ? Math.floor(word.length / 2) : Math.floor(rng() * word.length);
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
            const parts = sentence.replace(/\.$/, "").split(" ");
            if (i % 2 === 0) {
                // The full stop is its own tile, so punctuation
                // is part of building the sentence.
                questions.push({
                    type: "build",
                    prompt: "Build the sentence. Do not forget the full stop.",
                    display: "✏️",
                    speak: sentence,
                    tiles: questShuffle([...parts, "."], rng),
                    answer: sentence,
                    sentence: true
                });
            } else {
                const item = questPick(QUEST_MISSING_WORD[r <= 4 ? 0 : stage], 1, rng)[0];
                questions.push({
                    type: "choice",
                    prompt: "Which word finishes the sentence?",
                    display: item.sentence,
                    speak: item.sentence.replace("___", item.answer),
                    choices: questShuffle(item.choices, rng),
                    answer: item.answer
                });
            }
        }
    });

    return { skill, stage, rank: r, questions };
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
    questEls["quest-display"].classList.toggle(
        "quest-display-long", String(q.display).length > 18);
    questEls["quest-feedback"].textContent = "";
    questEls["quest-next"].style.display = "none";
    questEls["quest-built"].textContent = "";
    questEls["quest-choices"].innerHTML = "";

    if (q.type === "choice") {
        q.choices.forEach(choice => {
            const btn = document.createElement("button");
            btn.className = "quest-choice" + (q.bigChoices ? " quest-choice-big" : "")
                + (String(choice).length > 7 ? " quest-choice-long" : "");
            btn.textContent = choice;
            btn.addEventListener("click", () => answerQuest(choice, btn));
            questEls["quest-choices"].appendChild(btn);
        });
    } else {
        q.tiles.forEach(tile => {
            const btn = document.createElement("button");
            btn.className = "quest-choice quest-tile"
                + (String(tile).length > 7 ? " quest-choice-long" : "");
            btn.textContent = tile;
            btn.addEventListener("click", () => {
                btn.disabled = true;
                btn.classList.add("quest-tile-used");
                questState.built.push(tile);
                const builtText = q.sentence
                    ? questState.built.join(" ").replace(" .", ".")
                    : questState.built.join("");
                questEls["quest-built"].textContent = builtText;
                if (questState.built.length === q.tiles.length) {
                    answerQuest(builtText, null);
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

// Top-left back button: from a quest or the result it returns to
// the quest choices; from the choices it returns to the dashboard.
document.getElementById("quest-top-back").addEventListener("click", () => {
    const onBoard = questEls["quest-board"].style.display !== "none";
    if (onBoard) questBackToDashboard();
    else openQuestBoard();
});
