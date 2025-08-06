// const inputCep = document.querySelector("#cep");
// const btnBuscar = document.querySelector("#buscar");
// const pEndereco = document.querySelector("#endereco");

// function buscarCep() {
//   const cep = inputCep.value;
//   const url = `https:viacep.com.br/ws/${cep}/json/`;

//   pEndereco.textContent = "Buscando....";

//   fetch(url)
//     .then((response) => response.json())
//     .then((dadosDoCep) => {
//       pEndereco.textContent = `
//   ${dadosDoCep.logradouro},
//   ${dadosDoCep.bairro},
//   ${dadosDoCep.localidade},
//   ${dadosDoCep.uf}`;
//     })
//     .catch((erro) => {
//       pEndereco.textContent = "Cep não encontrado.";
//     });
// }
// btnBuscar.addEventListener("click", buscarCep);
const inputCep = document.querySelector("#cep");
const btnBuscar = document.querySelector("#buscar");
const pEndereco = document.querySelector("#endereco");

async function buscarCep() {
  const cep = inputCep.value; // Correção aqui
  const url = `https://viacep.com.br/ws/${cep}/json/`; // Adicionado "//" faltando no protocolo
  pEndereco.textContent = "Buscando.........";

  try {
    const response = await fetch(url);
    const dadosDoCep = await response.json();

    pEndereco.textContent = `${dadosDoCep.logradouro},
      ${dadosDoCep.bairro}, 
      ${dadosDoCep.localidade}, 
      ${dadosDoCep.uf}`;
  } catch (error) {
    pEndereco.textContent = "Cep não encontrado ou erro na busca.";
  }
}

// Adicione um event listener se ainda não tiver feito
btnBuscar.addEventListener("click", buscarCep);
