let helmet=false;
let licence=false;
let fine=0;

if(helmet && licence){
    fine=3000;
}else if(helmet){
    fine=1000;
}else if(licence){
    fine=2000;
}else{
    fine=0;
}

if(fine===0){
    console.log("No Fine");
}else{
    console.log("Fine:"+ fine);
}