let balance=5000;
let amount=parseInt(prompt("Enter withdrawal amount:"));
if(amount>balance){
    console.log("Insifficiant Balance");
}else{
    balance=balance-amount;
    console.log("Withdrawal Success");
    console.log("Remaining Balance:" +balance);
}