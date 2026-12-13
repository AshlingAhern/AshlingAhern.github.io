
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

// Handle form submission, creating success or error message to display depending on outcome