async function imc() {
    const peso = parseFloat(document.getElementById("peso").value);
    const altezza = parseFloat(document.getElementById("altezza").value);

    if (!peso || !altezza) {
        return alert("Scrivi il peso e altezza");
    }

    try {
        const response = await fetch(`/imc?peso=${peso}&altezza=${altezza}`);
        const data = await response.json();
        const risultato = data.imc.toFixed(2);
        const categoria = data.categoria;
        document.getElementById("Risultato").innerHTML =
            "IMC: " + risultato + "<br>" + categoria;
    } catch (error) {
        alert("Errore nel calcolo dell'IMC");
    }
}

document.getElementById('btn-IMC').addEventListener('click', imc);