let container = document.querySelector(".container");

let button = document.querySelector(".reset");

let setGrid = document.createElement("button");
setGrid.classList.add("set");
setGrid.innerText = "Start";
document.body.appendChild(setGrid);

setGrid.addEventListener("click", () => {
  container.innerHTML = "";
  let size = prompt("Set the size! should be between 0 and 100");

  while (size > 100 || size < 1 || isNaN(size)) {
    size = prompt("please enter a number between 1 and 10");
  }
  container.style.gridTemplateRows = `repeat(${size},1fr)`;
  container.style.gridTemplateColumns = `repeat(${size},1fr)`;

  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      let squareDiv = document.createElement("div");
      squareDiv.classList.add("square");
      container.appendChild(squareDiv);
    }
  }
  let squares = document.querySelectorAll(".square");
  for (let square of squares) {
    square.addEventListener("mouseover", () => {
      square.style.backgroundColor = "black";
    });
  }

  button.addEventListener("click", () => {
    for (let square of squares) {
      square.style.backgroundColor = "";
    }
  });
});
