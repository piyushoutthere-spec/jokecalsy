const btnvalue = [
    "AC","+/-","%","÷",
    "7","8","9","x",
    "4","5","6","-",
    "1","2","3","+",
    "0",".","="
];

const rightsym = ["÷","x","-","+","="];
const topsym = ["AC","+/-","%"];

const display = document.getElementById("display");

const buttons = document.getElementById("buttons");

for (let j=0; j < btnvalue.length; j++) {
    let value = btnvalue[j];
    let button = document.createElement("button");

    button.innerText = value;

    if(value == "0") {
        button.style.gridColumn = "span 2";
    }
    else if (rightsym.includes(value)) {
        button.style.backgroundColor = "beige";
    }

    else if (topsym.includes(value)) {
        button.style.backgroundColor= "#d4d4d2";
        button.style.color = "#1c1c1c";
    }

    buttons.appendChild(button);
}