const contenedor1 = document.getElementById("pventa");
const contenedor2 = document.getElementById("palquiler"); 

function renderPropiedades(lista, divmuesta) {
      lista.forEach(p => {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
        <img src="${p.imagen}" alt="${p.nombre}">
        <div class="card-body">
            <h3>${p.nombre}</h3>
            <p><strong>Ubicación:</strong> ${p.ubicacion}</p>
            <p><strong>Habitaciones:</strong> ${p.habitaciones}</p>
            <p>${p.descripcion}</p>
            <p class="precio">Arriendo: $${p.costo.toLocaleString("es-CL")}</p>
            <div class="etiquetas">
            <span class="${p.smoke ? 'ok' : 'no'}">${p.smoke ? '<i class="fas fa-smoking"></i>  Fumadores Permitidos' : '<i class="fas fa-smoking-ban"></i>  No Fumar'}</span>
            <span class="${p.pets ? 'ok' : 'no'}">${p.pets ? '<i class="fas fa-paw"></i>  Mascotas Permitidas' : '<i class="fa-solid fa-ban"></i>  No Mascotas'}</span>
            </div>
        </div>
        `;

        divmuesta.appendChild(card);
      });
    }

    renderPropiedades(propiedades_venta.slice(0, 3),contenedor1);
    renderPropiedades(propiedades_alquiler.slice(0, 3),contenedor2);