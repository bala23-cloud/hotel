
fetch("data.txt")
.then(res => res.text())
.then(data => {

data = data.trim();

// set session cookie
document.cookie = "session_id=" + data + "; path=/";

fetch("/api/rooms");

});