let vetor=[];
console.log(vetor)

function adicionar() {
     let valor= getCampo();
     console.log(valor)
     addNoVetor(valor);
     console.log(vetor)
     limparCampo();
     setCursor();
   
    
}

function getCampo() {
   return document.getElementById("campo").value;

}

 function addNoVetor() {
  vetor[0] = getCampo()
 }

function limparCampo() {
   document.getElementById("campo").value = "";
}

function setCursor() {
   document.getElementById("campo").focus();
}