// let student = {
//     "name": "Senidu",
//     "age": 18,
//     "subjects": ["SSP", "SD", "Webdev"]
// }

// console.log(student.subjects[0]);
// let students2 = JSON.stringify(student);
// console.log(students2);
// let students3 = JSON.parse(students2);
// console.log(students3.name);


// let student = {
//     "brand": "Toyota",
//     "age": 18,
//     "subjects": ["SSP", "SD", "Webdev"]
// }

// console.log(student.subjects[0]);
// let students2 = JSON.stringify(student);
// console.log(students2);
// let students3 = JSON.parse(students2);
// console.log(students3.name);

// let settings ={
//     theme:"Dark",
//     fontSize: "16px"
// };

// localStorage.setItem("userSettings",
//     JSON.stringify(settings));
// let saved =localStorage.getItem("userSettings");
// console.log(JSON.parse(saved));

// Get elements
const form = document.getElementById("foodForm");
const foodInput = document.getElementById("foodInput");
const foodList = document.getElementById("foodList");

// Load foods from localStorage when page loads
window.onload = displayFoods;

form.addEventListener("submit", function(event) {
  event.preventDefault(); // Prevent form refresh

  const food = foodInput.value.trim();
  if (food === "") return;

  // Get current foods from localStorage or empty array
  let foods = JSON.parse(localStorage.getItem("foods")) || [];

  // Add new food
  foods.push(food);

  // Save back to localStorage
  localStorage.setItem("foods", JSON.stringify(foods));

  // Clear input
  foodInput.value = "";

  // Refresh display
  displayFoods();
});

function displayFoods() {
  // Clear old list
  foodList.innerHTML = "";

  // Get foods from localStorage
  let foods = JSON.parse(localStorage.getItem("foods")) || [];

  // Display each food
  foods.forEach(food => {
    const li = document.createElement("li");
    li.textContent = food;
    foodList.appendChild(li);
  });
}


