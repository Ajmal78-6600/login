/*
let name1 = window.prompt("enter yout name");
console.log(name1);

let password = window.prompt("create a password")
console.log(password);*/

let name2; 
let pass;


document.getElementById('submit').onclick = function(){
name2 = document.getElementById("username1").value;
document.getElementById("hh").textContent = `Hello ${name2} Nice To Meet You`;
pass = document.getElementById("password1").value;

window.alert(`Welcome ${name2} to na3`);
console.log(name2);
console.log(pass);


}
