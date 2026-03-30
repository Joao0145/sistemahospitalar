// Firebase config (VOCÊ VAI SUBSTITUIR)
const firebaseConfig = {
    apiKey: "AIzaSyA7fa-hZWWwQtEoM6ZMPNYsYYUvj8Hmf1Q",
    authDomain: "sistema-hospitalar-37936.firebaseapp.com",
    projectId: "sistema-hospitalar-37936",
    storageBucket: "sistema-hospitalar-37936.firebasestorage.app",
    messagingSenderId: "1049511250951",
    appId: "1:1049511250951:web:ee0f6dafedb822f5df6ea2",
    measurementId: "G-83XSPYYPXS"
  };

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// Trocar abas
function mostrarAba(id) {
  document.querySelectorAll("section").forEach(sec => sec.style.display = "none");
  document.getElementById(id).style.display = "block";
}

// Cadastrar paciente
function cadastrar() {
  db.collection("pacientes").add({
    nome: document.getElementById("nome").value,
    cpf: document.getElementById("cpf").value,
    rg: document.getElementById("rg").value,
    nascimento: document.getElementById("nascimento").value,
    cep: document.getElementById("cep").value
  })
  .then(() => alert("Paciente cadastrado!"));
}

// Agendar consulta
function agendar() {
  db.collection("agendamentos").add({
    medico: document.getElementById("medico").value,
    data: document.getElementById("data").value,
    hora: document.getElementById("hora").value
  })
  .then(() => alert("Consulta agendada!"));
}