let actionForm = null;

function openModal(title, message, url, color) {

    document.getElementById("modalTitle").innerText = title;
    document.getElementById("modalMessage").innerText = message;

    actionForm = url;

    const confirmBtn = document.getElementById("confirmBtn");

    confirmBtn.style.background = color;

    document.getElementById("confirmModal").style.display = "flex";
}

function closeModal() {
    document.getElementById("confirmModal").style.display = "none";
}

document.getElementById("confirmBtn").addEventListener("click", () => {

    if (typeof actionForm === "string") {
        window.location.href = actionForm;
    } else {
        actionForm.submit();
    }

});