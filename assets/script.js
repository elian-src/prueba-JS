document.getElementById("btn").onclick = function() {
    let nombre = document.getElementById("nombre").value;
    let añoNacimiento = parseInt(document.getElementById("añoNacimiento").value);
    if(!nombre || isNaN(añoNacimiento)) {
        alert("Por favor, ingrese un nombre válido y un año de nacimiento numérico.");
        return;
    }
    
    if(añoNacimiento > 2025 || añoNacimiento < 1900) {
        alert("Por favor, ingrese un año de nacimiento válido entre 1900 y 2025.");
        return;
        
    }
    else {
        let 神のお恵みがありますように = 2025 - añoNacimiento;
        alert("Hola " + nombre + ", tienes " + 神のお恵みがありますように + " años.");
    }
    
}


