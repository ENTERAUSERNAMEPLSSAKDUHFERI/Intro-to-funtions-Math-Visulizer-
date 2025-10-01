function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if (user === "student" && pass === "math123") {
    document.getElementById("login-screen").style.display = "none";
    document.getElementById("game").style.display = "block";
  } else {
    document.getElementById("login-message").innerText = "Wrong username or password!";
  }
}

function startLevel(level) {
  const levelDiv = document.getElementById("level");
  if (level === 1) {
    levelDiv.innerHTML = `
      <h2>Level 1: Relations</h2>
      <p>Which of these is an empty relation?</p>
      <button onclick="checkAnswer('wrong')">R = {(a,b): a=b}</button>
      <button onclick="checkAnswer('correct')">R = {(a,b): a-b=10} in A={1,2,3,4}</button>
    `;
  }
}

function checkAnswer(ans) {
  if (ans === "correct") {
    alert("Correct! You unlocked Level 2 🎉");
  } else {
    alert("Oops! Try again.");
  }
}
