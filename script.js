
// Get HTML elements
const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const searchInput = document.getElementById("searchInput");
const formTitle = document.getElementById("formTitle");
const submitBtn = document.getElementById("submitBtn");
const totalStudents = document.getElementById("totalStudents");
const totalCourses = document.getElementById("totalCourses");
const recentStudents = document.getElementById("recentStudents");

// Load saved students
let students = JSON.parse(
    localStorage.getItem("students")
) || [];

// Track which student is being edited
let editIndex = null;

// Save students
function saveStudents() {
    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );
}

// Display students

function displayStudents(searchText = "") {

    studentList.innerHTML = "";

    // Filter students based on search
    const filteredStudents = students
        .map((student, index) => ({
            ...student,
            originalIndex: index
        }))
        .filter(function(student) {

            const search = searchText.toLowerCase();

            return (
                student.name.toLowerCase().includes(search) ||
                student.roll.toLowerCase().includes(search) ||
                student.email.toLowerCase().includes(search) ||
                student.course.toLowerCase().includes(search)
            );

        });

    // Display matching students
    filteredStudents.forEach(function(student) {

        const row = document.createElement("tr");

        const values = [
            student.name,
            student.roll,
            student.email,
            student.course
        ];

        values.forEach(function(value) {

            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);

        });

        const actionCell = document.createElement("td");

        // Edit button
        const editButton = document.createElement("button");
        editButton.textContent = "Edit";

        editButton.addEventListener("click", function() {
            editStudent(student.originalIndex);
        });

        // Delete button
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            deleteStudent(student.originalIndex);
        });

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);
        studentList.appendChild(row);

    });
    
function updateDashboard() {

    // Count all students
    totalStudents.textContent = students.length;

    // Count unique courses
    const courses = new Set(
        students.map(function(student) {
            return student.course.trim().toLowerCase();
        }).filter(Boolean)
    );

    totalCourses.textContent = courses.size;

    // Count students added in the current session
    recentStudents.textContent = Math.min(
        students.length,
        5
    );

}
updateDashboard();

}


// Add or update student
studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const student = {
        name: document.getElementById("name").value.trim(),
        roll: document.getElementById("roll").value.trim(),
        email: document.getElementById("email").value.trim(),
        course: document.getElementById("course").value.trim()
    };

    if (editIndex === null) {

        // Add new student
        students.push(student);

    } else {

        // Update existing student
        students[editIndex] = student;

    }

    saveStudents();
    displayStudents();
    resetForm();

});

// Edit student
function editStudent(index) {

    const student = students[index];

    document.getElementById("name").value = student.name;
    document.getElementById("roll").value = student.roll;
    document.getElementById("email").value = student.email;
    document.getElementById("course").value = student.course;

    editIndex = index;

    formTitle.textContent = "Edit Student";
    submitBtn.textContent = "Update Student";

}

// Delete student
function deleteStudent(index) {

    students.splice(index, 1);

    if (editIndex === index) {
        resetForm();
    } else if (editIndex !== null && editIndex > index) {
        editIndex--;
    }

    saveStudents();
    displayStudents();

}

// Reset form
function resetForm() {

    studentForm.reset();

    editIndex = null;

    formTitle.textContent = "Add New Student";
    submitBtn.textContent = "Add Student";

}

// Display saved records
displayStudents();
// Search students while typing
searchInput.addEventListener("input", function() {

    displayStudents(searchInput.value.trim());

});


