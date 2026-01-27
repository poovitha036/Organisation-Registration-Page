document.querySelector("form").addEventListener("submit", function (e) {
    e.preventDefault();

    const inputs = document.querySelectorAll("input");
    let isValid = true;

    inputs.forEach(input => {
        if (input.value.trim() === "") {
            input.style.borderColor = "#EF4444"; // Error
            isValid = false;
        } else {
            input.style.borderColor = "#10B981"; // Success
        }
    });

    if (isValid) {
        alert("Organization Created Successfully!");
    }
});