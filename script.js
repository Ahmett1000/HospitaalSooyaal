let navButtons = document.querySelectorAll(".nav-btn");
let pages = document.querySelectorAll(".page");

for (var i = 0; i < navButtons.length; i++) {
  navButtons[i].addEventListener("click", function () {

    for (var j = 0; j < pages.length; j++) {
      pages[j].classList.remove("active");
    }

    let pageId = this.getAttribute("data-page");
    document.getElementById(pageId).classList.add("active");
  });
}
 
// payment 

document.getElementById("payBtn").addEventListener("click", function () {

  let name = document.getElementById("patientName").value.trim();
  let amount = document.getElementById("amount").value;
  let output = document.getElementById("paymentOutput");

  let nameRegex = /^[A-Za-z\s]+$/;

 
  if (name === "" || amount === "") {
    output.textContent = "Please fill all fields!";
    output.style.color = "red";
    return;
  }

  if (!nameRegex.test(name)) {
    output.textContent = "Name must contain letters only!";
    output.style.color = "red";
    return;
  }

  if (amount <= 0) {
    output.textContent = "Amount must be greater than 0!";
    output.style.color = "red";
    return;
  }

  output.textContent =
    "Payment successful for " + name + ". Amount: $" + amount;
  output.style.color = "green";
});


// contect 

document.getElementById("contactBtn").addEventListener("click", function () {

  let name = document.getElementById("contactName").value.trim();
  let email = document.getElementById("contactEmail").value.trim();
  let output = document.getElementById("contactOutput");

  let nameRegex = /^[A-Za-z\s]+$/;
  let gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

  if (name === "" || email === "") {
    output.textContent = "Please fill all fields!";
    output.style.color = "red";
    return;
  }

  if (!nameRegex.test(name)) {
    output.textContent = "Name must contain letters only!";
    output.style.color = "red";
    return;
  }

  if (!gmailRegex.test(email)) {
    output.textContent = "Email must be a valid @gmail.com address!";
    output.style.color = "red";
    return;
  }

  output.textContent = "Message sent successfully!";
  output.style.color = "green";
});