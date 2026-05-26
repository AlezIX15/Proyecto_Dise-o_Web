// Se usa header.js para manejar la navegación y la carga del contenido dinámico
// para el sitio web, así como para inicializar el modelo 3D en la sección correspondiente.

// Importamos las librerías necesarias para trabajar con Three.js y cargar modelos GLTF

// También importamos la función initModel que se encargará de
//  configurar el modelo 3D en la página.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { initModel } from './pepoModelo.js';

// Cuando el DOM esté completamente cargado, se ejecutará esta función
//  para configurar la navegación y la carga de contenido dinámico.
document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll(".menu-link");
  const content = document.getElementById("main-content");
  let animCooldown = false;

  // Esta función se encarga de cargar el contenido de la página correspondiente
  //  tambien controlando el enlace que se ha clickeado, y de manejar la animación de transición.
  function loadPage(page, link) {
    if (animCooldown) return;

    // Usamos fetch para cargar el contenido HTML de la página seleccionada 
    // y actualizar el contenedor principal.
    fetch(page)
      .then(res => res.text())
      .then(html => {
        content.innerHTML = html;

        links.forEach(l => l.classList.remove("active"));
        link.classList.add("active");

        animCooldown = true;
        links.forEach(l => {
          l.classList.add("disabled");
          l.classList.add("cooldown");
        });

        // Después de 5 segundos, se elimina la clase "disabled" y "cooldown" 
        // de los enlaces para que no clickien durante la transicion de pagina a pagina
        setTimeout(() => {
          animCooldown = false;
          links.forEach(l => {
            l.classList.remove("disabled");
            l.classList.remove("cooldown");
          });
        }, 5000);

        // Si la página cargada es "index.html"
        // se inicia el modelo 3D en el contenedor correspondiente.
        const container = document.getElementById("model-container");
        if (container) {
          initModel(container);
        }
      });
  }

  
  // Agregamos un event listener a cada enlace del menú para manejar
  //  los clics y cargar el contenido dinámico.
  links.forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const page = link.getAttribute("href");
      loadPage(page, link);
    });
  });
});