let vetor=[];
console.log(vetor)

const CAMPO = "campo";

function adicionar() {
     let valor= getCampo();
     console.log(valor)
     addNoVetor(valor);
     console.log(vetor)
     limparCampo();
     setCursor();
     imprimirNatela();
    
}

function getCampo() {
   return document.getElementById(CAMPO).value;

}

 function addNoVetor() {
  vetor[0] = getCampo()
 }

function limparCampo() {
   document.getElementById(CAMPO).value = "";
}

function setCursor() {
   document.getElementById(CAMPO).focus();
}

function imprimirNatela() {

   const campo = document.getElementById("lista");
   console.log("================================");
   console.log("lista")
   console.log("===============================");


}