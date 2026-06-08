let purchase=parseInt(prompt("Enter purchase amount:"));
let discountPercent=0;

if(purchase>=10000){
    discountPercent=20;
}else if(purchase>=5000){
    discountPercent=10;
}else if(purchase>=2000){
    discountPercent=5;
}else{
    discountPercent=0;

}
