function numeroaleatorio(){
    return Math.floor(Math.random() * 1000) + 1;
}
function generarAleatorio(){
   // declarar e inicializar arreglo
   let numeros = [];
   //obtener valor en input 
   let valor = document.getElementById("cantidad").value;
   let numero = parseInt(valor);

    //validar que sea número entre 1 y 1000
    if(isNaN(numero) || numero < 5  || numero >20){
        console.log("Ingrese un número válido entre 5 y 20");
        return;
    }
    //for
    for(let i = 0; i < numero; i++){
    console.log("Iteracion: " + i);

    //número aleatorio
    let aleatorio = numeroaleatorio();
    
    //guardar en arreglo 
    numeros.push(aleatorio);
    }
    mostrarResultados(numeros);

    //mostrar resulatdo
    console.log("arreglo generado: ", numeros);
    
}
 function mostrarResultados(arregloNumeros){
    let contenido = "<table border=`1`>";
    contenido += "<tr><th>#</th> <th>Número</th></td>";

    for(let i =0; i < arregloNumeros.length; i++){
        contenido += "<tr>";
        contenido += "<td>" + i + "</td>";
        contenido += "<td>" + arregloNumeros[i] + "</td>";
        contenido += "</tr>";

    }
    contenido += "</table>";
    document.getElementById("resultado").innerHTML = contenido;


 }