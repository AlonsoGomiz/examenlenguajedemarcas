let saldo = 2000;

//esta funcion es la encargada de que cada vez que se use
//  la funcion de ingresar o retirar se apliquen los cambios a el saldo
function actualizarSaldo() {
    document.getElementById("saldo").innerText = saldo.toFixed(2);
}

//Esta funcion es la que nos perimite aumentar nuestro saldo y no tiene limite
//solo tiene una pequeña excepcion y es que por logica no podemos ingresar dinero negativo ni 0
function ingresar() {
    let cantidad = Number(document.getElementById("ingreso").value);

    if (cantidad <= 0) {
        alert("No se permiten valores negativos o cero");
        return;
    }

    saldo += cantidad;
    actualizarSaldo();
}

//Esta funcion es la que nos permite retirar el dinero de nuestro saldo
// y nos perimte retirar todo el dinero del saldo pero no mas del saldo que disponemos
// y obiamente tampoco podemos retirar dinero negativo o 0

function retirar() {
    let cantidad = Number(document.getElementById("retiro").value);

    if (cantidad <= 0) {
        alert("No se permiten valores negativos o cero");
        return;
    }

    if (cantidad > saldo) {
        alert("No puedes retirar más de tu saldo");
        return;
    }

    saldo -= cantidad;
    actualizarSaldo();
}
function confirmar(){
	const chk = document.getElementById("confirmar")
	if (!chk.checked){
		alert("debes aceptar las condiciones para usar las funciones)");
		return false;
	}
	return true;
}	

// Esta funcion e la que nos permite ver como nos iria 
// si invertimos ese dinero con los datos puestos en el enunciado del examen
// las excepciones aqui son que no podemos invertir mas del dinero de nuesro saldo o ni numeros negativos y tampoco 0

function invertir() {
    let cantidad = Number(document.getElementById("invertir").value);
    let caja = document.getElementById("resultado");


    caja.innerHTML = "";

    if (cantidad <= 0) {
        alert("No se permiten valores negativos o cero.");
        return
    }

    if (cantidad > saldo) {
        alert("No puedes invertir más de tu saldo");
        return;
    }
//Estos son los interese dados en el enunciado del examen segun las cantidades
    let interes = 0;

    if (cantidad < 1000) {
        interes = 0.01;
    } else if (cantidad <= 5000) {
        interes = 0.025;
    }

    let total = cantidad;

    caja.innerHTML += "<p>Invirtiendo " + cantidad.toFixed(2) + " €</p>";

    for (let mes = 1; mes <= 12; mes++) {
        total += total * interes;
        caja.innerHTML += " Mes " + mes + ": " + total.toFixed(2);
		}
	}
