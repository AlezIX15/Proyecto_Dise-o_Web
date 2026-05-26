// Este archivo se encarga de iniciar y configurar el modelo 3D de Pepo
//  en la página web. Utiliza Three.js para renderizar el modelo y
//  GLTFLoader para cargar el archivo GLB que contiene el modelo y sus animaciones
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';


// Importamos la función initModel que se encargará de configurar el modelo 3D en la página
export function initModel(container) {

  // Configuramos la escena, la cámara y el renderizador de Three.js
  //  para mostrar el modelo 3D en el contenedor especificado
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    75,
    container.clientWidth / container.clientHeight,
    0.1,
    1000
  );
  camera.position.z = 3;


  // Aqui se configura el renderizador de Three.js para que tenga un fondo
  //  transparente (alpha: true) y se ajuste al tamaño del contenedor
  //  Luego se agrega el elemento canvas del renderizador al contenedor para
  //  mostrar la escena 3D en la página
  const renderer = new THREE.WebGLRenderer({ alpha: true });
  renderer.setSize(container.clientWidth, container.clientHeight);
  container.appendChild(renderer.domElement);

  // Se agregan luces a la escena para iluminar el modelo 3D de manera adecuada
  // sino se veria oscuro y sin detalles.
  const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444, 1);
  scene.add(hemiLight);

  // Aqui es como se dirige la luz al modelo 3D
  const dirLight = new THREE.DirectionalLight(0xffffff, 1);
  dirLight.position.set(5, 10, 7.5);
  scene.add(dirLight);

  // Se crea un reloj para controlar el tiempo de las animaciones del modelo 3D
  const clock = new THREE.Clock();
  let mixer, model;

  // Aqui se carga el modelo con GLTFLoader, especificando la ruta del archivo
  //  GLB que contiene el modelo 3D
  const loader = new GLTFLoader();
  loader.load("/assets/PEPO DANCE.glb", gltf => {
    model = gltf.scene;
    scene.add(model);

    // Aqui se ajusta la escala del modelo para que tenga un tamaño adecuado en la escena,
    //  y se centra el modelo en la escena para que esté bien posicionado
    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3()).length();
    const scaleFactor = 5 / size; 
    model.scale.set(scaleFactor, scaleFactor, scaleFactor);

    // Aqui se Centra el modelo y se ajusta su pocision
    box.setFromObject(model);
    const center = box.getCenter(new THREE.Vector3());
    model.position.sub(center);

    // Aqui con las animaciones del modelo se crea un AnimationMixer para
    //  controlar las animaciones del modelo 3D, y se reproduce la primera
    //  animación disponible en el archivo GLB reproduciendose en bucle
    if (gltf.animations && gltf.animations.length > 0) {
      mixer = new THREE.AnimationMixer(model);
      const action = mixer.clipAction(gltf.animations[0]);
      action.setLoop(THREE.LoopRepeat);
      action.play();
      console.log("Animación reproducida");
    }
    // Se inicia aqui el bucle de la animacion 
    function animate() {
      requestAnimationFrame(animate);
      const delta = clock.getDelta();
      if (mixer) mixer.update(delta);

      if (model) model.rotation.y += 0.01;

      renderer.render(scene, camera);
    }
    animate();
  }, undefined, error => {
    console.error("Error cargando modelo:", error);
  });
}