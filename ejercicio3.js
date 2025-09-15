const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Ingresa una fecha en formato YYYY-MM-DD: ", (fecha) => {
  let partes = fecha.split("-");
  if (partes.length !== 3) {
    console.log("Formato invalido. Use YYYY-MM-DD");
    rl.close();
    return;
  }

  let año = parseInt(partes[0]);
  let mes = parseInt(partes[1]);
  let dia = parseInt(partes[2]);

  if (mes < 1 || mes > 12) {
    console.log("Mes invalido");
    rl.close();
    return;
  }

  let diasMes = new Date(año, mes, 0).getDate();
  if (dia < 1 || dia > diasMes) {
    console.log("⚠️ Dia invalido");
    rl.close();
    return;
  }

  console.log("FECHA VALIDA");
  console.log("Timestamp:", Date.parse(fecha));
  rl.close();
});
