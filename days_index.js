//declara  una costante day
const day = "sunday"

// definicion de funcion flecha
const getDayIndex = (day) => {
    // convetir valor definido a minuscula
    day = day.toLowerCase()

    // buscar en arreglo y devuelce indice
    return [
        "sunday",
        "monday",
        "tuesday",
        "wednesday",
        "thursday",
        "friday",
        "saturday",
    ].indexOf(day)
}

// comprobar si es domingo(0) o sabado(6)
// operador logico || "o"
const storeClosed =
    getDayIndex(day) == 0 ||
    getDayIndex(day) == 6
// imprime true si es domingo o sabado y false en caso contrario
console.log("storeClosed", storeClosed)
