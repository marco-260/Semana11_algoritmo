let edad = 20; //numerico
let tienecarnet = true; //booleano

//operador AND (&&)
console.log("¿puede conducir?", edad >=18 && tienecarnet);

// operador or (//)
let tiene permiso = false;
console.log("¿tiene autorizacion?", tiene carnet || tienepermiso);

// opeador MOT (!)
console.log("¿no tiene permiso?", !tienepermiso);

// comnbinacion compleja
let tienelicencia = true;
let vehiculoasegurado = true;
console.log("¿puede salir a carretera?",
    edad >= 18 && tienelicencia && vehiculoasegurado);







    let niñaedad= 18;
    let tieneentrada = false;
    let conadulto = true;
    console.log("¿puede entrar?",
        niñaedad > 12 && tieneentrada || conadulto);


// 2. estructuras condicionales IF/ELSE
let nota = 12;
let sms = "";
if (nota >= 17){
    sms= "excelente, aprobaste con distincion";
} else if (nota >= 14) {
    sms = "bueno aprobado";
} else if (nota >=12) {
    sms = "aprobado";
} else if (nota >= 0) {
    sms = "desaprobado";
} else {
    sms = "nota invalida";
}
console.log(sms);

