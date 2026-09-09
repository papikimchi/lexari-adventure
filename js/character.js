// ===============================
// Hero Record
// ===============================

const characterPortrait =
    document.getElementById("character-portrait");

const characterName =
    document.getElementById("character-name");

const characterTitle =
    document.getElementById("character-title");

const characterLevel =
    document.getElementById("character-level");

const characterXP =
    document.getElementById("character-xp");

const characterStars =
    document.getElementById("character-stars");

const characterXPFill =
    document.getElementById("character-xp-fill");

const characterXPRemaining =
    document.getElementById("character-xp-remaining");

const characterRank =
    document.getElementById("character-rank");

const characterSkills =
    document.getElementById("character-skills");


// ===============================
// Load Hero Record
// ===============================

window.loadCharacter = function () {

    const student = game.getCurrentStudent();

    if (!student) return;

    const character = student.character;

    // ---------- Basic Information ----------

    characterPortrait.src =
        character.portrait;

    characterName.textContent =
        student.name;

    characterTitle.textContent =
        character.title;

    characterLevel.textContent =
        "Level " + character.level;

    characterStars.textContent =
        student.progress.stars;

    characterXP.textContent =
        character.xp +
        " / " +
        character.nextLevelXP +
        " XP";


    // ---------- XP Progress ----------

    const xpPercent =
        (character.xp / character.nextLevelXP) * 100;

    if (characterXPFill) {

        characterXPFill.style.width =
            Math.min(xpPercent, 100) + "%";

    }

    if (characterXPRemaining) {

        const remaining =
            Math.max(
                character.nextLevelXP - character.xp,
                0
            );

        characterXPRemaining.textContent =
            remaining + " XP until next level";

    }


    // ---------- Overall Rank ----------

    if (characterRank) {

        characterRank.textContent =
            student.progress.rank || "Bronze Adventurer";

    }


    // ---------- Skills ----------

    if (characterSkills) {

        characterSkills.innerHTML = "";

        Object.keys(student.skills).forEach(skill => {

            const row =
                document.createElement("div");

            row.className =
                "character-skill-row";

            const name =
                document.createElement("span");

            name.className =
                "character-skill-name";

            name.textContent =
                formatCharacterSkill(skill);


            const rank =
                document.createElement("span");

            rank.className =
                "character-skill-rank";

            rank.textContent =
                student.skills[skill];


            row.appendChild(name);
            row.appendChild(rank);

            characterSkills.appendChild(row);

        });

    }

};


// ===============================
// Format Skill Names
// ===============================

function formatCharacterSkill(skill) {

    return skill
        .replace(/([A-Z])/g, " $1")
        .replace(/^./, c => c.toUpperCase());

}