let vetor=[];
console.log(vetor)

function adicionar() {
     let valor= getCampo();
     console.log(valor)
     addNoVetor(valor);
     console.log(vetor)
   
    
}

function getCampo() {
   return document.getElementById("campo").value;

}

 function addNoVetor() {
  vetor[0] = document.getElementById("campo").value;
 }

function