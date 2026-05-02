const URL_API = "https://script.google.com/macros/s/AKfycbzbkrN-MQE1cKolstgxpMAPMF_twGGjLNAPk6wAs7mnFQ5axAVFTraid0ImXnEXRk_-/exec"; 
let base64Foto = "";

document.getElementById('preview-container').onclick = () => document.getElementById('foto').click();

document.getElementById('foto').onchange = function(e) {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onload = function() {
        document.getElementById('preview-container').innerHTML = `<img src="${reader.result}">`;
        base64Foto = reader.result.split(',')[1];
        gsap.from("#preview-container img", { scale: 0.5, duration: 0.5, ease: "back.out" });
    };
    reader.readAsDataURL(file);
};

document.getElementById('formVenda').onsubmit = function(e) {
    e.preventDefault();
    const btn = document.getElementById('btnEnviar');
    btn.innerText = "Sincronizando com Planilha...";
    btn.disabled = true;

    const dados = {
        educador: "Riva", // Aqui pode implementar login
        educando: document.getElementById('educando').value,
        curso: document.getElementById('curso').value,
        periodo: document.getElementById('periodo').value,
        kitNum: document.getElementById('kitNum').value,
        quantidade: document.getElementById('quantidade').value,
        pagamento: document.getElementById('pagamento').value,
        base64: base64Foto
    };

    fetch(URL_API, {
        method: 'POST',
        mode: 'no-cors', 
        body: JSON.stringify(dados)
    }).then(() => {
        alert("Lançamento enviado! O ADM fará a conferência financeira.");
        location.reload();
    }).catch(err => {
        alert("Erro de conexão.");
        btn.disabled = false;
        btn.innerText = "Registrar e Enviar";
    });
};