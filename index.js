let students =[
    {name: "dia",dept:"BCA",age:"18"},
    {name: "priya",dept:"BCA",age:"19"},
    {name: "riya",dept:"BCA",age:"19"},
];
function getStudentDetails(students) {
    for(const {name,age,dept} of  students){
        console.log(name,age,dept);
    }// Write your code here
}

getStudentDetails(students);
