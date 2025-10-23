// Crear un programa en Javascript que realice lo siguiente:

// Debe solicitar al usuario la temperatura en grados Celsius por prompt o por un input.
// Debe ser capaz de identificar si los datos de entrada sean de tipo number, en caso contrario debe mandar un mensaje de error y volver a solicitar los datos.
let temperaturaCelsius;
do{
    temperaturaCelsius = parseInt(prompt("Ingresa la temperatura en Celcius: "));
    if (!isNaN(temperaturaCelsius)) {
        conversion(temperaturaCelsius);
    } else {
        alert("Error: Debes ingresar un número válido.");
    }
}while(isNaN(temperaturaCelsius));


//let temperaturaCelsius = parseInt(prompt("Ingresa la temperatura en Celcius: "));
function conversion(temperaturaCelsius){
    // Debe convertir la temperatura ingresada de grados Celsius a grados Fahrenheit y Kelvin
    let temperaturaFahrenheit = (temperaturaCelsius * (9/5) + 32);
    let temperaturaKelvin = temperaturaCelsius + 273.15;

    // Debe imprimir ambos resultados por consola o por el DOM.
    console.log("Celcius: ", temperaturaCelsius);
    console.log("Fahrenheit: ", temperaturaFahrenheit);
    console.log("Kelvin: ", temperaturaKelvin);
    // Titulo en el dom
    const titulo = document.createElement("h2");//Crea un h2
    titulo.innerText = "Conversion de temperaturas: ";//Agrega el texto de p1, aun no se designa el valor
    document.body.appendChild(titulo); //Se integra al body del html
    //Resultado en el dom
    dom("Grados Kelvin: " + temperaturaKelvin);
    dom("Grados Fahrenheit: " + temperaturaFahrenheit);

}

//Imprimir en el dom en un <p>
function dom(texto) {  
    const paragraph = document.createElement("p");//Crea un parrafo
    paragraph.innerText = texto;//Le añade el valor de texto que aun no esta definido
    document.body.appendChild(paragraph);//Agrega al body del html
}