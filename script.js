alert("Hola mundillo soy Herrera");

let persona;



//para poder cargar información desde un servidor externo(backend) se usa un fetch

async function cargadita(){
    var response = await fetch("http://localhost:3000") 

    var objeto= await response.json()
    console.log(objeto)
}
cargadita()