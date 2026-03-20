class QAItem {
    constructor(question, answer) {
        this.question = question;
        this.answer = answer;
        this.isVisible = false;
    }

    toggle() {
        this.isVisible = !this.isVisible;
    }
}

const qaList = [
    new QAItem("What is Object-Oriented Programming (OOP)?", 
    "OOP is a programming approach based on objects that contain data and methods."),

    new QAItem("What is a Class in JavaScript?", 
    "A class is a blueprint used to create objects with similar properties and methods."),

    new QAItem("What is an Object?", 
    "An object is an instance of a class that contains data and behavior."),

    new QAItem("What is Encapsulation?", 
    "Encapsulation means wrapping data and methods together inside a class."),

    new QAItem("What is Event Handling in JavaScript?", 
    "Event handling allows you to run code when a user interacts with elements like clicks or keypresses."),

    new QAItem("What is DOM in JavaScript?", 
    "DOM (Document Object Model) represents the structure of a web page and allows JavaScript to modify it.")
];

const container = document.getElementById("qa-container");

qaList.forEach((item, index) => {
    const qaDiv = document.createElement("div");
    qaDiv.classList.add("qa-item");

    const questionDiv = document.createElement("div");
    questionDiv.classList.add("question");

    const questionText = document.createElement("span");
    questionText.textContent = item.question;

    const icon = document.createElement("span");
    icon.classList.add("icon");
    icon.textContent = "+";

    const answerDiv = document.createElement("div");
    answerDiv.classList.add("answer");
    answerDiv.textContent = item.answer;

    // Click event
    questionDiv.addEventListener("click", () => {
        item.toggle();

        if (item.isVisible) {
            answerDiv.style.display = "block";
            icon.textContent = "-";
        } else {
            answerDiv.style.display = "none";
            icon.textContent = "+";
        }
    });

    questionDiv.appendChild(questionText);
    questionDiv.appendChild(icon);

    qaDiv.appendChild(questionDiv);
    qaDiv.appendChild(answerDiv);

    container.appendChild(qaDiv);
});