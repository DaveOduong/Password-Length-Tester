
var pass = document.getElementById("password");
var msg = document.getElementById("message");
var str = document.getElementById("str");

pass.addEventListener("input", () => {

    if (pass.value.length > 0) {
        msg.style.display = "block";
    } else {
        msg.style.display = "none";
        pass.style.borderColor = "#ccc";
        return;
    }

    if (pass.value.length < 4) {
        str.innerHTML = "weak ( has less than 4 characters )";
        pass.style.borderColor = "#ff5925";
        msg.style.color = "#ff5925";
    }

    else if (pass.value.length < 8) {
        str.innerHTML = "medium (has more than 4 but less than 8)";
        pass.style.borderColor = "#ffeb3b";
        msg.style.color = "#ffeb3b";
    }

    else {
        str.innerHTML = "strong (more than 8 characters IS SECURE)";
        pass.style.borderColor = "#26d730";
        msg.style.color = "#26d730";
    }

});
