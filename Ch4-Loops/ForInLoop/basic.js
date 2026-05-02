let student = {
    name : "ritesh yadav",
    age : 20,
    cgpa : 9.0,
    isPass: true,

};

for(let key in student){
    console.log("key=",key, " value= ",student["key"]);
}