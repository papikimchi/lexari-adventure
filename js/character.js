// ===============================
// Hero Record
// Layout follows Pi's reference sheet: profile and level
// progress on top, radar character stats and the skills
// list in the middle, strongest skills in the wide panel
// below. Everything reads from the student's saved data.
// ===============================

const CHARACTER_SKILL_ORDER = [
    "speaking", "listening", "reading", "writing",
    "phonics", "numeracy", "dodgeball", "lifeSkills"
];

const CHARACTER_SKILL_ICONS = {
    speaking: "assets/icons/speaking.png",
    listening: "assets/icons/listening.png",
    reading: "assets/icons/reading.png",
    writing: "assets/icons/writing.png",
    phonics: "assets/icons/phonics.png",
    numeracy: "assets/icons/numeracy.png",
    dodgeball: "assets/icons/dodgeball.png",
    lifeSkills: "assets/icons/life-skills.png"
};

function formatCharacterSkill(skill) {
    return skill
        .replace(/([A-Z])/g, " $1")
        .replace(/^./, c => c.toUpperCase());
}

// Radar chart of the 8 skill ranks. The scale follows the
// student's highest rank (rounded up to the next 5), so the
// shape fills the chart and shows how far they have come.
function buildCharacterRadar(skills) {
    const size = 340, cx = size / 2, cy = size / 2, radius = 108;
    const highest = Math.max(0, ...CHARACTER_SKILL_ORDER.map(s => Number(skills[s]) || 0));
    const maxRank = Math.max(5, Math.ceil(highest / 5) * 5);
    const point = (i, value) => {
        const angle = (Math.PI * 2 * i) / CHARACTER_SKILL_ORDER.length - Math.PI / 2;
        const r = radius * Math.min(value, maxRank) / maxRank;
        return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
    };
    const polygon = values => values
        .map((v, i) => point(i, v).map(n => n.toFixed(1)).join(","))
        .join(" ");

    let svg = `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Character stats radar chart">`;
    [0.25, 0.5, 0.75, 1].map(f => Math.round(maxRank * f)).forEach(ring => {
        svg += `<polygon class="radar-ring" points="${polygon(CHARACTER_SKILL_ORDER.map(() => ring))}"/>`;
        svg += `<text class="radar-scale" x="${cx + 3}" y="${cy - radius * ring / maxRank + 10}">${ring}</text>`;
    });
    CHARACTER_SKILL_ORDER.forEach((skill, i) => {
        const [x, y] = point(i, maxRank);
        svg += `<line class="radar-axis" x1="${cx}" y1="${cy}" x2="${x}" y2="${y}"/>`;
        const [lx, ly] = point(i, maxRank * 1.21);
        const anchor = Math.abs(lx - cx) < 24 ? "middle" : (lx > cx ? "start" : "end");
        svg += `<text class="radar-label" x="${lx}" y="${ly + 4}" text-anchor="${anchor}">${formatCharacterSkill(skill)}</text>`;
    });
    const values = CHARACTER_SKILL_ORDER.map(s => Number(skills[s]) || 0);
    svg += `<polygon class="radar-shape" points="${polygon(values)}"/>`;
    values.forEach((v, i) => {
        const [x, y] = point(i, v);
        svg += `<circle class="radar-dot" cx="${x}" cy="${y}" r="4"/>`;
    });
    svg += "</svg>";
    return svg;
}

window.loadCharacter = function () {
    const student = game.getCurrentStudent();
    if (!student) return;

    const character = student.character || {};
    const progress = student.progress || {};
    const skills = student.skills || {};
    const el = id => document.getElementById(id);

    // ---------- Profile ----------
    el("character-portrait").src =
        character.portrait || "assets/characters/default-character.png";
    el("character-name").textContent = student.name || "Hero";
    el("character-title").textContent = character.title || "Explorer";
    el("character-level").textContent = character.level || 1;
    el("character-stars").textContent = progress.stars || 0;
    el("character-total-xp").textContent = character.xp || 0;

    const skillTotal = CHARACTER_SKILL_ORDER
        .reduce((sum, s) => sum + (Number(skills[s]) || 0), 0);
    el("character-power").textContent =
        skillTotal + (progress.stars || 0) + (character.level || 0);

    // ---------- Level progress ----------
    const level = character.level || 1;
    const xp = character.xp || 0;
    const nextLevelXP = character.nextLevelXP || 100;
    el("character-progress-level").textContent = "Level " + level;
    el("character-xp-fill").style.width =
        Math.min((xp / nextLevelXP) * 100, 100) + "%";
    el("character-xp").textContent = xp + " / " + nextLevelXP + " XP";
    el("character-xp-remaining").textContent =
        Math.max(nextLevelXP - xp, 0) + " XP until Level " + (level + 1);
    el("character-rank").textContent = progress.rank || "Bronze Adventurer";

    // ---------- Radar stats ----------
    el("character-radar").innerHTML = buildCharacterRadar(skills);

    // ---------- Skills list ----------
    const list = el("character-skills");
    list.innerHTML = "";
    CHARACTER_SKILL_ORDER.forEach(skill => {
        const row = document.createElement("div");
        row.className = "character-skill-row";
        row.innerHTML =
            `<img src="${CHARACTER_SKILL_ICONS[skill]}" alt="">` +
            `<span class="character-skill-name">${formatCharacterSkill(skill)}</span>` +
            `<span class="character-skill-rank">${Number(skills[skill]) || 0}</span>`;
        list.appendChild(row);
    });

    // ---------- Strongest skills ----------
    const strongest = [...CHARACTER_SKILL_ORDER]
        .sort((a, b) => (Number(skills[b]) || 0) - (Number(skills[a]) || 0))
        .slice(0, 3);
    el("character-promotions").innerHTML = strongest.map(skill =>
        `<span>${formatCharacterSkill(skill)} → <span class="promo-rank">Rank ${Number(skills[skill]) || 0}</span></span>`
    ).join("");
};
