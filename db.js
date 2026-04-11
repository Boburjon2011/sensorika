let Students = []
if(localStorage.getItem("Students")){
    Students = JSON.parse(localStorage.getItem("Students"))
}else{
    let maydacha = [
    {
        id: 1,
        FIO: "RAXIMOVA DIYORA",
        Kurs: "Front-End dasturlash",
        Rasm: "https://sensorika.academy/uploads/posts/2026-02/thumbs/photo_10_2026-02-19_09-42-11.webp",
        Group: "FRONT-END 54-guruh bitiruvchisi"
    },
    {
        id: 2,
        FIO: "MAVLYANOV ELNUR",
        Kurs: "Front-End dasturlash",
        Rasm: "https://sensorika.academy/uploads/posts/2026-02/thumbs/photo_38_2026-02-19_09-42-11.webp",
        Group: "FRONT-END 54-guruh bitiruvchisi"
    },
    {
        id: 3,
        FIO: "YARKULOV AKBARJON",
        Kurs: "Front-End dasturlash",
        Rasm: "https://sensorika.academy/uploads/posts/2026-02/thumbs/photo_21_2026-02-19_09-42-11.webp",
        Group: "FRONT-END 54-guruh bitiruvchisi"
    },
    {
        id: 4,
        FIO: "YUSUFOV IBROHIM",
        Kurs: "Front-End dasturlash",
        Rasm: "https://sensorika.academy/uploads/posts/2026-02/thumbs/photo_5_2026-02-20_14-12-44.webp",
        Group: "FRONT-END 54-guruh bitiruvchisi"
    },
    {
        id: 5,
        FIO: "SHAMSIYEV TIGRAN",
        Kurs: "Front-End dasturlash",
        Rasm: "https://sensorika.academy/uploads/posts/2026-02/thumbs/photo_18_2026-02-19_09-42-11.webp",
        Group: "FRONT-END 54-guruh bitiruvchisi"
    },
    ]
    Students = Students.concat(maydacha)
    localStorage.setItem("Students", JSON.stringify(Students))
}



Users = [
    {
        id: 1,
        username: "admin",
        password: "admin",
        role: "admin"
    },
    {
        id: 2,
        username: "bobur",
        password: "123456",
        role: "user"
    },
]