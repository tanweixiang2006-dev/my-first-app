
function checkGrade() {

    let score = document.getElementById("score").value;
    let result = document.getElementById("result");

    if (
        score.trim() === "" ||
        !Number.isInteger(Number(score)) ||
        Number(score) < 0 ||
        Number(score) > 100
    ) {
        result.style.color = "red";
        result.innerText = "Invalid Score!";
        return;
    }

    score = Number(score);

    let grade;

    if (score >= 80) {
        grade = "A";
    } else if (score >= 50) {
        grade = "B";
    } else {
        grade = "C";
    }

    result.style.color = "green";
    result.innerText = "Your Grade: " + grade;
}

function clearGrade() {

    document.getElementById("score").value = "";

    document.getElementById("result").innerText = "";

}
