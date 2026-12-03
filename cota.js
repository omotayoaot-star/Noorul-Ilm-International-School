const form = document.getElementById("contactForm");
const message = document.getElementById("message");

// Paste your Formspree link here (a separate form from the admissions one is best)
const FORM_ENDPOINT = "";

form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const button = form.querySelector("button");

    const enquiry = {
        name: document.getElementById("fullname").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        message: document.getElementById("enquiry").value.trim()
    };

    if (!FORM_ENDPOINT) {
        message.textContent = "Form is not connected yet. Please contact the school directly.";
        message.className = "error";
        return;
    }

    button.disabled = true;
    button.textContent = "Sending...";

    try {
        const response = await fetch(FORM_ENDPOINT, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify(enquiry)
        });

        if (response.ok) {
            message.textContent = "Thank you, " + enquiry.name + ". We will get back to you soon.";
            message.className = "success";
            form.reset();
        } else {
            throw new Error("Send failed");
        }
    } catch (error) {
        message.textContent = "Could not send. Please check your internet and try again.";
        message.className = "error";
    }

    button.disabled = false;
    button.textContent = "Submit Enquiry";
});