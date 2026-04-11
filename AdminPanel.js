// AdminPanel.js

document.addEventListener("DOMContentLoaded", () => {
    // Form elementlarini olish
    const titleInput = document.querySelector("#title");
    const pictureInput = document.querySelector("#picture");
    const kursSelect = document.querySelector("#kurs");
    const sendBtn = document.querySelector("#sendBtn");
    
    // Yangi o'quvchilarni ko'rsatish uchun container
    const studentsContainer = document.createElement("div");
    studentsContainer.classList.add("container", "mt-5");
    studentsContainer.innerHTML = `<div class="row" id="adminStudentsRow"></div>`;
    
    // "Siz qo'shgan o'quvchilar" sarlavhasidan keyin qo'shish
    const titleElement = document.querySelector("h1.text-center.display-1:last-of-type");
    titleElement.insertAdjacentElement("afterend", studentsContainer);
    
    // Form submit hodisasini boshqarish
    sendBtn.addEventListener("click", (e) => {
        e.preventDefault(); // Formning odatdagi yuborilishini oldini olish
        
        // Inputlarni tekshirish
        if (!titleInput.value.trim() || !pictureInput.value.trim()) {
            alert("Iltimos, barcha maydonlarni to'ldiring!");
            return;
        }
        
        // URL formatini tekshirish
        if (!isValidURL(pictureInput.value.trim())) {
            alert("Iltimos, to'g'ri rasm URL manzilini kiriting!");
            return;
        }
        
        // Yangi o'quvchi yaratish
        const newStudent = {
            id: generateId(),
            FIO: titleInput.value.trim().toUpperCase(),
            Kurs: kursSelect.value === "Front-end" ? "Front-end dasturlash" : 
                  kursSelect.value === "Python" ? "Python dasturlash" : 
                  "Kompyuter savodxonligi",
            Rasm: pictureInput.value.trim(),
            Group: `${kursSelect.value} guruh bitiruvchisi`
        };
        
        // Mavjud students ma'lumotlarini olish
        let students = JSON.parse(localStorage.getItem("Students")) || [];
        students.push(newStudent);
        localStorage.setItem("Students", JSON.stringify(students));
        
        // Formani tozalash
        titleInput.value = "";
        pictureInput.value = "";
        kursSelect.value = "Front-end";
        
        // Yangilangan ro'yxatni ko'rsatish
        displayAdminStudents();
        
        alert("O'quvchi muvaffaqiyatli qo'shildi!");
    });
    
    // URL validatsiyasi
    function isValidURL(string) {
        try {
            new URL(string);
            return true;
        } catch (_) {
            return false;
        }
    }
    
    // ID generator
    function generateId() {
        let students = JSON.parse(localStorage.getItem("Students")) || [];
        if (students.length === 0) return 1;
        return Math.max(...students.map(s => s.id)) + 1;
    }
    
    // Admin tomonidan qo'shilgan o'quvchilarni ko'rsatish
    function displayAdminStudents() {
        const students = JSON.parse(localStorage.getItem("Students")) || [];
        const adminStudentsRow = document.querySelector("#adminStudentsRow");
        
        if (!adminStudentsRow) return;
        
        adminStudentsRow.innerHTML = ""; // Tozalash
        
        // Dastlabki 5 ta o'quvchidan keyin qo'shilganlar (ID > 5)
        const adminAddedStudents = students.filter(student => student.id > 5);
        
        if (adminAddedStudents.length === 0) {
            adminStudentsRow.innerHTML = '<p class="text-center text-muted">Hali hech qanday o\'quvchi qo\'shilmagan</p>';
            return;
        }
        
        adminAddedStudents.forEach(student => {
            const col = document.createElement("div");
            col.classList.add("col-md-6", "col-lg-4", "mb-4");
            col.innerHTML = `
                <div class="card h-100 shadow-sm">
                    <div class="card-img-top text-center pt-3">
                        <img src="${student.Rasm}" alt="${student.FIO}" 
                             style="width: 100px; height: 100px; object-fit: cover; border-radius: 50%;"
                             onerror="this.src='https://via.placeholder.com/100'">
                    </div>
                    <div class="card-body">
                        <h5 class="card-title text-center">${student.FIO}</h5>
                        <p class="card-text text-muted text-center">${student.Kurs}</p>
                        <p class="card-text small text-center">${student.Group}</p>
                        <div class="d-flex justify-content-center gap-2">
                            <button class="btn btn-danger btn-sm delete-btn" data-id="${student.id}">O'chirish</button>
                        </div>
                    </div>
                </div>
            `;
            adminStudentsRow.appendChild(col);
        });
        
        // O'chirish tugmalariga event qo'shish
        document.querySelectorAll(".delete-btn").forEach(btn => {
            btn.addEventListener("click", (e) => {
                const id = parseInt(e.target.dataset.id);
                deleteStudent(id);
            });
        });
    }
    
    // O'quvchini o'chirish funksiyasi
    function deleteStudent(id) {
        if (confirm("Bu o'quvchini o'chirishni tasdiqlaysizmi?")) {
            let students = JSON.parse(localStorage.getItem("Students")) || [];
            students = students.filter(student => student.id !== id);
            localStorage.setItem("Students", JSON.stringify(students));
            displayAdminStudents(); // Ro'yxatni yangilash
            alert("O'quvchi muvaffaqiyatli o'chirildi!");
        }
    }
    
    // Sahifa yuklanganda admin qo'shgan o'quvchilarni ko'rsatish
    displayAdminStudents();
    
    // Rasm URL ni tekshirish uchun preview (qo'shimcha)
    pictureInput.addEventListener("blur", () => {
        const url = pictureInput.value.trim();
        if (url && isValidURL(url)) {
            // Agar rasm yuklansa, preview ko'rsatish mumkin
            console.log("Rasm URL to'g'ri:", url);
        }
    });
});