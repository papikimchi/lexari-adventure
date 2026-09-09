// ===============================
// Game State
// ===============================

window.game = {

    currentStudent: null,

    setCurrentStudent(student) {

        this.currentStudent = student;

    },

    getCurrentStudent() {

        return this.currentStudent;

    }

};