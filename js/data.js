// ===============================
// Data Manager
// ===============================

const GOOGLE_SHEETS_API =
    "https://script.google.com/macros/s/AKfycbxNhs0pO31cTDJgz8e0wN-BGfPcwdMy85gkd59Pne3mRvUtxMpnKHJSzwo493qwEbI3lw/exec";

let googleStudentCache = {};

window.Data = {


async getStudent(name) {
    const googleStudent = await this.getStudentFromGoogle(name, true);

    if (googleStudent) {

        const localStudent = students[name];

        // Use the existing local profile when one exists.
        if (localStudent) {

            return {
                ...localStudent,

                name: googleStudent.name,

                character: {
                    ...localStudent.character,

                    level: googleStudent.level,
                    xp: googleStudent.xp,
                    nextLevelXP: googleStudent.nextLevelXP
                },

                progress: {
                    ...localStudent.progress,

                    stars: googleStudent.stars
                },

                skills: {
                    ...localStudent.skills,

                    speaking: googleStudent.skills.speaking,
                    listening: googleStudent.skills.listening,
                    reading: googleStudent.skills.reading,
                    writing: googleStudent.skills.writing,
                    phonics: googleStudent.skills.phonics,
                    numeracy: googleStudent.skills.numeracy,
                    dodgeball: googleStudent.skills.dodgeball,
                    lifeSkills: googleStudent.skills.lifeSkills
                }
            };
        }

        // Create a basic Lexari profile for students
        // that don't have a local profile yet.
        return {
            id: googleStudent.id,
            name: googleStudent.name,
            className: "Student",

            character: {
                title: GAME.DEFAULT_TITLE,
                portrait: "assets/characters/default-character.png",

                level: googleStudent.level,
                xp: googleStudent.xp,
                nextLevelXP: googleStudent.nextLevelXP
            },

            progress: {
                stars: googleStudent.stars,
                rank: GAME.STARTING_RANK
            },

            skills: {
                speaking: googleStudent.skills.speaking,
                listening: googleStudent.skills.listening,
                reading: googleStudent.skills.reading,
                writing: googleStudent.skills.writing,
                phonics: googleStudent.skills.phonics,
                numeracy: googleStudent.skills.numeracy,
                dodgeball: googleStudent.skills.dodgeball,
                lifeSkills: googleStudent.skills.lifeSkills
            },

            dailyProgress: {
                speaking: false,
                listening: false,
                reading: false,
                writing: false,
                phonics: false,
                numeracy: false,
                dodgeball: false,
                lifeSkills: false
            },

            achievements: [],
            inventory: [],
            journal: [],
            teacherNotes: []
        };
    }

    console.warn(
        `Google Sheets data unavailable for ${name}. Using local data.`
    );

    return students[name];
},

async getStudentFromGoogle(name, forceRefresh = false) {

    if (!forceRefresh) {

        const cachedStudent =
            googleStudentCache[name];

        if (cachedStudent) {
            return cachedStudent;
        }

    }

    try {
        const url =
            `${GOOGLE_SHEETS_API}?action=student&name=${encodeURIComponent(name)}`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();

        if (!data.success) {
            throw new Error(data.error || "Unknown API error");
        }

        googleStudentCache[name] = data.student;

        return data.student;

    } catch (error) {
        console.error("Google Sheets connection failed:", error);
        return null;
    }
},
async saveStarsToGoogle(name, stars, notes = "") {

    try {

        const url =
            `${GOOGLE_SHEETS_API}?action=addStars` +
            `&name=${encodeURIComponent(name)}` +
            `&stars=${encodeURIComponent(stars)}` +
            `&notes=${encodeURIComponent(notes)}`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();

       if (!data.success) {
        throw new Error(data.error || "Could not save stars.");
        }

        delete googleStudentCache[name];

        return true;

    } catch (error) {

        console.error("Could not save stars to Google Sheets:", error);

        return false;
    }
},

async saveSkillUpdateToGoogle(name, skill, newRank, notes = "") {

    try {

        const url =
            `${GOOGLE_SHEETS_API}?action=addSkill` +
            `&name=${encodeURIComponent(name)}` +
            `&skill=${encodeURIComponent(skill)}` +
            `&newRank=${encodeURIComponent(newRank)}` +
            `&notes=${encodeURIComponent(notes)}`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();

        if (!data.success) {
            throw new Error(
                data.error || "Could not save skill update."
            );
        }

        delete googleStudentCache[name];

        return true;

    } catch (error) {

        console.error(
            "Could not save skill update to Google Sheets:",
            error
        );

        return false;
    }
},

async getStudentListFromGoogle() {
    try {
        const url =
            `${GOOGLE_SHEETS_API}?action=students`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();

        if (!data.success) {
            throw new Error(data.error || "Unknown API error");
        }

        return data.students;

    } catch (error) {
        console.error("Could not load student list:", error);
        return [];
    }
},


    addStars(amount) {

        const student = game.getCurrentStudent();

        if (!student) return;

        // Add Stars
        student.progress.stars += amount;

        // Add XP
        student.character.xp += amount * GAME.XP_PER_STAR;

        // Check for level up
        while (student.character.xp >= student.character.nextLevelXP) {

            student.character.level++;

            student.character.nextLevelXP += 250;

        }

    },
  
    rankUpSkill(skillName) {

    const student = game.getCurrentStudent();

    if (!student) return false;

    // Already improved today
    if (student.dailyProgress[skillName]) {

        return false;

    }

    // Increase rank
    student.skills[skillName]++;

    // Lock until tomorrow
    student.dailyProgress[skillName] = true;

    return true;

},

    
};