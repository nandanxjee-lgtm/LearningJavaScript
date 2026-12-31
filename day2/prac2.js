// giving grades according to marks

let marks = prompt("Enter your marks:");
let grade;

if(marks<=100 && marks >= 0){
    if(marks>=80){
        grade="A";
    }else if(marks>=70){
        grade="B";
    }else if(marks>=60){
        grade="C";
    }else if(marks>=50){
        grade="D";
    }else{
        grade="F";
    }
    console.log("Your grade is",grade);
    console.log("BY Nandan");
}else{
    alert("Enter a valid marks!!!!");
}
