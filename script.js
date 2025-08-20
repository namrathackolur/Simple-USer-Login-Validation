function validateLogin() {
  var username = document.getElementById("username").value;
  var password = document.getElementById("password").value;
  if (username === "admin" && password == "1234") {
    window.location.href = "landing.html";
    return false;
  } else {
    alert("Invalid username of password!");
    return false;
  }
}