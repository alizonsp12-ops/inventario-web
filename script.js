function actualizarTabla() {
    let filas = document.querySelectorAll("#tabla tbody tr");

    filas.forEach(fila => {
        let stock = parseInt(fila.cells[2].innerText) || 0;
        let botoneras = parseInt(fila.cells[3].innerText) || 0;
        let controles = parseInt(fila.cells[4].innerText) || 0;

        let usadas = botoneras + controles;
        let actual = stock - usadas;

        fila.querySelector(".usadas").innerText = usadas;
        fila.querySelector(".actual").innerText = actual;
    });
}

document.addEventListener("input", actualizarTabla);

function agregarFila() {
    let tabla = document.querySelector("#tabla tbody");

    let nuevaFila = `
        <tr>
            <td contenteditable="true">CLAVE</td>
            <td contenteditable="true">Descripción</td>
            <td contenteditable="true">0</td>
            <td contenteditable="true">0</td>
            <td contenteditable="true">0</td>
            <td class="usadas">0</td>
            <td class="actual">0</td>
        </tr>
    `;

    tabla.innerHTML += nuevaFila;
}