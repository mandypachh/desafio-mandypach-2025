const CAES = {
  Rex: ['RATO', 'BOLA'],
  Bola: ['CAIXA', 'NOVELO'],
  Bebe: ['LASER', 'RATO', 'BOLA']
}

const GATOS = {
  Mimi: ['BOLA', 'LASER'],
  Fofo: ['BOLA', 'RATO', 'LASER'],
  Zero: ['RATO', 'BOLA']
}

const JABUTI = {
  Loco: ['SKATE', 'RATO']
}

function normalizarString(str) {
  // Separar o texto por virugula
  // Retirar espaços em branco
  return str.split(',').map(str => str.trim());
}

function verificarBrinquedos(brinquedos, brinquedosAnimal) {
  let brinquedosIds = 0;
  for (const brinquedo of brinquedos) {
    if (brinquedosIds < brinquedosAnimal.length && brinquedo === brinquedosAnimal[brinquedosIds]) {
      brinquedosIds++;
    }
  }
  return brinquedosIds === brinquedosAnimal.length;
}

class AbrigoAnimais {

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const listaBrinquedosPessoa1 = normalizarString(brinquedosPessoa1);
    const listaBriquendosPessoa2 = normalizarString(brinquedosPessoa2);
    const listOrdemAnimais = normalizarString(ordemAnimais);

    // Verificando se o animal é valido
    for (const animal of listOrdemAnimais) {
      const nomesCaes = Object.keys(CAES);
      const nomesGatos = Object.keys(GATOS);
      const nomesJabutis = Object.keys(JABUTI);

      // Se nome do animal é uma chave entao continua para o prox
      if (nomesCaes.includes(animal) || nomesGatos.includes(animal) || nomesJabutis.includes(animal)) {
        continue
      }

      // Se nao estiver em nenhuma lista, retorna erro
      return { erro: 'Animal inválido' }
    }

    let pessoa1PodeAdotar = false;
    let pessoa2PodeAdotar = false;
    const animaisAdotados = {};
    for (const animal of listOrdemAnimais) {
      const brinquedosAnimal = CAES[animal] || GATOS[animal] || JABUTI[animal];
      pessoa1PodeAdotar = verificarBrinquedos(listaBrinquedosPessoa1, brinquedosAnimal)
      pessoa2PodeAdotar = verificarBrinquedos(listaBriquendosPessoa2, brinquedosAnimal)

      if (pessoa1PodeAdotar && pessoa2PodeAdotar) {
        animaisAdotados[animal] = "abrigo";
      } else if (pessoa1PodeAdotar) {
        animaisAdotados[animal] = "pessoa 1"
      } else if (pessoa2PodeAdotar) {
        animaisAdotados[animal] = "pessoa 2"
      } else {
        animaisAdotados[animal] = "abrigo";
      }
    }

    const lista = [];

    for (const animal of Object.keys(animaisAdotados).sort()) {
      lista.push(animal + " - " + animaisAdotados[animal])
    }

    return {
      lista: lista
    }
  }
}

export { AbrigoAnimais as AbrigoAnimais };
