document.addEventListener("DOMContentLoaded", () => {
    const sendBtn = document.querySelector("#sendBtn");
    
    sendBtn.addEventListener("click", (e) => {
        // Formani noto'g'ri qayta yuklanishidan saqlash
        e.preventDefault();

        let username = document.querySelector("#floatingInput").value.trim();
        let password = document.querySelector("#floatingPassword").value.trim();

        // Admin tekshiruvi
        if (username === "admin" && password === "admin") {
            localStorage.setItem("username", username);
            window.location.href = "AdminPanel.html"; // Admin panelga yo'naltirish
        } 
        // Oddiy foydalanuvchi tekshiruvi
        else if (username === "bobur" && password === "123456") {
            localStorage.setItem("username", username);
            window.location.href = "index.html"; 
        } else {
            alert("Username yoki parol xato!");
        }
    });
});