const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

function formatearPrecio(monto, codigoMoneda) {
    const opciones = {
        style: 'currency',
        currency: codigoMoneda,
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    };
    
    try {
        const formateador = new Intl.NumberFormat(undefined, opciones);
        return formateador.format(monto);
    } catch (error) {
        return `Error: Codigo de moneda "${codigoMoneda}" no valido`;
    }
}

readline.question('Ingrese el monto: ', (monto) => {
    readline.question('Ingrese el codigo de moneda (USD, EUR, MXN): ', (moneda) => {
        const resultado = formatearPrecio(parseFloat(monto), moneda.toUpperCase());
        console.log('Precio formateado:', resultado);
        readline.close();
    });
});