const googleButton = document.querySelector("#google-login-button");
const loginStatus = document.querySelector("#login-status");

function showLoginMessage(message) {
    loginStatus.textContent = message;
    loginStatus.hidden = false;
}

function loginWithGoogle() {
    showLoginMessage("Google 登入尚未串接，下一步才會接 OAuth。現在先完成登入畫面與流程。 ");
}

googleButton.addEventListener("click", loginWithGoogle);
