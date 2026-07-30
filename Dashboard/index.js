//using html,css,js and local storage
//creat a student management dashboard
//user can input students as objects 
//show all students on your html
//show a students by grade 

// {
//     name:
//     grade:
// }
let students = [];
function addStudent() {
    let stName = document.querySelector(".studentName").value.trim();
    let stClass = document.querySelector(".studentClass").value.trim();
    let stGrade = document.querySelector(".studentGrade").value.trim();

     if (stName === "" && stClass === "" && stGrade === "") {
     alert("Please enter the student's details");
     return;
    } 
 
    if (stName === "") {
        alert("please enter the student's name");
        return;
    }


    if (stClass === "") {
        alert("please enter the student's class");
        return;
    }

   if (stGrade === "") {
        alert("please enter the student's Grade");
        return;
    }    

    students.push({stName, stClass, stGrade });
    document.querySelector(".studentName").value = "";
    document.querySelector(".studentClass").value = "";
    document.querySelector(".studentGrade").value = "";
    displayStudents();
}
  
function displayStudents(filteredStudents = students) {
    let tableBody = document.querySelector(".studentTable tbody");
    tableBody.innerHTML = "";

    filteredStudents.forEach((student, index) => {
      let row = `<tr>
        <td>${index + 1}</td>
        <td>${student.stName}</td>
        <td>${student.stClass}</td>
        <td>${student.stGrade}</td>
        <td><button class="delete-btn" onclick="deleteStudent(${index})">Delete</button></td>
      </tr>`;
      tableBody.innerHTML += row;
    });
  }

function deleteStudent(index) {
    students.splice(index, 1);
    displayStudents();
  }

  
  
function searchStudent() {
    let query = document.querySelector(".searchBar").value.toLowerCase();
    let filtered = students.filter(s => s.stName.toLowerCase().includes(query));
    displayStudents(filtered);
  }

const getAllStu = document.querySelector(".getAllStu");

getAllStu.addEventListener("click", function () {
    const newWindow = window.open("", "_blank");

    let html = `
        <html>
        <head>
            <title>All Students</title>
            <style>
                body{
                    font-family: Arial, sans-serif;
                    padding:20px;
                }

                table{
                    width:100%;
                    border-collapse:collapse;
                }

                th, td{
                    border:1px solid #ccc;
                    padding:10px;
                    text-align:left;
                }

                th{
                    background:#f2f2f2;
                }
            </style>
        </head>
        <body>

        <h2>All Students</h2>

        <table>
            <tr>
                <th>S/N</th>
                <th>Name</th>
                <th>Class</th>
                <th>Grade</th>
            </tr>
    `;

    students.forEach((student, index) => {
        html += `
            <tr>
                <td>${index + 1}</td>
                <td>${student.stName}</td>
                <td>${student.stClass}</td>
                <td>${student.stGrade}</td>
            </tr>
        `;
    });

    html += `
        </table>
        </body>
        </html>
    `;

    newWindow.document.write(html);
    newWindow.document.close();
});