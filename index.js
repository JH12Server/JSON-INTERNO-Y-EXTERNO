let frutas = ["manzana", "pera", "uva"];

// for tradicional
for (let i = 0; i < frutas.length; i++) {
  console.log("Fruta:", frutas[i]);
}

// while
let contador = 0;
while (contador < frutas.length) {
  console.log("Posición", contador, ":", frutas[contador]);
  contador++;
}

// for...of
for (let fruta of frutas) {
  console.log("Elemento:", fruta);
}
