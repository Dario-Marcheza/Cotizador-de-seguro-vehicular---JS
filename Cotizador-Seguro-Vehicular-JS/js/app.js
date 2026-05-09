//Constructores
function Seguro(marca, year, tipoSeguro, valor) {
  this.marca = marca;
  this.year = year;
  this.tipoSeguro = tipoSeguro;
  this.valor = valor;
}
//Realiza la cotización con los datos
Seguro.prototype.cotizarSeguro = function () {
  /*
    1 = Americano incrementa el valor en 1.15
    2 = Asiatico incrementa el valor en 1.05
    3 = Europeo incrementa el valor en 1.35
    */
  let cantidad;
  const base = this.valor;
  switch (this.marca) {
    case "1":
      cantidad = base * 1.15;
      break;
    case "2":
      cantidad = base * 1.05;
      break;
    case "3":
      cantidad = base * 1.35;
      break;

    default:
      break;
  }

  //Leer el año
  const diferencia = new Date().getFullYear() - (this.year);
  //Cada año que la diferencia es mayor a compacion del año actual, el costo va a reducirse un 3% el valor del seguro
  cantidad -= ((diferencia * 3) * cantidad)/100;

  /*
    Si el seguro es basico se multiplica por un 30% más
    Si el seguro es completo se multiplica por un 50% más
  */

    if(this.tipoSeguro === "basico") {
      cantidad *= 1.30;
    } else if(this.tipoSeguro === "completo") {
      cantidad *= 1.50;
    }

    return cantidad;
};

function UI() {}

//Llena las opciones de los años
UI.prototype.llenarYears = () => {
  const max = new Date().getFullYear(),
    min = max - 20;

  const selectYear = document.querySelector("#year");

  for (let i = max; i > min; i--) {
    let option = document.createElement("option");
    option.value = i;
    option.textContent = i;
    selectYear.appendChild(option);
  }
};

//Muestra alertas en pantalla
UI.prototype.mostrarMensaje = (mensaje, tipo) => {
  const div = document.createElement("div");
  div.classList.add("mensaje", "mt-10");
  div.textContent = mensaje;

  if (tipo === "error") {
    div.classList.add("error");
  } else {
    div.classList.add("correcto");
  }

  //Insertar en el html
  const formulario = document.querySelector("#cotizar-seguro");
  formulario.insertBefore(div, document.querySelector("#resultado"));

  setTimeout(() => {
    div.remove();
  }, 3000);
};

UI.prototype.mostrarResultado = (seguro, total) => {
    const { marca, year, valor, tipoSeguro } = seguro;

    let textoMarca;

    switch(marca) {
        case '1':
            textoMarca = 'Americano';
            break;
        case '2':
            textoMarca = 'Asiatico';
            break;
        case '3':
            textoMarca = 'Europeo';
            break;
        default:
            break;
    }
    const div = document.createElement('div');
    div.classList.add('mt-10');

    div.innerHTML = `
    <p class="header">Tu resumen:</p>
    <p class="font-bold">Marca: <span class="font-normal">${textoMarca}</span></p>
    <p class="font-bold">Año: <span class="font-normal">${year}</span></p>
    <p class="font-bold">Valor: <span class="font-normal">$${valor}</span></p>
    <p class="font-bold">Tipo de seguro: <span class="font-normal capitalize">${tipoSeguro}</span></p>
    <p class="font-bold">Total a pagar: <span class="font-normal">$${total.toFixed(2)}</span></p>    
    `

    const resultadoDiv = document.querySelector('#resultado');
    

    //Mostrar el spinner
    const spinner = document.querySelector('#cargando');
    spinner.style.display = 'block';
    
    setTimeout(() => {
    spinner.style.display = 'none';
    resultadoDiv.appendChild(div);
  }, 3000);
}

//Instancia UI
const ui = new UI();

document.addEventListener("DOMContentLoaded", () => {
  ui.llenarYears(); //Llena el select con los años
});

eventListeners();
function eventListeners() {
  const formulario = document.querySelector("#cotizar-seguro");
  formulario.addEventListener("submit", cotizarSeguro);
}

function cotizarSeguro(e) {
  e.preventDefault();

  //Leer la marca seleccionada
  const marca = document.querySelector("#marca").value;
  //Leer el año seleccionado
  const year = document.querySelector("#year").value;
  //Leer el tipo de cobertura
  const tipo = document.querySelector('input[name="tipo"]:checked').value;
  //Leer el valor del vehiculo
  const valor = document.querySelector("#valor").value;

  if (marca === "" || year === "" || tipo === "" || valor === "") {
    ui.mostrarMensaje("Todos los campos son obligatorios", "error");
    return;
  }

  //Nueva validación: verificar si el valor no es numérico
  if (isNaN(parseFloat(valor)) || parseFloat(valor) <= 0) {
    ui.mostrarMensaje("El valor debe ser un número válido y mayor a cero", "error");
    return;
  }

  ui.mostrarMensaje("Cotizando....", "correcto");

  //Ocultar las cotizaciones previas
  const resultados = document.querySelector('#resultado div')
  if (resultados !== null) {
    resultados.remove();
  }

  //Instanciar el seguro
  const seguro = new Seguro(marca, year, tipo, valor);
  const total = seguro.cotizarSeguro();
  //Utilizar el prototype que va a cotizar
  ui.mostrarResultado(seguro, total);
}
