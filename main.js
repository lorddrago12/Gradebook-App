function getAverage(scores) {
  const average = scores.reduce((sum, current) => sum + current, 0) / scores.length;
  return average;
}

function getGrade (score) {
  if (score === 100) {
    return "A+";
  } else if (score >= 90 && score <= 99) {
    return "A";
  } else if (score >= 80 && score <= 89) {
    return "B";
  } else if (score >= 70 && score <= 79) {
    return "C";
  } else if (score >= 60 && score <= 69) {
    return "D";
  } else {
    return "F";
  }
}

function hasPassingGrade (score) {
  if (score >= 60) {
    return true;
  } else {
    return false;
  }
}

function studentMsg(totalScores, studentScore) {
  const average = getAverage(totalScores);
  const grade = getGrade(studentScore);
  const result = hasPassingGrade(studentScore) ? "You passed the course." : "You failed the course.";
  return `Class average: ${average}. Your grade: ${grade}. ${result}`;
}
