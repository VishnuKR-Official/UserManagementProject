function openDeleteAccountModal() {

    const modal = document.getElementById("deleteAccountModal");

    modal.style.display = "flex";
}


function closeDeleteAccountModal() {

    const modal = document.getElementById("deleteAccountModal");

    modal.style.display = "none";
}


// Close modal when clicking outside the modal box

window.addEventListener("click", function (event) {

    const modal = document.getElementById("deleteAccountModal");

    if (event.target === modal) {
        closeDeleteAccountModal();
    }

});