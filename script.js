document.addEventListener("DOMContentLoaded", () => {

    Students.forEach(student => {
        let col5 = document.createElement("div")
        col5.classList.add("col-5")
        col5.innerHTML = `
        <a href= "singlepage.html?id=${student.id}" style="text-decoretion: none;">
     <div class="card mb-3" style="max-width: 540px;">
                <div class="row g-0">
                    <div class="col-md-4 d-flex align-items-center">
                        <img src="${student.Rasm}" class="img-fluid rounded ms-2" alt="">
                    </div>
                    <div class="col-md-8">
                        <div class="card-body">
                            <pclass="card-text">${student.Kurs}</p>
                            <h5 class="card-title">${student.FIO}</h5>
                            <p class="card-text">${student.Group}</p>
                            <p class="card-text"><a href="#" style="text-decoration: none" class="text-body-secondary">O'quvchi haqida -></a></p>
                        </div>
                    </div>
                </div>
            </div>
     `
        document.querySelector(".row").append(col5)
    })
})