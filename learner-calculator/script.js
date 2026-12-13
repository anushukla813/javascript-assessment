const nameInput = document.getElementById("learnerName");
const module1 = document.getElementById("module1");
const module2 = document.getElementById("module2");
const module3 = document.getElementById("module3");
const calculateBtn = document.getElementById("calculateBtn");
const errorMessage = document.getElementById("errorMessage");
const resultBox = document.getElementById("result");

function getGrade(average) {
  if (average >= 80) {
    return "A";
  } else if (average >= 70) {
    return "B";
  } else if (average >= 60) {
    return "C";
  } else if (average >= 50) {
    return "D";
  } else {
    return "F";
  }
}

function isValidMark(value) {
  if (value.trim() === "") {
    return false;
  }
  const mark = Number(value);
  return !isNaN(mark) && mark >= 0 && mark <= 100;
}

function showError(message) {
  errorMessage.textContent = message;
  resultBox.classList.add("hidden");
}

function calculateResult() {
  errorMessage.textContent = "";

  const name = nameInput.value.trim();

  if (name === "") {
    showError("Please enter the learner's name.");
    return;
  }

  if (!isValidMark(module1.value) ||
      !isValidMark(module2.value) ||
      !isValidMark(module3.value)) {
    showError("Marks must be numbers between 0 and 100 for all three modules.");
    return;
  }

  const mark1 = Number(module1.value);
  const mark2 = Number(module2.value);
  const mark3 = Number(module3.value);

  const total = mark1 + mark2 + mark3;
  const average = total / 3;
  const grade = getGrade(average);

  document.getElementById("resName").textContent = name;
  document.getElementById("resTotal").textContent = total;
  document.getElementById("resAverage").textContent = average.toFixed(2);
  document.getElementById("resGrade").textContent = grade;

  resultBox.classList.remove("hidden");
}

calculateBtn.addEventListener("click", calculateResult);