// ===============================
// Navigation Manager
// ===============================

window.Navigation = {

    change(currentScreen, nextScreen) {

        currentScreen.classList.add("fade-out");

        setTimeout(() => {

            currentScreen.classList.remove("active");
            currentScreen.classList.remove("fade-out");

            nextScreen.classList.add("active");
            nextScreen.classList.add("fade-in");

            setTimeout(() => {

                nextScreen.classList.remove("fade-in");

            }, 400);

        }, 400);

    }

};