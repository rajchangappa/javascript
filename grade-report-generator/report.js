function getLetterGrade(score) {
  if (score >= 90) {
    return "A";
  }
  if (score >= 80) {
    return "B";
  }
  if (score >= 70) {
    return "C";
  }
  if (score >= 60) {
    return "D";
  }
  return "F";
}

function hasPassed(score) {
  return score >= 60;
}

function getFeedback(grade) {
  if (grade === "A") {
    return "Excellent work";
  }
  if (grade === "B") {
    return "Great job";
  }
  if (grade === "C" || grade === "D") {
    return "You passed";
  }
  return "Keep practicing";
}

function createGradeReport(name, score) {
  const grade = getLetterGrade(score);
  const feedback = getFeedback(grade);
  const passed = hasPassed(score);

  return {
    name,
    score,
    grade,
    passed,
    feedback,
  };
}

console.log(createGradeReport("Ava", 92));
console.log(createGradeReport("Noah", 48));
console.log(createGradeReport("Mina", 75));
console.log(createGradeReport("Sam", 60));
