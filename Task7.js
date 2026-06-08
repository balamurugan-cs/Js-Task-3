let attendence=["P","P","A","P","A","P","P"];
let present=0;
let absent=0;

for(let i=0;i<attendence.length;i++){
    if(attendence[i]==="P"){
     present++;
    }else{
        absent++;
    }
}

console.log("Present Days:" +present);
console.log("Absent Days:" +absent);
