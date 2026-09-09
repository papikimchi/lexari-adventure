// ===============================
// Skills
// ===============================

const skillSelector =
    document.getElementById("skill-selector");

const skillSelectorButton =
    document.getElementById("skill-selector-button");

const skillSelectorMenu =
    document.getElementById("skill-selector-menu");

const selectedSkillIcon =
    document.getElementById("selected-skill-icon");

const selectedSkillName =
    document.getElementById("selected-skill-name");

const skillRank =
    document.getElementById("skill-rank");

const improveButton =
    document.getElementById("improve-skill");

const skillIcon =
    document.getElementById("skill-icon");

const skillName =
    document.getElementById("skill-name");


// ===============================
// CURRENTLY SELECTED SKILL
// ===============================

let selectedSkill = "speaking";


// ===============================
// SKILL ICONS
// ===============================

const skillIcons = {

    speaking: "assets/icons/speaking.png",
    listening: "assets/icons/listening.png",
    reading: "assets/icons/reading.png",
    writing: "assets/icons/writing.png",
    phonics: "assets/icons/phonics.png",
    numeracy: "assets/icons/numeracy.png",
    dodgeball: "assets/icons/dodgeball.png",
    lifeSkills: "assets/icons/life-skills.png"

};


// ===============================
// LOAD SKILLS
// ===============================

window.loadSkills = function(){

    const student =
        game.getCurrentStudent();

    if(!student) return;

    const skillOptions =
        skillSelectorMenu.querySelectorAll(".skill-option");


    skillOptions.forEach(option => {

        const skill =
            option.dataset.skill;

        // Only show skills that exist
        // in this student's data

        if(student.skills[skill] !== undefined){

            option.style.display = "flex";

        } else {

            option.style.display = "none";

        }

    });


    // Start with the first available skill

    const firstSkill =
        [...skillOptions].find(
            option => option.style.display !== "none"
        );

    if(firstSkill){

        selectSkill(
            firstSkill.dataset.skill
        );

    }

};


// ===============================
// OPEN / CLOSE DROPDOWN
// ===============================

skillSelectorButton.addEventListener("click", () => {

    skillSelector.classList.toggle("open");

});


// ===============================
// SELECT SKILL
// ===============================

const skillOptions =
    document.querySelectorAll(".skill-option");


skillOptions.forEach(option => {

    option.addEventListener("click", () => {

        const skill =
            option.dataset.skill;

        selectSkill(skill);

        skillSelector.classList.remove("open");

    });

});


// ===============================
// UPDATE SKILL DISPLAY
// ===============================

function selectSkill(skill){

    const student =
        game.getCurrentStudent();

    if(!student) return;

    if(student.skills[skill] === undefined) return;


    // Remember the selected skill

    selectedSkill = skill;


    // Get current rank

    const rank =
        student.skills[skill];


    // Get icon

    const icon =
        skillIcons[skill];


    // ===============================
    // DROPDOWN SELECTED ITEM
    // ===============================

    selectedSkillIcon.src =
        icon;

    selectedSkillName.textContent =
        formatSkill(skill);


    // ===============================
    // MAIN SKILL DISPLAY
    // ===============================

    skillIcon.innerHTML = "";


    const image =
        document.createElement("img");


    image.src =
        icon;

    image.alt =
        formatSkill(skill);

    image.className =
        "skill-display-icon";


    skillIcon.appendChild(image);


    skillName.textContent =
        formatSkill(skill);


    skillRank.textContent =
        rank;


    // ===============================
    // DAILY IMPROVEMENT CHECK
    // ===============================

    const improvedToday =
        student.dailyProgress[skill];


    improveButton.disabled =
        improvedToday;


    if(improvedToday){

        improveButton.querySelector("span").textContent =
            "✔ Already Improved Today";

    } else {

        improveButton.querySelector("span").textContent =
            "I Improved!";

    }

}


// ===============================
// IMPROVE SKILL
// ===============================

improveButton.addEventListener("click", async () => {

    const skill =
        selectedSkill;


    const student =
        game.getCurrentStudent();


    if(!student) return;


    // Prevent multiple clicks
    // while Google Sheets processes

    improveButton.disabled =
        true;

    improveButton.querySelector("span").textContent =
        "Saving...";


    // Calculate new rank

    const newRank =
        student.skills[skill] + 1;


    // Save to Google Sheets

    const saved =
        await Data.saveSkillUpdateToGoogle(
            student.name,
            skill,
            newRank,
            "Student improved skill"
        );


    // ===============================
    // SAVE FAILED
    // ===============================

    if(!saved){

        improveButton.disabled =
            false;

        improveButton.querySelector("span").textContent =
            "I Improved!";


        alert(
            "Could not save your skill improvement. Please try again."
        );

        return;

    }


    // ===============================
    // UPDATE LOCAL DATA
    // ===============================

    const updated =
        Data.rankUpSkill(skill);


    if(!updated) return;


   // Refresh screen

    selectSkill(skill);


    // ===============================
    // SUCCESS MESSAGE
    // ===============================

    const questPopup =
    document.getElementById("quest-popup");

    const questPopupTitle =
        document.getElementById("quest-popup-title");

    const questMessage =
        document.getElementById("quest-message");

    const questXP =
        document.getElementById("quest-xp");


    questPopupTitle.textContent =
        "⚔️ Skill Improved! ⚔️";

    questMessage.textContent =
        "Your skill has grown!";

    questXP.textContent =
        formatSkill(skill) +
        " — Rank " +
        student.skills[skill];


    questPopup.classList.add("show");

    setTimeout(() => {

        questPopup.classList.remove("show");

        // Reset the login screen
        resetLoginScreen();

        // Return to Login
        Navigation.change(
            skillsScreen,
            loginScreen
        );

    }, 1800);


    // Close dropdown

    skillSelector.classList.remove("open");


    // Reset login screen

    resetLoginScreen();


    // Return to Login

    Navigation.change(
        skillsScreen,
        loginScreen
    );

});


// ===============================
// FORMAT SKILL NAME
// ===============================

function formatSkill(skill){

    return skill
        .replace(/([A-Z])/g," $1")
        .replace(/^./,c =>
            c.toUpperCase()
        );

}