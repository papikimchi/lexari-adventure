window.students = {

    Haruhi: {

    id: "Haruhi",

    name: "Haruhi",

    className: "Dancing Dinosaurs",

    character: {

        title: GAME.DEFAULT_TITLE,

        portrait: "assets/characters/haruhi.png",

        level: 7,

        xp: 450,

        nextLevelXP: 700

    },

    progress: {

        stars: 128,

        rank: GAME.STARTING_RANK

    },

    skills: {

        speaking: 4,
        listening: 5,
        reading: 4,
        writing: 3,
        phonics: 5,
        numeracy: 4,
        dodgeball: 3,
        lifeSkills: 4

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

    }, 


    Yuna: {

        name: "Yuna",

        className: "Dancing Dinosaurs",

    character: {

        title: GAME.DEFAULT_TITLE,

        portrait: "assets/characters/haruhi.png",

        level: 7,

        xp: 450,

        nextLevelXP: 700

    },

    progress: {

        stars: 128,

        rank: GAME.STARTING_RANK

    },

    skills: {

        speaking: 6,
        listening: 5,
        reading: 4,
        writing: 3,
        phonics: 5,
        numeracy: 4,
        dodgeball: 3,
        lifeSkills: 4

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

    }, 

    Karen: {

        name: "Karen",

        className: "Dancing Dinosaurs",

       character: {

        title: GAME.DEFAULT_TITLE,

        portrait: "assets/characters/haruhi.png",

        level: 7,

        xp: 450,

        nextLevelXP: 700

    },

    progress: {

        stars: 128,

        rank: GAME.STARTING_RANK

    },

    skills: {

        speaking: 6,
        listening: 5,
        reading: 4,
        writing: 3,
        phonics: 5,
        numeracy: 4,
        dodgeball: 3,
        lifeSkills: 4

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

    },

    Jojiro: {

        name: "Jojiro",

        className: "Dancing Dinosaurs",

    character: {

        title: GAME.DEFAULT_TITLE,

        portrait: "assets/characters/haruhi.png",

        level: 7,

        xp: 450,

        nextLevelXP: 700

    },

    progress: {

        stars: 128,

        rank: GAME.STARTING_RANK

    },

    skills: {

        speaking: 4,
        listening: 5,
        reading: 4,
        writing: 3,
        phonics: 5,
        numeracy: 4,
        dodgeball: 3,
        lifeSkills: 4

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

    }, 
};
function getStudentPortrait(studentName) {

    if (!studentName) {

        return "assets/characters/default-character.png";

    }

    return `assets/characters/${studentName}.png`;

}