let typing, blip;

function preload() {
  blip = loadSound("assets/blip.wav");
}

function setup() {
  let canvas = createCanvas(900, 560);
  canvas.parent("canvasHolder");
  textFont("Helvetica");
  typing = new LoadingBar();
  typing.start();
}

function draw() {
  if (typing) {
    typing.draw();
    noStroke(); fill(244, 240, 230); rect(0, 0, width, 78);
    fill(179, 64, 42); textAlign(LEFT, CENTER); textSize(12);
    text("PROJECT B PROTOTYPE / OOP CLASS", 35, 38);
    fill(28, 26, 22); textAlign(CENTER, CENTER);
    text("LOADING BAR / PROGRESS, HOPE, AND STALL", width / 2, 38);
  }
}

function mousePressed() {
  userStartAudio();
  if (typing) typing.mousePressed();
}

function playBlip() {
  if (blip && !blip.isPlaying()) blip.play();
}

class LoadingBar {
  start() {
    this.progress = 0;
    this.stalled = false;
  }

  draw() {
    if (!this.stalled) {
      if (this.progress < 99) {
        let step = map(this.progress, 0, 99, 0.8, 0.08);
        if (mouseIsPressed) step = step * 3;
        this.progress = min(99, this.progress + step);
      }
      if (this.progress >= 99) {
        this.stalled = true;
        playBlip();
      }
    }

    background(244, 240, 230);
    noStroke(); fill(90, 83, 70); textAlign(LEFT, TOP); textSize(12);
    text("THE LAST FILE WE EVER WAITED FOR", 60, 105);
    noFill(); stroke(28, 26, 22); strokeWeight(2); rect(150, 230, 600, 50, 8);
    noStroke(); fill(179, 64, 42); rect(155, 235, 590 * this.progress / 99, 40, 5);

    noStroke(); fill(28, 26, 22); textAlign(CENTER, CENTER); textSize(58);
    text(floor(this.progress) + "%", width / 2, 350);
    textSize(15);
    if (this.stalled) {
      text("the last 1% is thinking about it. click to believe again.", width / 2, 425);
    } else {
      text("hold to boost. release to watch it slow down.", width / 2, 425);
    }
  }

  mousePressed() {
    if (this.stalled) {
      this.start();
      playBlip();
    }
  }
}
