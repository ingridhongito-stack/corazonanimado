function formarCorazon() {
    let nombre = document.getElementById("nombre").value.trim();
    if (nombre === "") return alert("Escribe un nombre:)");

    localStorage.setItem("nombreCorazon", nombre);
    window.location.href = "corazonanimado.html";
}

document.getElementById("btn").addEventListener("click", formarCorazon);

document.getElementById("nombre").addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        formarCorazon();
    }
});


