const btnEl = document.querySelector(".btn");
const inputEl = document.getElementById("input");
const copyIconEl = document.querySelector(".fa-copy");
const alertcontainerE1=document.querySelector(".alert-container")

btnEl.addEventListener("click", () => {
    createPassword();
});

copyIconEl.addEventListener("click", () => {
    copyPassword();
    if(inputEl.value){
    alertcontainerE1.classList.remove("active")
    setTimeout(()=>{
        alertcontainerE1.classList.add("active");

    },2000)
}
});

function createPassword() {
    const chars =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";

    let password = "";
    const passwordLength = 14;

    for (let i = 0; i < passwordLength; i++) {
        const randomNum = Math.floor(Math.random() * chars.length);
        password += chars[randomNum];
    }

    inputEl.value = password;
    alertcontainerE1.innerText = password+"copied!"
}


function copyPassword() {
    navigator.clipboard.writeText(inputEl.value);
}    