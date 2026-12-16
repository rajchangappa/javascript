const today = new Date();
const hour = today.getHours();

// Returns first and last name as a single string
function formatName(firstName, lastName) {
  const fullName = firstName + " " + lastName;

  return fullName;
}

// Returns greeting as per the time of user input
function getGreeting(timeOfDay) {
  if (timeOfDay >= 5 && timeOfDay < 12) {
    return "Morning";
  } else if (timeOfDay >= 12 && timeOfDay < 17) {
    return "Afternoon";
  } else if (timeOfDay >= 17 && timeOfDay < 21) {
    return "Evening";
  } else {
    return "Night";
  }
}

// Asks user input to greet them
function createGreeting(firstName, lastName, timeOfDay) {
  formatName(firstName, lastName);
  getGreeting(timeOfDay);
}

console.log(createGreeting("Kurosaki", "Ichigo", hour));
