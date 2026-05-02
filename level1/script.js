function submitForm() {
    let name = document.getElementById("nameInput").value;

    if (name === "") {
        alert("Please enter your name");
        return;
    }

    document.getElementById("message").innerText = "Hello " + name + "! 👋";
}

function changeColor() {
    document.body.style.backgroundColor =
        "#" + Math.floor(Math.random()*16777215).toString(16);
}

function greet() {
    let hour = new Date().getHours();
    let msg;

    if(hour < 12) msg = "Good Morning ☀️";
    else if(hour < 18) msg = "Good Afternoon 🌤️";
    else msg = "Good Evening 🌙";

    alert(msg);
}

function addNumbers() {
    let a = parseFloat(document.getElementById("num1").value);
    let b = parseFloat(document.getElementById("num2").value);

    if (isNaN(a) || isNaN(b)) {
        document.getElementById("result").innerText = "Enter valid numbers";
        return;
    }

    document.getElementById("result").innerText = "Result: " + (a + b);
}