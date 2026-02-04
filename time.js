window.onload = function () {
    let data = JSON.parse(localStorage.getItem("timetable")) || [];
    data.forEach(item => addRow(item.day, item.time, item.subject, item.teacher));
};

function addTimetable() {
    let day = document.getElementById("day").value;
    let time = document.getElementById("time").value;
    let subject = document.getElementById("subject").value;
    let teacher = document.getElementById("teacher").value;

    if (day === "" || time === "" || subject === "" || teacher === "") {
        alert;
        return;
    }

    let timetable = JSON.parse(localStorage.getItem("timetable")) || [];

    let newEntry = {
        day: day,
        time: time,
        subject: subject,
        teacher: teacher
    };

    timetable.push(newEntry);
    localStorage.setItem("timetable", JSON.stringify(timetable));

    addRow(day, time, subject, teacher);

    document.getElementById("day").value = "";
    document.getElementById("time").value = "";
    document.getElementById("subject").value = "";
    document.getElementById("teacher").value = "";
}
function addRow(day, time, subject, teacher) {
    let table = document.getElementById("timetableBody");
    let row = table.insertRow();

    row.insertCell(0).innerText = day;
    row.insertCell(1).innerText = time;
    row.insertCell(2).innerText = subject;
    row.insertCell(3).innerText = teacher;
}
