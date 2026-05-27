// CONTADOR ANIMADO

const contador = document.getElementById("contador");

let numero = 0;

const intervalo = setInterval(() => {

  numero += 5;

  contador.textContent = numero + "+";

  if(numero >= 500){

    clearInterval(intervalo);

  }

}, 30);


// DESTACAR MENU AO CLICAR

const links = document.querySelectorAll("nav a");

links.forEach(link => {

  link.addEventListener("click", () => {

    links.forEach(item => {
      item.style.color = "white";
    });

    link.style.color = "#8BC34A";

  });

});