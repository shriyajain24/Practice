const password = document.getElementById("password");
const writePassword = document.getElementById("writePassword");

writePassword.addEventListener("click", function () {

    if (password.type === "password") {
        password.type = "text";
        writePassword.classList.replace("fa-eye-slash", "fa-eye");
    } else {
        password.type = "password";
        writePassword.classList.replace("fa-eye", "fa-eye-slash");
    }  

});