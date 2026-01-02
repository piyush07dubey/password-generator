const btn = document.getElementById("generate");
const inputel = document.getElementById("input");
const alertel = document.querySelector(".alert-container");

btn.addEventListener("click", () => {
    createPassword();
});

function createPassword() {
    const chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ@#$%^&*()";
    const passwordLength = 14;
    let password = "";

    for (let i = 0; i < passwordLength; i++) {
        const randnum = Math.floor(Math.random() * chars.length);
        password += chars[randnum];
    }

    inputel.value = password;

    // copy to clipboard
    navigator.clipboard.writeText(password);

    alertel.style.display = "flex";
    alertel.innerText = "Password Copied!";

    setTimeout(() => {
        alertel.style.display = "none";
    }, 2000);
}
