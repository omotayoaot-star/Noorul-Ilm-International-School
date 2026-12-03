const form = document.getElementById("registrationForm");
const message = document.getElementById("message");

const FORM_ENDPOINT = "";

form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const button = form.querySelector("button");

    const student = {
        firstName: document.getElementById("fullname").value.trim(),
        middleName: document.getElementById("middlename").value.trim(),
        surname: document.getElementById("sunname").value.trim(),
        dateOfBirth: document.getElementById("dod").value,
        class: document.getElementById("class").value,
        stateOfOrigin: document.getElementById("state").value.trim(),
        lga: document.getElementById("local").value.trim(),
        fatherOccupation: document.getElementById("father").value.trim(),
        motherOccupation: document.getElementById("mother").value.trim(),
        guardianPhone: document.getElementById("phone").value.trim(),
        registeredAt: new Date().toLocaleString()
    };

    button.disabled = true;
    button.textContent = "Saving...";


    try {
        const students = JSON.parse(localStorage.getItem("students") || "[]");
        students.push(student);
        localStorage.setItem("students", JSON.stringify(students));
    } catch (error) {
        console.error("Could not save locally:", error);
    }

    
    let sent = true;
    if (FORM_ENDPOINT) {
        try {
            const response = await fetch(FORM_ENDPOINT, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(student)
            });
            sent = response.ok;
        } catch (error) {
            sent = false;
        }
    }

    if (sent) {
        message.textContent = "Registration successful! Thank you, " + student.firstName + ".";
        message.className = "success";
        form.reset();
    } else {
        message.textContent = "Could not send. Please check your internet and try again.";
        message.className = "error";
    }

    button.disabled = false;
    button.textContent = "Register";
});
