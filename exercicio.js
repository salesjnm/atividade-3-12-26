// Tarefa 1.1: Implementação da Função Curried
const calculaImposto = (taxa) => {
  return (valor) => {
    return valor + (valor * taxa);
  };    
};

const impostoICMS = calculaImposto(0.18);
const impostoIPI = calculaImposto(0.05);

console.log(`Valor com ICMS: ${impostoICMS(100)}`); //Esperado: 118
console.log(`Valor com IPI: ${impostoIPI(100)}`); //Esperado: 105
/* Tarefa 1.2: Vantagem do Currying
* A vantagem do currying é que ele permite criar funções mais específicas a partir de funções mais genéricas. 
* No exemplo acima, podemos criar funções específicas para calcular o imposto ICMS e IPI, sem precisar passar a taxa toda vez que quisermos calcular o imposto sobre um valor. 
* Isso torna o código mais legível e reutilizável, além de facilitar a manutenção, pois se a taxa mudar, só precisamos alterar em um único lugar.*/

//Tarefa 2.1: Implementação da Função Currying pipe

// Tarefa 2.1
const pipe = (...fns) => (x) => 
  fns.reduce((acc, fn) => fn(acc), x);

const toUpperCase = (str) => str.toUpperCase();
const removeSpaces = (str) => str.replace(/\s/g, '');
const addExclamation = (str) => `${str}!`;

const processaString = pipe(
  toUpperCase,
  removeSpaces,
  addExclamation
);

console.log(processaString("programacao funcional")); // Esperado: "PROGRAMACAOFUNCIONAL!"

//Tarefa 3.1
// Tarefa 3.1 e 3.2
const multiplicaPor = (n) => (x) => x * n;
const somaCom = (n) => (x) => x + n;

const calcular = pipe(
  multiplicaPor(2),
  somaCom(5),
  multiplicaPor(3)
);

console.log(calcular(10)); // Esperado: (10 * 2 + 5) * 3 = 75