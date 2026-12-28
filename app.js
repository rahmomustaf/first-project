
document.getElementById("mainTitle").innerText =
"Welcome to JavaScript DOM";

document.getElementById("introText").textContent =
"Practice DOM manipulation today.";

document.getElementById("messageBox").innerHTML =
"<strong>Learning JavaScript is fun!</strong>";

document.getElementById("learnLink").setAttribute("class", "highlight");

let link = document.getElementById("learnLink").getAttribute("href");
document.getElementById("linkText").textContent = link;


document.getElementById("aboutText").style.color = "blue";


document.getElementById("noticeBox").style.backgroundColor = "lightgreen";


let cards = document.getElementsByClassName("card");
for (let i = 0; i < cards.length; i++) {
    cards[i].style.border = "3px dashed black";
}


let headings = document.getElementsByTagName("h2");
for (let i = 0; i < headings.length; i++) {
    headings[i].style.fontStyle = "italic";
}


document.querySelector(".skill").style.color = "red";


let skills = document.querySelectorAll(".skill");
skills.forEach(function(skill) {
    skill.style.margin = "10px";
});



let newItem = document.createElement("li");
newItem.textContent = "Python";
document.getElementById("skillList").appendChild(newItem);


let parent = document.getElementById("noteBox");
let child = document.getElementById("oldNote");
parent.removeChild(child);


let git = document.createElement("li");
git.textContent = "Git";
let list = document.getElementById("skillList");
let reference = document.getElementById("cssSkill");
list.insertBefore(git, reference);


let message = document.getElementById("messageBox").innerHTML;
document.getElementById("linkText").textContent = message;


document.getElementById("learnLink").style.textDecoration = "none";


document.querySelector("p").textContent =
"Welcome, web developers!";


let paragraphs = document.getElementsByTagName("p");
for (let i = 0; i < paragraphs.length; i++) {
    paragraphs[i].style.margin = "10px";
}


let allCards = document.querySelectorAll("div.card");
allCards.forEach(function(card) {
    card.style.backgroundColor = "lightblue";
});



let paragraph = document.createElement("p");
paragraph.textContent = "We offer beginner-friendly courses.";
document.getElementById("aboutSection").appendChild(paragraph);


document.getElementById("jsSkill").remove();


document.querySelector("div.card").remove();


let webDesign = document.createElement("li");
webDesign.textContent = "Web Design";
let skillList = document.getElementById("skillList");
let htmlSkill = document.getElementById("htmlSkill");
skillList.replaceChild(webDesign, htmlSkill);


let important = document.createElement("p");
important.textContent = "Important update!";
let updateBox = document.getElementById("updateBox");
let oldMessage = document.getElementById("oldMessage");
updateBox.insertBefore(important, oldMessage);


let newParagraph = document.createElement("p");
newParagraph.textContent = "Registration is now open.";
updateBox.replaceChild(newParagraph, oldMessage);