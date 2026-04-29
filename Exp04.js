


function SubmitButtonClick(){
    //get value using DOM
let Name = document.getElementById('Name').value;
let Email = document.getElementById('Email').value;
let Password = document.getElementById('password').value;
//let Phone = document.getElementById('Phone').value;

document.getElementById('nameError').innerHTML="";
document.getElementById("emailError").innerHTML="";
document.getElementById("passwordlError").innerHTML="";
//document.getElementById("phoneError").innerHTML="";

//
if(Name == ""){
    document.getElementById("nameError").innerHTML ="Name is required";
    document.getElementById("nameError").style.color = "red";
    

    return false;
}

if(Email == "" ||!Email.include("@")){
    document.getElementById("emailError").innerHTML ="Email is invalid";
    document.getElementById("emailError").style.color = "red";
    return false;
}

if(Password.length < 6){
    document.getElementById("passwordError").innerHTML ="password is invalid it must be 6 characters long";
    document.getElementById("passwordError").innerHTML.style.color = "red";
    return false;
}


}