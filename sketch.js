function setup() {
  createCanvas(600, 400);
  background(255);
}

function draw() {
  if (mouseIsPressed) {
    noStroke();
    fill(random(255), random(255), random(255), 150); // semi-transparent

    let choice = int(random(3)); // pick 0, 1, or 2

    if (choice == 0) {
      ellipse(mouseX, mouseY, 30, 30); // circle brush
    } else if (choice == 1) {
      rect(mouseX, mouseY, 30, 30); // square brush
    } else {
      triangle(mouseX, mouseY, mouseX + 20, mouseY, mouseX + 10, mouseY - 25); // triangle brush
    }
  }
}


