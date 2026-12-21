// ===============================
// Lexari Adventure
// Main Script
// ===============================


// ---------- Screens ----------

const homeScreen = document.getElementById("home-screen");
const loginScreen = document.getElementById("login-screen");
const dashboardScreen = document.getElementById("dashboard-screen");
const starsScreen = document.getElementById("stars-screen");
const skillsScreen = document.getElementById("skills-screen");
const characterScreen = document.getElementById("character-screen");
const questsScreen = document.getElementById("quests-screen");


// ---------- Buttons ----------

const beginButton = document.getElementById("begin-adventure");
const backButton = document.getElementById("back-to-home");
const continueButton = document.getElementById("continue-button");

const starsCard = document.getElementById("stars-card");
const skillsCard = document.getElementById("skills-card");
const characterCard = document.getElementById("character-card");
const journalCard = document.getElementById("journal-card");

const backDashboardButton = document.getElementById("back-dashboard");
const backSkills = document.getElementById("back-dashboard-skills");
const backCharacter = document.getElementById("back-dashboard-character");

const dashboardLoginButton =
    document.getElementById("dashboard-login-button");


// ---------- Login Elements ----------

const studentSelect =
    document.getElementById("student-select");

const studentPortrait =
    document.getElementById("student-portrait");

const studentName =
    document.getElementById("student-name");

const studentClass =
    document.getElementById("student-class");

const studentLevel =
    document.getElementById("student-level");


// ===============================
// STUDENT PORTRAIT
// ===============================

function getStudentPortrait(studentName) {

    if (!studentName) {
        return "assets/characters/default-character.png";
    }

    return `assets/characters/${encodeURIComponent(studentName)}.png`;
}


// ===============================
// Navigation
// ===============================

beginButton.addEventListener("click", () => {

    Navigation.change(homeScreen, loginScreen);

});


backButton.addEventListener("click", () => {

    Navigation.change(loginScreen, homeScreen);

});


continueButton.addEventListener("click", () => {

    const student = game.getCurrentStudent();

    console.log("CONTINUE CLICKED");
    console.log("Current student:", student);

    if (!student) {
        alert("Please select your name first.");
        return;
    }

    updateDashboard();

    Navigation.change(loginScreen, dashboardScreen);
});


dashboardLoginButton.addEventListener("click", () => {

    resetLoginScreen();

    Navigation.change(
        dashboardScreen,
        loginScreen
    );

});


starsCard.addEventListener("click", () => {

    Navigation.change(
        dashboardScreen,
        starsScreen
    );

});


journalCard.addEventListener("click", () => {

    openQuestBoard();

    Navigation.change(
        dashboardScreen,
        questsScreen
    );

});


backDashboardButton.addEventListener("click", () => {

    Navigation.change(
        starsScreen,
        dashboardScreen
    );

});


skillsCard.addEventListener("click", () => {

    loadSkills();

    Navigation.change(
        dashboardScreen,
        skillsScreen
    );

});


backSkills.addEventListener("click", () => {

    Navigation.change(
        skillsScreen,
        dashboardScreen
    );

});


characterCard.addEventListener("click", () => {

    loadCharacter();

    Navigation.change(
        dashboardScreen,
        characterScreen
    );

});


backCharacter.addEventListener("click", () => {

    Navigation.change(
        characterScreen,
        dashboardScreen
    );

});


// ===============================
// Student Selection
// ===============================

studentSelect.addEventListener("change", async () => {

    const selectedName = studentSelect.value;

    continueButton.disabled = true;

    continueButton.querySelector("span").textContent =
        "Loading...";


    try {

        const student =
            await Data.getStudent(selectedName);


        if (!student) {

            continueButton.disabled = true;

            continueButton.querySelector("span").textContent =
                "Try Again";

            alert(
                "We couldn't load your adventure data. Please try again."
            );

            return;
        }


        // ===============================
        // CORRECT PORTRAIT
        // ===============================

        const portraitPath =
            getStudentPortrait(student.name);


        if (!student.character) {
            student.character = {};
        }


        student.character.portrait =
            portraitPath;


        // ===============================
        // STORE CURRENT STUDENT
        // ===============================

        game.setCurrentStudent(student);


        // ===============================
        // UPDATE LOGIN DISPLAY
        // ===============================

        studentPortrait.src =
            portraitPath;

        studentName.textContent =
            student.name;

        studentClass.textContent =
            student.className;

        studentLevel.textContent =
            "Level " + student.character.level;


        // ===============================
        // READY TO CONTINUE
        // ===============================

        continueButton.disabled = false;

        continueButton.querySelector("span").textContent =
            "Continue";


    } catch (error) {

        console.error(
            "Error loading student:",
            error
        );

        continueButton.disabled = true;

        continueButton.querySelector("span").textContent =
            "Try Again";

        alert(
            "There was a problem loading your adventure data. Please try again."
        );

    }

});


// ===============================
// Load Student List
// ===============================

async function loadStudentList() {

    const students =
        await Data.getStudentListFromGoogle();


    studentSelect.innerHTML =
        '<option value="" selected disabled>Select your name...</option>';


    students.forEach(name => {

        const option =
            document.createElement("option");

        option.value = name;

        option.textContent = name;

        studentSelect.appendChild(option);

    });

}


// ===============================
// Reset Login
// ===============================

function resetLoginScreen() {

    studentSelect.selectedIndex = 0;

    continueButton.disabled = true;

    continueButton.querySelector("span").textContent =
        "Continue";

    studentPortrait.src =
        "assets/characters/default-character.png";

    studentName.textContent =
        "Student Name";

    studentClass.textContent =
        "Class";

    studentLevel.textContent =
        "Level";

}


// ===============================
// Start
// ===============================

loadStudentList();