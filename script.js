document.getElementById('startScan').addEventListener('click', () => {
    Quagga.init({
        inputStream: {
            name: "Live",
            type: "LiveStream",
            target: document.querySelector('#scanner'),
        },
        decoder: {
            readers: ["code_128_reader"]
        }
    }, err => {
        if (err) {
            console.error(err);
            return;
        }
        Quagga.start();
    });

    Quagga.onDetected(data => {
        const code = data.codeResult.code;
        Quagga.stop();
        generateCard(code);
    });
});

function generateCard(code) {
    const nom = document.getElementById('nom').value;
    const prenom = document.getElementById('prenom').value;
    const photoInput = document.getElementById('photo');
    const photoURL = photoInput.files[0] ? URL.createObjectURL(photoInput.files[0]) : 'assets/placeholder.jpg';

    document.getElementById('displayNom').textContent = nom;
    document.getElementById('displayPrenom').textContent = prenom;
    document.getElementById('userPhoto').src = photoURL;

    JsBarcode("#barcode", code, {
        format: "CODE128",
        displayValue: true,
        fontSize: 20,
        width: 3,
        height: 100
    });

    document.getElementById('card').classList.remove('hidden');
}