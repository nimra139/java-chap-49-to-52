function showData() {
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;

    document.getElementById("result").innerHTML =
        "Name: " + name + "<br>" +
        "Email: " + email + "<br>" +
        "Password: " + password;
}

function showMore() {
    document.getElementById("shortText").style.display = "none";
    document.getElementById("fullText").style.display = "block";
}

function addStudent() {
    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let course = document.getElementById("course").value;

    let table = document.getElementById("studentTable");
    let row = table.insertRow();

    row.insertCell(0).innerHTML = name;
    row.insertCell(1).innerHTML = age;
    row.insertCell(2).innerHTML = course;

    row.insertCell(3).innerHTML =
        '<button onclick="editRow(this)">Edit</button> ' +
        '<button onclick="deleteRow(this)">Delete</button>';


    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("course").value = "";
}

function deleteRow(btn) {
    let row = btn.parentNode.parentNode;
    row.remove();
}

function editRow(btn) {
    let row = btn.parentNode.parentNode;

    document.getElementById("name").value = row.cells[0].innerHTML;
    document.getElementById("age").value = row.cells[1].innerHTML;
    document.getElementById("course").value = row.cells[2].innerHTML;

    row.remove();
}