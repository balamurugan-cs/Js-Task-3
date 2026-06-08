let username="admin";
let password="12345";
let enterUsername=prompt("Enter username:");
let enterPassword=prompt("Enter password:");

if(enterUsername===username){
    if(enterPassword===password){
        console.log("Login Success");
    }else{
        console.log("Invalid Password");
    }
 } else{
        console.log("Invalid Username");

    
}