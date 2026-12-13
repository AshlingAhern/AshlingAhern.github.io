
// Confirmation when navigating to Github
function confirmExternalLink(){
    window.confirm("You've clicked on an external link to a Github repository. Continue?");
}

// Highlights contact details then reverts
function highlightContactDetails(){
    let originalColour = document.getElementById("contactDetails").style.backgroundColor;
    let contactDetails = document.getElementById("contactDetails");
    contactDetails.style.backgroundColor = "lightgreen";
    setTimeout(function () { document.getElementById("contactDetails").style.backgroundColor = originalColour }, 2000);
}

// Handle form submission
function validateContactForm(){
    let email = document.forms["contactForm"]["contactEmail"].value;
    let message = document.forms["contactForm"]["messageText"].value;
    let contactAlert = document.getElementById("formAlert");
    contactAlert.classList.remove("d-none");
    contactAlert.classList.remove("alert-primary", "alert-danger", "alert-success");

    if (email === ""){
        contactAlert.classList.add("alert-danger");
        contactAlert.textContent = "Email Cannot Be Blank."
        return false;
    }
    else if (message === ""){
        contactAlert.classList.add("alert-danger");
        contactAlert.textContent = "Message Cannot Be Blank."
        return false;
    }
    else{
        contactAlert.classList.add("alert-success");
        contactAlert.textContent = "Form Submitted."
        return false;
    }
}

const form = document.getElementById('contactForm');

  form.addEventListener('submit', function (event) {
    event.preventDefault();
  });