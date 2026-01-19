let hatModel;
let headphoneModel;

let models = [];
let currentModelIndex = 0;

let rotateOn = true;
let colors = [];
let currentColorIndex = 0;
let currentColor;

// ===== POSISI OBJEK =====
let objectPlaced = false;
let objectX = 0;
let objectY = 0;

// ===== KAMERA =====
let cam;

// ===== FONT UI =====
let uiFont;

// ===== SOUND =====
let clickSound;

// ================= PRELOAD =================
function preload() {
  hatModel = loadModel('SheriffHat.obj', true);
  headphoneModel = loadModel('Headphones.obj', true);
  models = [hatModel, headphoneModel];

  uiFont = loadFont(
    'https://cdnjs.cloudflare.com/ajax/libs/topcoat/0.8.0/font/SourceCodePro-Regular.otf'
  );

  clickSound = loadSound('click.wav');
}

// ================= SETUP =================
function setup() {
  createCanvas(windowWidth, windowHeight, WEBGL);
  textFont(uiFont);

  // ===== KAMERA =====
  cam = createCapture(VIDEO);
  cam.size(windowWidth, windowHeight);
  cam.hide();

  // 🔴 WAJIB: biar tap tembus ke canvas (HP FIX)
  cam.elt.style.pointerEvents = "none";

  // ===== WARNA =====
  colors = [
    color(255),
    color(255, 0, 0),
    color(0, 255, 0),
    color(0, 0, 255),
    color(255, 200, 0),
    color(255, 0, 255)
  ];
  currentColor = colors[0];

  // ===== TOMBOL =====
  let yPos = windowHeight - 80;
  let centerX = windowWidth / 2;

  let btnRotate = createButton("Putar / Stop");
  btnRotate.position(centerX - 280, yPos);
  btnRotate.size(170, 45);
  btnRotate.style('position', 'absolute');
  btnRotate.mousePressed(() => {
    playClick();
    rotateOn = !rotateOn;
  });

  let btnColor = createButton("Ganti Warna");
  btnColor.position(centerX - 85, yPos);
  btnColor.size(170, 45);
  btnColor.style('position', 'absolute');
  btnColor.mousePressed(() => {
    playClick();
    currentColorIndex = (currentColorIndex + 1) % colors.length;
    currentColor = colors[currentColorIndex];
  });

  let btnModel = createButton("Ganti Objek");
  btnModel.position(centerX + 110, yPos);
  btnModel.size(170, 45);
  btnModel.style('position', 'absolute');
  btnModel.mousePressed(() => {
    playClick();
    currentModelIndex = (currentModelIndex + 1) % models.length;
  });
}

// ================= DRAW =================
function draw() {
  // ===== BACKGROUND KAMERA =====
  resetMatrix();
  image(cam, -width / 2, -height / 2, width, height);

  // ===== LIGHTING =====
  ambientLight(150);
  directionalLight(255, 255, 255, 0.3, 1, -0.5);
  pointLight(255, 255, 255, 0, -200, 300);

  // ===== RETICLE =====
  push();
  translate(mouseX - width / 2, mouseY - height / 2);
  noFill();
  stroke(0, 255, 0);
  strokeWeight(3);
  ellipse(0, 0, 40, 40);
  line(-20, 0, 20, 0);
  line(0, -20, 0, 20);
  pop();

  // ===== INSTRUKSI =====
  if (!objectPlaced) {
    push();
    resetMatrix();
    translate(-width / 2, -height / 2);
    fill(0, 160);
    noStroke();
    rectMode(CENTER);
    rect(width / 2, height / 2, 520, 80, 20);
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(28);
    text("👆 Tap layar untuk menaruh objek", width / 2, height / 2);
    pop();
  }

  // ===== OBJEK =====
  if (objectPlaced) {
    push();
    translate(objectX, objectY, 0);
    rotateX(PI);

    if (rotateOn) rotateY(frameCount * 0.01);

    scale(0.9);
    ambientMaterial(currentColor);
    model(models[currentModelIndex]);
    pop();
  }
}

// ================= TAP HANDLER =================
function handleTap(x, y) {
  playClick();
  objectX = x - width / 2;
  objectY = y - height / 2;
  objectPlaced = true;
}

// ===== DESKTOP =====
function mousePressed() {
  handleTap(mouseX, mouseY);
}

// ===== MOBILE (FINAL FIX) =====
function touchStarted() {
  if (touches.length > 0) {
    let t = touches[0];
    handleTap(t.x, t.y);
  }
  return false;
}

// ================= SOUND =================
function playClick() {
  if (clickSound && clickSound.isLoaded()) {
    clickSound.play();
  }
}

// ================= RESPONSIVE =================
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);

  let yPos = windowHeight - 80;
  let centerX = windowWidth / 2;

  let btns = selectAll('button');
  if (btns.length >= 3) {
    btns[0].position(centerX - 280, yPos);
    btns[1].position(centerX - 85, yPos);
    btns[2].position(centerX + 110, yPos);
  }
}
