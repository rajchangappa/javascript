const tasks = [
  { id: 1, title: "Review variables", completed: true },
  { id: 2, title: "Practice functions", completed: false },
];

// Add a new incomplete task
function addTask(tasks, title) {
  const newTask = { id: tasks.length + 1, title: title, completed: false };
  tasks.push(newTask);
}

// Marks a task as completed
function completeTask(tasks, taskID) {
  const task = tasks.find((task) => task.id === taskID);
  if (task) task.completed = true;
}

// Removes a task
function removeTask(tasks, taskID) {
  return tasks.filter((task) => task.id !== taskID);
}

// Count completed tasks
function countIncompleteTasks(tasks) {
  return tasks.filter((task) => task.completed === true).length;
}

addTask(tasks, "Add new task");
console.log(tasks);

console.log(removeTask(tasks, 2));

const completedTask = completeTask(tasks, 3);
console.log(tasks);

console.log(countIncompleteTasks(tasks));
