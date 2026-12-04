// Parse the URL query string
const params = new URLSearchParams(window.location.search);
const form = params.get("form");

// If a parameter exists, find the dropdown and set its value
if (form) {
    const header = document.getElementById("ty-header");
    const para = document.getElementById("ty-p");

    if(form=="request"){
        header.innerHTML = "Request Submitted Successfully";
        para.innerHTML = "I will follow up as soon as possible so we can get to work! I can't wait to build your next record with you!"
    }
    else if(form=="contact"){
        header.innerHTML = "Message Delivered Successfully";
        para.innerHTML = "I appreciate you reaching out! I'll do my best to get back to you in a timely manner."
    }
}