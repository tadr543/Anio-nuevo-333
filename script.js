const notas = [
  "Holi amor :333 Primero que nada como estas mi niña :3333.",
  "Quiero decirte que te amo demaciado,eres lo mejor que me a pasado en mi vida aun que llevemos poquito tiempo de novios,quiero decirte que te amo mucho te extraño demaciado siempre estoy pensando en ti,quiero volver a estar contigo quiero abrazarte,besarte,quiero volver a estar contigo otra vez.",
  "Cuando te vea te voy a besuquear cuando te vea cuando te vuelva a ver te voy a abrazar y voy a compensar todos estos dia que no nos hemos visto :333."
];

const objetivo = new Date(2027, 0, 1, 0, 0, 0).getTime();

const urlFoto = "";

const fotoWrap = document.getElementById("fotoWrap");
const fotoImg = document.getElementById("fotoImg");
if (urlFoto.trim() !== "") {
  fotoImg.src = urlFoto.trim();
  fotoWrap.classList.add("activa");
}

const btnNota = document.getElementById("btnNota");
const mensajeEl = document.getElementById("mensaje");
let indice = 0;

btnNota.addEventListener("click", () => {
  mensajeEl.textContent = notas[indice];
  indice = (indice + 1) % notas.length;
});

function actualizarContador() {
  const ahora = Date.now();
  const diff = objetivo - ahora;

  if (diff <= 0) {
    document.getElementById("dias").textContent = "00";
    document.getElementById("horas").textContent = "00";
    document.getElementById("minutos").textContent = "00";
    document.getElementById("segundos").textContent = "00";
    mensajeEl.textContent = "¡Ya es Año Nuevo! Te quiero muchísimo.";
    return;
  }

  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const m = Math.floor((diff / (1000 * 60)) % 60);
  const s = Math.floor((diff / 1000) % 60);

  document.getElementById("dias").textContent = String(d).padStart(2, "0");
  document.getElementById("horas").textContent = String(h).padStart(2, "0");
  document.getElementById("minutos").textContent = String(m).padStart(2, "0");
  document.getElementById("segundos").textContent = String(s).padStart(2, "0");
}

actualizarContador();
setInterval(actualizarContador, 1000);