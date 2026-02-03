let saldo = localStorage.getItem("saldo");
let historial = JSON.parse(localStorage.getItem("historial"));

if (saldo === null) saldo = 1000;
if (historial === null) historial = [];

function login() {
    let user = document.getElementById("user").value;
    let pass = document.getElementById("pass").value;

    if (user === "" || pass === "") {
        document.getElementById("mensaje").innerText = "Completa los campos";
    } else {
        window.location.href = "menu.html";
    }
}

function depositar() {
    let monto = parseFloat(document.getElementById("monto").value);

    if (isNaN(monto) || monto <= 0) {
        document.getElementById("mensaje").innerText = "Monto inválido";
        return;
    }

    saldo = parseFloat(saldo) + monto;
    historial.push("Depósito: $" + monto);

    localStorage.setItem("saldo", saldo);
    localStorage.setItem("historial", JSON.stringify(historial));

    document.getElementById("mensaje").innerText = "Depósito exitoso";
}

function enviar() {
    let destino = document.getElementById("destino").value;
    let monto = parseFloat(document.getElementById("monto").value);

    if (destino === "" || isNaN(monto) || monto <= 0) {
        document.getElementById("mensaje").innerText = "Datos inválidos";
        return;
    }

    if (monto > saldo) {
        document.getElementById("mensaje").innerText = "Saldo insuficiente";
        return;
    }

    saldo -= monto;
    historial.push("Envío a " + destino + ": $" + monto);

    localStorage.setItem("saldo", saldo);
    localStorage.setItem("historial", JSON.stringify(historial));

    document.getElementById("mensaje").innerText = "Envío exitoso";
}

function mostrarHistorial() {
    let lista = document.getElementById("lista");
    lista.innerHTML = "";

    for (let i = 0; i < historial.length; i++) {
        let li = document.createElement("li");
        li.className = "list-group-item";
        li.innerText = historial[i];
        lista.appendChild(li);
    }
}