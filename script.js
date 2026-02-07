const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

function addTask() {
    if (inputBox.value == '') {
        alert("Task to be added can't be empty");
    }else {
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
    }
    // clear the input box after adding
    inputBox.value = ""; 
    saveData();
}


// toggle(className) means:

// “If this class exists → remove it
// If this class does not exist → add it”
listContainer.addEventListener("click", function(e) {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
        saveData();
    }else if(e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
        saveData();
    }
}, false);

// store the data in browser
function saveData() {
    localStorage.setItem("data", listContainer.innerHTML);
}

// display the data when we open the website again
function showTask() {
    listContainer.innerHTML = localStorage.getItem("data");
}

//call the function
showTask();


