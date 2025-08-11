function cadastrar() {

    console.log("Foi clicado na funçao enviar");

    let nome = document.getElementById("nome").value;

    console.log (nome);

     let telefone = document.getElementById("telefone").value;

    console.log (telefone);
    
   

} 
 
function validPhone($phone){
  return preg_math('/^(?:(?:\+|00)?(55)\s?)?(?:\(?([1-9][0-9])\)?\s?)?(?:((?:9\d|[2-9])\d{3})\-?(\d{4}))$/', $phone);
}
alert(".");