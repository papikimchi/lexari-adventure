// ===============================
// Earn Stars
// ===============================

let selectedStars = 0;

const questPopup = document.getElementById("quest-popup");
const questXP = document.getElementById("quest-xp");

const starElements = document.querySelectorAll(".star");

const rewardXP = document.getElementById("reward-xp");

const claimButton = document.getElementById("claim-stars");

starElements.forEach(star => {

    star.addEventListener("click", () => {

        selectedStars = Number(star.dataset.value);

        updateStarsUI();

    });

});

function updateStarsUI(){

    starElements.forEach(star=>{

        const value = Number(star.dataset.value);

        if(value <= selectedStars){

            star.classList.add("selected");

        }

        else{

            star.classList.remove("selected");

        }

    });

    rewardXP.textContent =
        "+" + (selectedStars * GAME.XP_PER_STAR) + " XP";

    claimButton.disabled = selectedStars === 0;

}

claimButton.addEventListener("click", completeQuest);

async function completeQuest() {

    if (selectedStars === 0) return;

    const student = game.getCurrentStudent();

    if (!student) return;

    // Prevent multiple clicks while Google Sheets is processing
    claimButton.disabled = true;

    claimButton.querySelector("span").textContent =
        "Saving...";

    const saved =
        await Data.saveStarsToGoogle(
            student.name,
            selectedStars,
            "Daily quest stars"
        );

    if (!saved) {

        claimButton.disabled = false;

        claimButton.querySelector("span").textContent =
            "Complete Quest";

        alert(
            "Could not save your stars. Please try again."
        );

        return;
    }

    // Update the local student after Google confirms
    Data.addStars(selectedStars);

    updateDashboard();

    questXP.textContent =
        "+" +
        (selectedStars * GAME.XP_PER_STAR) +
        " XP";

    questPopup.classList.add("show");

    setTimeout(() => {

        questPopup.classList.remove("show");

        selectedStars = 0;

        updateStarsUI();

        resetLoginScreen();

        Navigation.change(
            document.getElementById("stars-screen"),
            document.getElementById("login-screen")
        );

    }, 1800);

}