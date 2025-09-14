// Alumno: Elias Esquibel
// Link: 

let cols = 40;  // número de columnas
let rows = 20;  // número de filas
let circleSize;
let startColor; 
let endColor;   
let borderColor;
let originalStartColor;
let originalEndColor;
let fondo;

function preload() {
  // Carga la imagen antes de comenzar
  fondo = loadImage("fondo.jpg");
}

function setup() {
  createCanvas(800, 400);
  circleSize = width / cols;

  startColor = color(0, 255, 0); // Verde
  endColor = color(255, 0, 0);   // Rojo
  borderColor = color(0, 100, 0); // Verde oscuro borde

  originalStartColor = startColor;
  originalEndColor = endColor;

  noLoop(); // Solo dibuja una vez
}

function draw() {
  background("#365E32"); // Verde oscuro fondo
  image(fondo, 0, 0, width / 2, height); // Imagen mitad izquierda
  drawGrid(); // Grilla de óvalos
}

function drawGrid() {
  ellipseMode(CENTER);

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      let lerpFactor = dist(x * circleSize, y * circleSize, width / 2, height / 2) /
                       dist(0, 0, width / 2, height / 2);

      fill(lerpColor(startColor, endColor, lerpFactor)); 
      stroke(borderColor);

      push(); 
      translate(x * circleSize + circleSize / 2 + width / 2, y * circleSize + circleSize / 2);
      rotate(radians(45)); 
      ellipse(0, 0, circleSize * 1.2, circleSize * 0.8); 
      pop();
    }
  }
}

// Mostrar coordenadas del mouse en consola
function coordenadasMouse() {
  return "Posición mouse - X: " + mouseX + ", Y: " + mouseY;
}

function keyPressed() {
  if (key === 'r' || key === 'R') {
    resetColors();
    console.log(coordenadasMouse()); // Muestra coordenadas en consola
  }
}

function mousePressed() {
  // Colores aleatorios al hacer clic
  startColor = color(random(255), random(255), random(255));
  endColor = color(random(255), random(255), random(255));
  redraw();
}

function resetColors() {
  startColor = originalStartColor;
  endColor = originalEndColor;
  redraw();
}
