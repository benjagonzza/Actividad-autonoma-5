document.getElementById("agregar").addEventListener("click", function () {

    let nombre = document.getElementById("nombre").value.trim();
    let nota = document.getElementById("nota").value;

    // 1. Validar campos vacíos
    if (nombre === "" || nota === "") {
        alert("Debe completar todos los campos");
        return;
    }

    // 2. Validar que sea número
    if (isNaN(nota)) {
        alert("La nota debe ser un número");
        return;
    }

    nota = parseFloat(nota);

    // 3. Validar rango 1 a 7
    if (nota < 1 || nota > 7) {
        alert("La nota debe estar entre 1 y 7");
        return;
    }

    // Crear fila
    let fila = document.createElement("tr");

    let c1 = document.createElement("td");
    c1.textContent = nombre;

    let c2 = document.createElement("td");
    c2.textContent = nota;

    let c3 = document.createElement("td");

    // 4. Estado
    if (nota >= 4) {
        c3.textContent = "Aprobado";
        c3.style.color = "green";
    } else {
        c3.textContent = "Reprobado";
        c3.style.color = "red";
    }

    fila.appendChild(c1);
    fila.appendChild(c2);
    fila.appendChild(c3);

    document.getElementById("tabla").appendChild(fila);

    // Limpiar campos
    document.getElementById("nombre").value = "";
    document.getElementById("nota").value = "";
});