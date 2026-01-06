// ternario

let color = "rojo";

let mensaje = color === "rojo" ? "El color es rojo" : "El color no es rojo";

console.log(mensaje); // El color es rojo

// if...else

let edad = 20;
let permiso;

if (edad >= 18) {
  permiso = "Permitido";
} else {
  permiso = "No permitido";
}

console.log(permiso); // Permitido

// switch

let dia = 3;
let nombreDia;

switch (dia) {
  case 1:
    nombreDia = "Lunes";
    break;
  case 2:
    nombreDia = "Martes";
    break;
  case 3:
    nombreDia = "Miércoles";
    break;
  case 4:
    nombreDia = "Jueves";
    break;
  case 5:
    nombreDia = "Viernes";
    break;
  case 6:
    nombreDia = "Sábado";
    break;
  case 7:
    nombreDia = "Domingo";
    break;
  default:
    nombreDia = "Día inválido";
}

console.log(nombreDia); // Miércoles
