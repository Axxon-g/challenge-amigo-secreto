let amigos = [];

function agregarAmigo() {
  let input = document.getElementById("amigo");
  let nombre = input.value.trim();

  if (nombre === "") {
    alert("Por favor, escribe un nombre");
    return;
  }

  // Validar que solo tenga letras y espacios
  let soloLetras = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;

  if (!soloLetras.test(nombre)) {
    alert(
      "❌ El nombre no puede contener números ni caracteres especiales. Solo letras."
    );
    input.value = "";
    return;
  }

  amigos.push(nombre);
  input.value = "";
  mostrarLista();
}

function mostrarLista() {
  let lista = document.getElementById("listaAmigos");
  lista.innerHTML = "";

  for (let i = 0; i < amigos.length; i++) {
    let li = document.createElement("li");
    li.textContent = amigos[i];
    lista.appendChild(li);
  }
}

function sortearAmigo() {
  let resultado = document.getElementById("resultado");

  if (amigos.length === 0) {
    resultado.innerHTML = "<li>Agrega al menos un amigo antes de sortear</li>";
    return;
  }

  // Generar índice aleatorio
  let indice = Math.floor(Math.random() * amigos.length);
  let amigoSecreto = amigos[indice];

  // Mostrar resultado
  resultado.innerHTML = `<li>🎉 Tu amigo secreto es: <strong>${amigoSecreto}</strong></li>`;
}
