const pantalla = document.querySelector(".pantalla");
const botones = document.querySelectorAll(".bnt");


botones.forEach (boton =>{
    boton.addEventListener("click", () => {
        if (pantalla.textContent.length > 10) {
        pantalla.style.fontSize = "1.5rem";
            } else {
        pantalla.style.fontSize = "2rem";
            }

        const botonApretado = boton.textContent;

        if (boton.id === "C"){
            pantalla.textContent= "0";
            return;
        }
        if (boton.id === "0"){
            pantalla.textContent= "0";
            return;
        }
        if (boton.id === "Borrar"){
            if (pantalla.textContent.lengt === 1 || pantalla.textContent === "Error"){
                pantalla.textContent="0";

            } else{
                pantalla.textContent= pantalla.textContent.slice(0,-1);

            } return;

        }
        if (boton.id === "Igual") {
    try {
        const resultado = eval(pantalla.textContent);
        
        if (resultado === Infinity || resultado === -Infinity || isNaN(resultado)) {
            pantalla.textContent = "Error";
        } else {
            pantalla.textContent = resultado;
        }
    } catch {
        pantalla.textContent = "Error";
    }
    return;
}

        if(pantalla.textContent === "0" || pantalla.textContent === "Error"){
            pantalla.textContent = botonApretado;
        } else{
            pantalla.textContent+= botonApretado;
        }
        
    })
})
