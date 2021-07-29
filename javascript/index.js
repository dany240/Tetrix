import { Tetrix } from "./tetrix.js"

var us1 = "X";
var us2 = "O";
var tetrix = null;
var v = document.getElementsByTagName("input");
var cont1 = 0,
    cont2 = 0;
document.getElementById("J1-n").style.backgroundColor = "red";


function iniciar() {
    us1 = document.getElementById("jugador1").value;
    us2 = document.getElementById("jugador2").value;
    tetrix = new Tetrix(3, 3, us1, us2);
    for (let i = 0; i < v.length; i++) {
        if (v[i].type == "button") v[i].value = "";
    }
    document.getElementById("J1-n").innerText = us1;
    document.getElementById("J2-n").innerText = us2;
    document.getElementById("J1").innerText = 0;
    document.getElementById("J2").innerText = 0;
    document.getElementById("J1-data").innerText = "";
    document.getElementById("J2-data").innerText = "";

}

function datos_mostrar(x, y) {
    let j = "";
    let c = 0;
    if (tetrix.usuario_actual() == us2) {
        j = "J1";
        cont1++;
        c = cont1;
        document.getElementById("J2-n").style.backgroundColor = "red";
        document.getElementById("J1-n").style.backgroundColor = "white";

    } else {
        j = "J2";
        cont2++;
        c = cont2;
        document.getElementById("J2-n").style.backgroundColor = "white";
        document.getElementById("J1-n").style.backgroundColor = "red";
    }
    document.getElementById(j).innerText = c;
    document.getElementById(j + "-data").innerText = document.getElementById(j + "-data").innerText + "(" + x + "," + y + ")";
}

function validaciones(temp, valor, v) {
    if ((valor != us1 && valor != us2) && typeof(valor) != "boolean") {
        alert(valor);
    }
    if (valor === false || valor == "Empate") {
        temp.value = tetrix.usuario_actual();
        tetrix.orden_usuario();
        datos_mostrar(v[0], v[1]);
    }
    if (valor == us1 || valor == us2) {
        temp.value = tetrix.usuario_actual();
        alert("Gano el usuario :" + tetrix.usuario_actual())
        datos_mostrar(v[0], v[1]);
        tetrix = null;
    }
    if (valor == us1 || valor == us2 || valor == "Empate") {
        document.getElementById("res").innerText = "El resultado fue para" + valor;
    }
    console.log(valor);
}

//boton de inicio
document.getElementById("iniciar").addEventListener("click", function() {
    iniciar();
});

//boton seleccion x,y
document.getElementById("aceptar").addEventListener("click", function() {
    if (tetrix != null) {
        var x = document.getElementById("x").value;
        var y = document.getElementById("y").value;
        let v = [x, y];
        var valor = tetrix.insertar_array(v[0], v[1]);
        validaciones(document.getElementById(x + "" + y), valor, v);

    }

});

//botones matrix

for (let i = 0; i < v.length; i++) {
    v[i].addEventListener("click", function() {
        if (tetrix != null && this.type == "button") {
            let v = this.getAttribute("celda").match("[0-9]").input.split("");
            var valor = tetrix.insertar_array(v[0], v[1]);
            validaciones(this, valor, v);
        }

    });

}