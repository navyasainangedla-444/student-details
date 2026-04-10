const students = [
 {rollno:1,name:"Roshitha", department:"ECE", cgpa:9.3, mobile:"9876543210"},
 {rollno:2,name:"Shalini", department:"CSE", cgpa:8.3, mobile:"9876543211"},
 {rollno:3,name:"Ravi", department:"EEE", cgpa:8.9, mobile:"9876543212"},
 {rollno:4,name:"Sara", department:"ECE", cgpa:8.1, mobile:"9876543213"},
 {rollno:5,name:"Vardhan", department:"MECH", cgpa:8.2, mobile:"9876543214"},
 {rollno:6,name:"ishuu", department:"CSE", cgpa:8.8, mobile:"9876543215"},
 {rollno:7,name:"John", department:"ECE", cgpa:8.1, mobile:"9876543216"},
 {rollno:8,name:"Sravan", department:"IT", cgpa:8.1, mobile:"9876543217"},
 {rollno:9,name:"Vijay", department:"EEE", cgpa:8.1, mobile:"9876543218"},
 {rollno:10,name:"Jai", department:"CSE", cgpa:8.2, mobile:"9876543219"}
];

let table = document.getElementById("studentTable");

students.forEach(function(student){
    let row = table.insertRow();
    row.insertCell(0).innerHTML = student.rollno;
    row.insertCell(1).innerHTML = student.name;
    row.insertCell(2).innerHTML = student.department;
    row.insertCell(3).innerHTML = student.cgpa;
    row.insertCell(4).innerHTML = student.mobile;
});