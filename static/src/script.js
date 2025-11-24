const listaCompras = document.querySelector('#lista-compras')
let lista= ["Manzana","Brocoli","Leche","Brocoli","Fresa"]




function genList(lista){
    let li = "" 
    for (let obj of lista) 
    {
        
        li += `<li>${obj}</li>
        
        `
    }
        

    listaCompras.innerHTML = li
    listaCompras.innerText = li // 
}
function iniciarApp() // lista (parametro de función)= lista (argumento que por defecto está despues del igual)
{
    // genList(lista)
    let lista2= lista.filter(obj=>obj ==="Brocoli")
    console.log(lista2)
    let li = ""
    lista2.forEach((obj,i)=>{
        li += ` <li>${i}. ${obj}</li> 
        `
        
    })
    listaCompras.innerHTML =li
    console.log(listaCompras.textContent)
    console.log(listaCompras.innerHTML)
    console.log(listaCompras.innerText)
}





window.addEventListener('load', iniciarApp

)