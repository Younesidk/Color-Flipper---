const ChangeColorBtn = document.getElementById("btn");
const Color = document.getElementById("color");
const Body = document.body;

ChangeColorBtn.addEventListener("click", function () {

    let color = "#" + Math.floor(Math.random() * 16777215).toString(16);
    Color.textContent = color;
    Body.style.backgroundColor = color;
    

})