// LOAD USERS
let users = JSON.parse(localStorage.getItem("users")) || [];

// REGISTER
function register() {
  const username = document.getElementById("newUser").value;
  const password = document.getElementById("newPass").value;

  if (!username || !password) {
    alert("Fill all fields");
    return;
  }

  if (users.find(u => u.username === username)) {
    alert("Username already exists ❌");
    return;
  }

  users.push({ username, password });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Account created ✅");
  window.location = "login.html";
}

// LOGIN
function login() {
  const username = document.getElementById("user").value;
  const password = document.getElementById("pass").value;

  const user = users.find(
    u => u.username === username && u.password === password
  );

  if (user) {
    localStorage.setItem("loggedIn", username);
    window.location = "index.html";
  } else {
    alert("Wrong username or password ❌");
  }
}

// LOGOUT
function logout() {
  localStorage.removeItem("loggedIn");
  window.location = "login.html";
}

// PROTECT INDEX PAGE
if (window.location.pathname.includes("index.html")) {
  const loggedUser = localStorage.getItem("loggedIn");
  if (!loggedUser) {
    window.location = "login.html";
  }

  // Show username
  document.getElementById("welcome").innerText =
    "Welcome, " + loggedUser + " 👋";

  // Admin check
  if (loggedUser === "admin") {
    document.getElementById("adminPanel").style.display = "block";
 // LOAD USERS
let users = JSON.parse(localStorage.getItem("users")) || [];

// REGISTER
function register() {
  const username = document.getElementById("newUser").value;
  const password = document.getElementById("newPass").value;

  if (!username || !password) {
    alert("Fill all fields");
    return;
  }

  if (users.find(u => u.username === username)) {
    alert("Username already exists ❌");
    return;
  }

  users.push({ username, password });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Account created ✅");
  window.location = "login.html";
}

// LOGIN
function login() {
  const username = document.getElementById("user").value;
  const password = document.getElementById("pass").value;

  const user = users.find(
    u => u.username === username && u.password === password
  );

  if (user) {
    localStorage.setItem("loggedIn", username);
    window.location = "index.html";
  } else {
    alert("Wrong username or password ❌");
  }
}

// LOGOUT
function logout() {
  localStorage.removeItem("loggedIn");
  window.location = "login.html";
}

// PROTECT MAIN PAGE
if (window.location.pathname.includes("index.html")) {
  const loggedUser = localStorage.getItem("loggedIn");
  if (!loggedUser) {
    window.location = "login.html";
  }
  document.getElementById("welcome").innerText =
    "Welcome, " + loggedUser + " 👋";
}

// MOVIES
const movies = [
  {
    name: "Movie 1",
    file: "movies/movie1.mp4",
    poster: "posters/movie1.jpg"
  },
  {
    name: "Movie 2",
    file: "movies/movie2.mp4",
    poster: "posters/movie2.jpg"
  }
];

function loadMovies() {
  const list = document.getElementById("movieList");
  list.innerHTML = "";

  movies.forEach(m => {
    const card = document.createElement("div");
    card.className = "movieCard";

    card.innerHTML = `
      <img src="${m.poster}" onclick="playMovie('${m.file}')">
      <p>${m.name}</p>
    `;

    list.appendChild(card);
  });
}

function playMovie(src) {
  const player = document.getElementById("player");
  player.src = src;
  localStorage.setItem("lastMovie", src);
}

window.onload = () => {
  loadMovies();
  const last = localStorage.getItem("lastMovie");
  if (last) document.getElementById("player").src = last;
};

// SEARCH
function searchMovies() {
  const value = document.getElementById("search").value.toLowerCase();
  const cards = document.getElementsByClassName("movieCard");

  Array.from(cards).forEach(card => {
    const name = card.innerText.toLowerCase();
    card.style.display = name.includes(value) ? "inline-block" : "none";
  });
}
