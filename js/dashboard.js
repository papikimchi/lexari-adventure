// ===============================
// Dashboard
// ===============================

const dashboardPortrait =
    document.getElementById("dashboard-portrait");

const dashboardName =
    document.getElementById("dashboard-name");

const dashboardTitle =
    document.getElementById("dashboard-title");

const dashboardLevel =
    document.getElementById("dashboard-level");

const dashboardXP =
    document.getElementById("dashboard-xp");

const xpFill =
    document.getElementById("xp-fill");


// ===============================
// UPDATE DASHBOARD
// ===============================

window.updateDashboard = function() {

    const student = game.getCurrentStudent();

    if (!student) return;

    const character = student.character;


    // Student name
    dashboardName.textContent =
        student.name;


    // Portrait
    dashboardPortrait.src =
        character.portrait;


    // Title
    dashboardTitle.textContent =
        character.title;


    // Level
    dashboardLevel.textContent =
        character.level;


    // XP
    dashboardXP.textContent =
        `${character.xp} / ${character.nextLevelXP} XP`;


    // XP Bar
    const xpPercent =
        (character.xp / character.nextLevelXP) * 100;

    xpFill.style.width =
        `${xpPercent}%`;

};