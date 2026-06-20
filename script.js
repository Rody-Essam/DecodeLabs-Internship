// Array of users
const users = [
    { name: "Alice" },
    { name: "Bob" },
    { name: "Rodayna" }
];

// Select elements
const userList = document.getElementById("userList");
const input = document.getElementById("username");

// Function to display users
function displayUsers() {
    userList.innerHTML = "";

    users.forEach((user) => {
        const div = document.createElement("div");

        div.innerHTML = `
            <p>${user.name}</p>
        `;

        userList.appendChild(div);
    });
}

// Function to add new user
function addUser() {
    const name = input.value;

    if (name === "") {
        alert("Please enter a name");
        return;
    }

    users.push({ name });
    input.value = "";

    displayUsers();
}

// Run on load
displayUsers();

