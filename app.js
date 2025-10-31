const genderRadios = document.getElementsByName('gender');
const customFields = document.getElementById('custom-fields');
const Todolist = document.getElementById("todoList");
const ul = document.getElementById("ul");
const addbtn = document.getElementById("addbtn");

// Gender custom fields toggle
for (let i = 0; i < genderRadios.length; i++) {
    genderRadios[i].addEventListener('change', function () {
        customFields.style.display = (this.value === "custom") ? "block" : "none";
    });
}

// FORM TOGGLE
function toggleForm(formType) {
    const signupBox = document.getElementById("signupareaform");
    const loginBox = document.getElementById("loginppageareaform");

    if (formType === "signup") {
        loginBox.style.opacity = "0";
        loginBox.style.transform = "translateY(-20px)";
        setTimeout(() => {
            loginBox.style.display = "none";
            signupBox.style.display = "block";
            setTimeout(() => {
                signupBox.style.opacity = "1";
                signupBox.style.transform = "translateY(0)";
            }, 50);
        }, 300);
    } else if (formType === "login") {
        signupBox.style.opacity = "0";
        signupBox.style.transform = "translateY(-20px)";
        setTimeout(() => {
            signupBox.style.display = "none";
            loginBox.style.display = "block";
            setTimeout(() => {
                loginBox.style.opacity = "1";
                loginBox.style.transform = "translateY(0)";
            }, 50);
        }, 300);
    }
}

// SIGNUP
function continueform(event) {
    event.preventDefault();

    const firstName = document.getElementById("firstname").value.trim();
    const lastName = document.getElementById("lastname").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const pass = document.getElementById("password").value.trim();
    const sDay = document.getElementById("birthdate").value;
    const sMonth = document.getElementById("birthmonth").value;
    const sYear = document.getElementById("birthyear").value;
    const sGender = document.querySelector('input[name="gender"]:checked')?.value;
    const usernoun = document.getElementById("pronoun").value;
    const cGender = document.getElementById("optional").value.trim();

    if (!firstName || !lastName || !email || !pass || !sDay || !sMonth || !sYear || !sGender) {
        alert("Fill All Fields");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];
    const checkingstorduser = users.some(checking => checking.email === email);

    if (checkingstorduser) {
        alert("User already exists! Please login instead.");
        toggleForm("login");
        return;
    }

    const MyData = { firstName, lastName, email, pass, sDay, sMonth, sYear, sGender, usernoun, cGender, tasks: [] };
    users.push(MyData);
    localStorage.setItem("users", JSON.stringify(users));

    alert("Signup successful! Please login now.");
    toggleForm("login");
}

// LOGIN
function loginuser() {
    const signupBox = document.getElementById("signupareaform");
    const loginBox = document.getElementById("loginppageareaform");
    const loginemail = document.getElementById("loginEmail").value.trim().toLowerCase();
    const loginpassword = document.getElementById("loginPassword").value.trim();

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const userfinding = users.find(u => u.email === loginemail && u.pass === loginpassword);

    if (userfinding) {
        alert("Welcome back " + userfinding.firstName + " " + userfinding.lastName);
        localStorage.setItem("loggedUser", userfinding.email);
        showTodoPage();
    } else {
        alert("Incorrect email or password");
    }
}

// SHOW TODO PAGE
function showTodoPage() {
    const signupBox = document.getElementById("signupareaform");
    const loginBox = document.getElementById("loginppageareaform");
    signupBox.style.display = "none";
    loginBox.style.display = "none";
    Todolist.style.display = "block";

    const loggedEmail = localStorage.getItem("loggedUser");
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const currentUser = users.find(u => u.email === loggedEmail);
    ul.innerHTML = "";

    if (currentUser && currentUser.tasks) {
        currentUser.tasks.forEach(taskText => addTaskToUI(taskText));
    }
}

// ADD TASK
addbtn.onclick = function () {
    const task = document.getElementById("task").value.trim();
    if (task === "") return;
    addTaskToUI(task);
    saveTaskToUser(task);
    document.getElementById("task").value = "";
};

function addTaskToUI(taskText) {
    const li = document.createElement("li");
    li.className = "ucsbuvbbvbvudbhvh_njvwbvwek1j";
    li.textContent = taskText + " ";

    // Cross button (mark done)
    const crossBtn = document.createElement("button");
    crossBtn.textContent = "Cross";
    crossBtn.className = "task_cross_btn";
    crossBtn.onclick = function () {
        if (li.style.textDecoration === "line-through") {
            li.style.textDecoration = "none";
            li.style.opacity = "1";
        } else {
            li.style.textDecoration = "line-through";
            li.style.opacity = "0.6";
            crossBtn.textContent = "UnCross"
        }
        updateUserTasks();
    };

    // Edit button
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "usuwuubf_sdvvcebb";
    editBtn.onclick = function () {
        const newTask = prompt("Edit task:", li.firstChild.textContent);
        if (newTask !== null && newTask.trim() !== "") {
            li.firstChild.textContent = newTask.trim();
            updateUserTasks();
        }
    };

    // Delete button
    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.className = "bhmkuefe_ttyghed";
    delBtn.onclick = function () {
        li.remove();
        updateUserTasks();
    };

    li.append(" ", crossBtn," ", editBtn, " ", delBtn);
    ul.appendChild(li);
}

// SAVE TASKS TO CURRENT USER
function saveTaskToUser(task) {
    const loggedEmail = localStorage.getItem("loggedUser");
    if (!loggedEmail) return;

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const currentUser = users.find(u => u.email === loggedEmail);
    if (!currentUser.tasks) currentUser.tasks = [];
    currentUser.tasks.push(task);

    localStorage.setItem("users", JSON.stringify(users));
}

// UPDATE TASK LIST IN STORAGE
function updateUserTasks() {
    const loggedEmail = localStorage.getItem("loggedUser");
    if (!loggedEmail) return;

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const currentUser = users.find(u => u.email === loggedEmail);
    if (!currentUser) return;

    currentUser.tasks = Array.from(ul.children).map(li => li.firstChild.textContent);
    localStorage.setItem("users", JSON.stringify(users));
}

// LOGOUT
function logoutUser() {
    localStorage.removeItem("loggedUser");
    Todolist.style.display = "none";
    document.getElementById("loginppageareaform").style.display = "block";
    alert("You have been logged out!");
}

// AUTO LOGIN CHECK
window.onload = function () {
    const loggedEmail = localStorage.getItem("loggedUser");
    if (loggedEmail) {
        showTodoPage();
    }
};
