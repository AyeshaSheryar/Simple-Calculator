function getValues(){
let n1 = document.getElementById("num1").value;
let n2 = document.getElementById("num2").value;
let error = document.getElementById("error");
let result = document.getElementById("result");

error.textContent = "";
if(n1 === "" || n2 === ""){
    error.textContent = "Please enter both numbers.";
    return null;  
}
 return{
    num1:Number(n1),
    num2:Number(n2),
    resultElement:result
 };
}
function add(){
    let data = getValues();
    if(!data) return;

    data.resultElement.textContent = "Result: " + (data.num1 + data.num2);
}
function subtract(){
    letdata = getValues();
    if(!data) return;

    data.resultElement.textContent = "Result: " + (data.num1 - data.num2);
}
function multiply(){
    letdata = getvalues();
    if(!data) return;

    data.resultElement.textContent = "Result: " + (data.num1 * data.num2);
}
function divide(){
    letdata = getvalues;
    if(!data) return;

    if(data.num2 === 0){
    document.getElementById("error").textContent ="Cannot divide by zero.";
    return;
    }
    data.resultElement.textContent = "Result: " + (data.num1 / data.num2);
}