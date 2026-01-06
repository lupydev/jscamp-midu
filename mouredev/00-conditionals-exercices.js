// if ... else / ternary operator exercises

// 1. Imprime por consola tu nombres si una variable toma su valor
let miNombre = "Lugu";

let message = miNombre == "Lugu" ? "correto" : "incorrecto";
console.log(message);

if (miNombre === "Lugu") {
  console.log(miNombre);
} else {
  console.log("Nombre no reconocido");
}

// 2. Imprime por consola un mensaje si el usuario y contraseña coincide con unos establecidos

let userName = "lugu";
let password = 1234;

if (userName === "lugu" && password == "123") {
  console.log("login exitoso");
} else {
  console.log("acceso denegado");
}

// 3. Verifica si un número es positivo, negativo o cero e imprime un mensaje

let num = 0;

if (num == 0) {
  console.log("Cero");
} else if (num > 0) {
  console.log("positivo");
} else {
  console.log("negativo");
}

// 4. verifica si una persona puede votar o no, si no puede votar menciona cuantos años le faltan

let age = 10;

if (age >= 18) {
  console.log("a votar");
} else {
  falta = 18 - age;
  console.log(`te faltan ${falta} años para votar`);
}

// 5. verifica si es adulto o menor de edad

let msg = age >= 18 ? "adulto" : "menor de edad";
console.log(msg);

// 6. muestra en que estacion del año no encontramos dependiendo de una variable mes

let month = "febrero";

if (["enero", "febrero", "marzo"].includes(month)) {
  console.log("invierno");
} else if (["abril", "mayo", "junio"].includes(month)) {
  console.log("primavera");
} else if (["julio", "agosto", "septiembre"].includes(month)) {
  console.log("verano");
} else {
  console.log("otoño");
}

switch (month) {
  case "enero":
  case "febrero":
  case "marzo":
    console.log("invierno");
    break;
  case "abril":
  case "mayo":
  case "junio":
    console.log("primavera");
  case "julio":
  case "agosto":
  case "septiembre":
    console.log("otoño");
  case "octubre":
  case "noviembre":
  case "diciembre":
    console.log("invierno");
  default:
    console.log(`${month} no es un mes del año`);
}

// 7. muestra el numero de dias que tiene un mes dependiendo de la variable del ejercicio anterior

switch (month) {
  case "enero":
    console.log(30);
    break;
  case "febrero":
    console.log(28);
    break;
  case "marzo":
    console.log(31);
    break;
  case "abril":
    console.log(30);
    break;
  case "mayo":
    console.log(31);
    break;
  case "junio":
    console.log(30);
    break;
  case "julio":
    console.log(31);
    break;
  case "agosto":
    console.log(30);
    break;
  case "septiembre":
    console.log(30);
    break;
  case "octubre":
    console.log(31);
    break;
  case "noviembre":
    console.log(31);
    break;
  case "diciembre":
    console.log(31);
    break;
  default:
    console.log(`${month} no es un mes del año`);
}
