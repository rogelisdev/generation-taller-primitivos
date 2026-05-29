
const prompt = require('prompt-sync')();


let contador = 0;

while (contador !== 11) {
    console.log(` \n\nMENU DE EJERCICIOS PRIMITIVOS \n
        1. Ejercicio nro 1
        2. Ejercicio nro 2
        3. Ejercicio nro 3
        4. Ejercicio nro 4
        5. Ejercicio nro 5
        6. Ejercicio nro 6
        7. Ejercicio nro 7
        8. Ejercicio nro 8
        9. Ejercicio nro 9
        10. Ejercicio nro 10
        11.Salir

        `)

    contador = parseInt(prompt("Ingrese una opcion: "))

    switch (contador) {
        case 1:

            let nombre = "rogelis";
            let miEdad = 25;
            let esEstudiante = true;

            console.log(`Tu nombre es ${nombre}, tienes ${miEdad} y eres estudiante de Generation ${esEstudiante}`)
            break;
        case 2:
            let vacio;
            let nulo = null;

            console.log(vacio)
            console.log(nulo)
            break;

        case 3:
            let dato = parseInt(prompt("Ingrese año de nacimiento: "))
            if (dato <= 0) {
                console.log("Intente nuevamente, no se aceptan numero negativos")
                return;
            }

            let nacimiento = 2026 - dato;

            if (nacimiento => 18) {
                console.log(`Eres mayor de edad: ${nacimiento}`)
            } else {
                console.log("Eres menor de edad todavia, espera unos años más")
            }
            break;
        case 4:
            let primerDato = Number(prompt("Ingrese un numero: "));
            let segundoDato = Number(prompt("Ingrese otro numero: "));

            if (primerDato <= 0 || segundoDato <= 0) {
                console.log("No se permiten numeros negativos o igual a 0, intenta denuevo")
                return;
            }

            if (!primerDato || !segundoDato) {
                console.log("Solo se permiten numeros, intenta denuevo")
                return;
            }

            let suma = primerDato + segundoDato

            console.log(`Obtuviste una suma de ambos numeros es: ${suma}`)

            break;
        case 5:
            let edad = parseInt(prompt("Ingrese su edad: "))
            if (edad < 18) {
                console.log("Eres menor de edad, no tienes permisos")
            } else {
                console.log("Eres mayor de edad, puedes entrar")
            }

            break;

        case 6:
            let numero = parseInt(prompt("Ingrese un numero: "))
            if (numero < 0) {
                console.log(`El numero ingresado es negativo: ${numero}`)
            } else if (numero > 0) {
                console.log(`El numero ingresado es positivo: ${numero}`)
            } else {
                console.log(`El numero ingresado es neutro: ${numero}`);

            }

            break;

        case 7:
            let contarNumero = parseInt(prompt("Ingrese un numero: "))
            let i = 1;
            while (i <= contarNumero) {
                console.log(i)
                i++;

            }

            break;


        case 8:

            let contraseña = prompt("Ingrese la contraseña:");

            while (contraseña !== "1234") {
                contraseña = prompt("Contraseña incorrecta. Intente de nuevo:");
            }

            console.log("Contraseña correcta");

            break;


        case 9:

            for (let i = 0; i <= 10; i++) {
                console.log(i);
            }

            break;



        case 10:
            let numeroMultipllicar = parseInt(prompt("Ingrese un número para ver su tabla de multiplicar:"));

            for (let i = 1; i <= 10; i++) {
                console.log(numeroMultipllicar + " x " + i + " = " + (numeroMultipllicar * i));
            }
            break;
        case 11:
            console.log("Gracias por utilizar el MENU de ejercicios")
            break


        default:
            console.log("Intente un numero validado entre el (1 - 9) y 10 para salir del MENU")
            break;
    }
}