// Accessing elements
const studentForm = document.getElementById('studentForm');
const studentList = document.getElementById('studentList');
const errorDiv = document.getElementById('error');

// Store students
const students = [];

// Handle form submission
studentForm.addEventListener('submit', function(event) {
  event.preventDefault();

  const studentId = document.getElementById('studentId').value.trim();
  const studentName = document.getElementById('studentName').value.trim();
  const studentAge = parseInt(document.getElementById('studentAge').value.trim(), 10);

  try {
    addStudent(studentId, studentName, studentAge);
    displayStudents();
    errorDiv.textContent = '';
  } catch (error) {
    errorDiv.textContent = error.message;
  }

  studentForm.reset();
});

// Function to add student with validation
function addStudent(id, name, age) {
  if (!id || !name || isNaN(age)) {
    throw new Error('All fields are required and must be valid.');
  }

  if (age <= 0) {
    throw new Error('Age must be a positive number.');
  }

  const studentExists = students.some(student => student.id === id);
  if (studentExists) {
    throw new Error('Student ID already exists.');
  }

  // Add student to array
  const newStudent = {
    id,
    name,
    age
  };

  students.push(newStudent);
}

// Function to display students in the list
function displayStudents() {
  studentList.innerHTML = ''; // Clear current list

  students.forEach(student => {
    const li = document.createElement('li');
    li.textContent = `ID: ${student.id}, Name: ${student.name}, Age: ${student.age}`;
    studentList.appendChild(li);
  });
}
