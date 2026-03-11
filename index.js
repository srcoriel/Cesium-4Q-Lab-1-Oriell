function validateForm() {
    let username = document.forms["checkout-form"]["username"].value;

    document.forms["checkout-form"]["username"].value = username.trim();
    if (username.trim() === ""){
        alert("Name is required!");
        return false;
    }
    return true;
}