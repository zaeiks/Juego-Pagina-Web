// ==========================
// VARIABLES DEL JOGO BONITO
// ==========================

let nivel = 1;
let tiempo = 0;
let puntaje = 0;
let jugando = true;
let secuencia = [];

let respuestaJugador = [];
let intervaloTiempo;
let colores = [
    "rojo",
    "azul",
    "verde",
    "amarillo",
    "morado",
    "naranja",
    "rosa",
    "cafe",
    "gris",
    "negro",
    ];


   
// Dividir las pantallas 
// Cada uno es una pantalla aparte y es como decirle a HTML; Guarda estas partes del HTML para poder modificarlas
const botonIniciar = document.getElementById("btnIniciar");

const menuPrincipal = document.getElementById("menuPrincipal");
const pantallaJuego = document.getElementById("pantallaJuego");
const pantallaFinal = document.getElementById("pantallaFinal");

const ranking = document.getElementById("ranking");
const botonesColores = document.querySelectorAll("#tablero button");
const btnGuardar = document.getElementById("guardarPuntaje");
botonIniciar.addEventListener("click", iniciarJuego);
    btnGuardar.addEventListener("click", guardarPuntaje);

botonesColores.forEach(function(boton){
    boton.addEventListener("click", clicColor);
    });

function clicColor(evento){
    let color = evento.target.id;
   respuestaJugador.push(color);
    console.log("jugador:", respuestaJugador);
    let posicion = respuestaJugador.length - 1;
    if(respuestaJugador[posicion] === secuencia[posicion]){ 
        console.log("Correcto");
    if(respuestaJugador.length === secuencia.length){
        siguienteNivel();
        }
     }else{

console.log("perdiste");
terminarJuego();

    }
    }

// Modificar la funcion (iniciarJuego)

function iniciarJuego(){

    console.log("El juego ha iniciado");

    jugando = true; 
    nivel = 1;
    puntaje = 0;
    tiempo = 0;

    menuPrincipal.style.display = "none";

    pantallaJuego.style.display = "block";

    pantallaFinal.style.display = "none";

    ranking.style.display = "none";

    agregarColor();
    mostrarSecuencia();
    iniciarCronometro();
    
    }

    //syle.display: Cada elemnto de HTML tiene un estilo
    // si escribo: menuPincipal.style.display = "none";
    // oculta el menu
    //pantallaJuego.style.display = "block";
    //muestra la pantalla del juego


    function agregarColor() {

        let numeroAleatorio = Math.floor(Math.random() * colores.length);
        let colorElegido = colores[numeroAleatorio];
        secuencia.push(colorElegido);

        console.log(secuencia);

        }

    function mostrarSecuencia() {

        let tiempo = 0;
        for(let i =0; i < secuencia.length; i++){

            let color = secuencia[i];

            let boton = document.getElementById(color);

            setTimeout(function(){

                boton.style.opacity = "0.3";

                setTimeout(function(){

                    boton.style.opacity = "1";



                },400);

                },tiempo);

                tiempo += 700;
        
          
          }

          }

          //let color = secuencia[0]; 
          //toma el primer color de arreglo si el arreglo es verde, entonces. color = "verde";  
          // esta linea: let boton = document.getElementById(color);
          // lo mismo que escribir = document.getElementById("verde");
          // como el boton en mi HTML tiene: <button id="verde"></button> 
          // JavaScript encuentra ese botón 


          //esta linea: boton.style.opacity = "0,3";
          //hace que el botón se vea mas claro durante un momento 

          //setTimeout(...)
          //significa: espera un tiempo antes de ejecutar el codigo en ese caso espera : 600 milisegundos
          // y luego vuelve el botón a la normalidad 
          
        function siguienteNivel(){
            nivel++;
            puntaje += 100;

            document.getElementById("nivel").textContent = nivel;

            respuestaJugador = [];

            agregarColor();

            mostrarSecuencia();

        }

        function iniciarCronometro(){

            intervaloTiempo = setInterval(function(){

                tiempo++;

                document.getElementById("cronometro").textContent = tiempo;

                },1000);

                }

                function terminarJuego(){

                    console.log("Entro a terminarJuego");

                    jugando = false;

                    clearInterval(intervaloTiempo);

                    pantallaJuego.style.display = "none";

                    pantallaFinal.style.display = "block";

                    document.getElementById("puntajeFinal").textContent = puntaje;

                    }

                    function guardarPuntaje(){

                        let nombre = document.getElementById("nombreJugador").value;
                         
                        let jugador = {

                            nombre: nombre,

                            puntaje: puntaje

                            };

                            let listaRanking = JSON.parse(localStorage.getItem("ranking")) || [];
                            
                            
                        listaRanking.push(jugador);
                          
                        listaRanking.sort(function(a,b){

                            return b.puntaje - a.puntaje;

                        });

               listaRanking = listaRanking.slice(0,10);
                
                localStorage.setItem("ranking", JSON.stringify(listaRanking));

                console.log(listaRanking);
                
                mostrarRanking();

                pantallaFinal.style.display = "none";

                ranking.style.display = "block";

                }

               function mostrarRanking(){

    let listaRanking = JSON.parse(localStorage.getItem("ranking")) || [];

    let tabla = document.getElementById("tablaRanking");

    console.log("Tabla:", tabla);

    tabla.innerHTML = "";

    listaRanking.forEach(function(jugador, indice){

        let fila = `
        <tr>
            <td>${indice + 1}</td>
            <td>${jugador.nombre}</td>
            <td>${jugador.puntaje}</td>
        </tr>
        `;

        tabla.innerHTML += fila;

    });

}

        




            
















          



        



    
    