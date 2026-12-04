const mostrarEdad = (anioNacimiento:string)=>{
    const regex = /^(?<anio>\d{4})-(?<mes>\d{2})-(?<dia>\d{2})$/;
    const match = "2026-12-03".match(regex);

    if (match?.groups) {
    const { anio, mes, dia } = match.groups;
    
    const cumpleanios = new Date(Number(anio), Number(mes)-1, Number(dia));
    const fechaActual = new Date;

    const edad = fechaActual.getFullYear() - cumpleanios.getFullYear();
    console.log(`Tu edad es: ${edad}`);

    }
    
}

mostrarEdad("1998-10-15");