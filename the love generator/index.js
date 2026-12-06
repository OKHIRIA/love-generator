// LOVE GENERATOR FUNCTION
var malesName = ["kester", "praise", "farouq","razak", "daniel", "zion", "david", "habeeb", "great"];
var femalesName = ["fatima k", "fatima m", "akini", "maryam", "divine", "amarachi"];

var randomBoys = Math.floor(Math.random()*9);
var randomGirls = Math.floor(Math.random()*6);

document.querySelectorAll("h1")[0].textContent = malesName[randomBoys];
document.querySelectorAll("h1")[1].textContent = femalesName[randomGirls];

var randomNumber = Math.floor(Math.random()*100)+1;
document.getElementsByTagName("h2")[0].textContent = randomNumber + "%";

function btnClick(){

}
function ifElseStatement(){
    
}