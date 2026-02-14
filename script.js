async function searchCep() {
  const cepInput = document.getElementById("cep");
  const messageDiv = document.getElementById("message");
  const resultDiv = document.getElementById("result");
  const mapLink = document.getElementById("btnMap");

  const cepValue = cepInput.value.replace(/\D/g, "");

  messageDiv.classList.add("hidden");
  messageDiv.className = "message hidden"; 
  resultDiv.classList.add("hidden");
  mapLink.classList.add("hidden");
  
  if (cepValue === "") {
    showMessage("Por favor, digite um CEP.", "error");
    cepInput.focus();
    return;
  }

  if (cepValue.length !== 8) {
    showMessage("CEP inválido. O CEP deve conter 8 dígitos.", "error");
    return;
  }

  showMessage("Buscando informações...", "loading");

  try {
    const response = await fetch(`https://viacep.com.br/ws/${cepValue}/json/`);
    
    if (!response.ok) {
        throw new Error("Erro na conexão com o servidor.");
    }

    const data = await response.json();

    if (data.erro) {
      showMessage("CEP não encontrado na base de dados.", "error");
      return;
    }

    messageDiv.classList.add("hidden");
    
    document.getElementById("rua").innerText = data.logradouro || "Não informado";
    document.getElementById("bairro").innerText = data.bairro || "Não informado";
    document.getElementById("localidade").innerText = data.localidade;
    document.getElementById("estado").innerText = data.uf;

    const query = `${data.logradouro}, ${data.bairro}, ${data.localidade} - ${data.uf}`;

    mapLink.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
    mapLink.classList.remove("hidden");


    resultDiv.classList.remove("hidden");
    resultDiv.classList.add("fade-in");

  } catch (error) {
    console.error(error);
    showMessage("Erro ao buscar CEP. Verifique sua conexão.", "error");
  }
}

function clearData() {
  document.getElementById("cep").value = "";
  document.getElementById("message").classList.add("hidden");
  document.getElementById("result").classList.add("hidden");
  document.getElementById("cep").focus();
}

function showMessage(msg, type) {
  const messageDiv = document.getElementById("message");
  messageDiv.innerHTML = msg;
  messageDiv.className = "message show";
  
  if (type === "error") {
    messageDiv.classList.add("error");
    const input = document.getElementById("cep");
    input.classList.add("shake");
    setTimeout(() => input.classList.remove("shake"), 500);
  } else if (type === "loading") {
    messageDiv.classList.add("loading");
    messageDiv.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> ${msg}`;
  }
}

document.getElementById("cep").addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    searchCep();
  }
});