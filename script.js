//login button functionallty
const mobileNumber1 = document.getElementById("mobile-number");
const pinNumber1 = document.getElementById("pin-number");

document.getElementById("loginButton").addEventListener("click", (e) => {
  e.preventDefault();
  const mobileNumber = 12345678910;
  const pinNumber = 1234;
  const mobileNumberConverted = parseInt(mobileNumber1.value);
  const pinNumberConverted = parseInt(pinNumber1.value);
  if (
    mobileNumber === mobileNumberConverted &&
    pinNumber === pinNumberConverted
  ) {
    window.location.href = "./home.html";
  } else {
    alert("Invalid Credentials");
  }
});
