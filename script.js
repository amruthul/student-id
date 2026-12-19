const nameInput = document.getElementById("name");
const courseInput = document.getElementById("course");
const emailInput = document.getElementById("email");

const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const message = document.getElementById("message");

studentForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = nameInput.value.trim();
    const course = courseInput.value.trim();
    const email = emailInput.value.trim();

    if (name === "" || course === "" || email === "") {
        message.textContent = "Please fill all fields.";
        return;
    }

    message.textContent = " ";
    const studentCard = document.createElement("div");
    studentCard.className = "student-card";

    studentCard.innerHTML = `
        <h2>Student Profile</h2>
        <p><strong>name:</strong> ${name}</p>
        <p><strong>course:</strong> ${course}</p>
        <p><strong>email:</strong> ${email}</p>
        <button type="button" class="delete-btn">Delete</button>
    `;
studentList.appendChild(studentCard); 

const deleteBtn = studentCard.querySelector(".delete-btn"); 
deleteBtn.addEventListener("click", function () {
    studentCard.remove(); 
});
studentForm.reset();
});