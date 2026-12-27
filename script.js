
// Task 1: Select Element by ID

let heading = document.getElementById("heading");

console.log(heading);

heading.innerText = "DOM Element Selected by ID";


// Task 2: Select Elements by Tag Name

let paragraphs = document.getElementsByTagName("p");

console.log(paragraphs);

paragraphs[0].innerText = "First paragraph updated";


// Task 3: Select Elements by Class Name

let buttons = document.getElementsByClassName("myButton");

console.log(buttons);

buttons[1].innerText = "Click Me";


// Task 4: Use querySelector

let title = document.querySelector(".title");

console.log(title);

title.style.color = "blue";


// Task 5: Use querySelectorAll

let listItems = document.querySelectorAll("li");

console.log(listItems);

listItems.forEach(function(item) {
    item.style.color = "green";
});


// Task 6: Change Style Using Selected Element

let styleParagraph = document.querySelector(".styleParagraph");

console.log(styleParagraph);

styleParagraph.style.fontSize = "24px";

styleParagraph.style.color = "white";

styleParagraph.style.backgroundColor = "black";
