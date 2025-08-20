// IR A LA PAGINA OPENWEATHERMAP  https://openweathermap.org/ y obtener la API KEY
let urlBase = 'https://api.openweathermap.org/data/2.5/weather';
let api_key = '4149aaeff9a24f244230744cab7b9f7c';
let difKelvin = 273.15;  // esto es porque la API del clima regresa los valores en grados KELVIN

document.getElementById('botonBusqueda').addEventListener('click', () => {
    const ciudad = document.getElementById('ciudadEntrada').value.trim();   //TRIM ME AYUDA A LIMPIAR LOS ESPACIOS EN BLANCO EN UN TEXTO 
    const divDatosClima = document.getElementById('datosClima');
    divDatosClima.innerHTML = ''; // limpiar resultados previos

    if (!ciudad) {   //ESTO VALIDA QUE CIUDAD NO VENGA VACIA NULA O UNDEFINED
        divDatosClima.innerHTML = '<p style="color:red;">⚠️ Por favor ingresa una ciudad.</p>';
        return;
    }
    fetchDatosClima(ciudad);
});

function fetchDatosClima(ciudad) {
    fetch(`${urlBase}?q=${ciudad}&appid=${api_key}`)
        .then(data => data.json())
        .then(data => {
            if (data.cod === "404") {   //con esto se valida que la respuesta recibida del api no sea 404 que es que no encuentra el valor 
                mostrarError("⚠️ La ciudad ingresada no existe. Intenta nuevamente.");
            } else {
                mostrarDatosClima(data);
            }
        })
        .catch(() => {  // este error se muestra si no hay conexion con el servidor 
            mostrarError("⚠️ Error al conectar con el servidor. Intenta más tarde.");
        });
}

function mostrarDatosClima(data) {
    const divDatosClima = document.getElementById('datosClima');
    divDatosClima.innerHTML = '';

    const ciudadNombre = data.name;
    const paisNombre = data.sys.country;
    const temperatura = data.main.temp;
    const descripcion = data.weather[0].description;
    const humedad = data.main.humidity;
    const icono = data.weather[0].icon;

    const ciudadTitulo = document.createElement('h2');
    ciudadTitulo.textContent = `${ciudadNombre}, ${paisNombre}`;

    const tempInfo = document.createElement('p');
    tempInfo.textContent = `La temperatura es: ${Math.floor(temperatura - difKelvin)}°C`;

    const descriInfo = document.createElement('p');
    descriInfo.textContent = `La descripción meteorológica es: ${descripcion}`;

    const humedadInfo = document.createElement('p');
    humedadInfo.textContent = `La humedad en el ambiente es: ${humedad}%`;

    const iconoInfo = document.createElement('img');
    iconoInfo.src = `https://openweathermap.org/img/wn/${icono}@2x.png`

    divDatosClima.appendChild(ciudadTitulo);
    divDatosClima.appendChild(tempInfo);
    divDatosClima.appendChild(descriInfo);
    divDatosClima.appendChild(iconoInfo);
    divDatosClima.appendChild(humedadInfo);
}

function mostrarError(mensaje) {
    const divDatosClima = document.getElementById('datosClima');
    divDatosClima.innerHTML = `<p style="color:red;">${mensaje}</p>`;
}