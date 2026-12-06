let typing, blip;

async function setup() {
  let canvas = createCanvas(900, 560);
  canvas.parent("canvasHolder");
  textFont("Helvetica");
  blip = await loadSound("assets/blip.wav");
  typing = new TypingBubble();
  typing.start();
}

function draw() {
  if (typing) {
    typing.draw();
    noStroke(); fill(244, 240, 230); rect(0, 0, width, 78);
    fill(179, 64, 42); textAlign(LEFT, CENTER); textSize(12);
    text("PROJECT B PROTOTYPE / OOP CLASS", 35, 38);
    fill(28, 26, 22); textAlign(CENTER, CENTER);
    text("TYPING BUBBLE / STATE, TIMING, AND INTERRUPTION", width / 2, 38);
  }
}

function mousePressed() {
  userStartAudio();
  if (typing) typing.mousePressed();
}

function playBlip() {
  if (blip && !blip.isPlaying()) blip.play();
}

class TypingBubble {
  start() {
    this.startFrame = frameCount;
    this.nudges = 0;
    this.done = false;
  }

  bubble(x, y, w, words, mine) {
    noStroke();
    if (mine) {
      fill(28, 26, 22);
    } else {
      fill(250, 247, 239);
    }
    if (!mine) { stroke(200, 193, 175); strokeWeight(1.5); }
    rect(x, y, w, 44, 12);
    noStroke();
    if (mine) {
      fill(244, 240, 230);
    } else {
      fill(28, 26, 22);
    }
    textAlign(LEFT, CENTER); textSize(15); text(words, x + 16, y + 23);
  }

  draw() {
    background(244, 240, 230);
    if (!this.done && frameCount - this.startFrame > 420 + this.nudges * 120) {
      this.done = true;
      playBlip();
    }

    noStroke(); fill(140, 130, 110); textAlign(LEFT, TOP); textSize(12);
    text("THURSDAY, 11:38 PM", 60, 105);
    this.bubble(480, 140, 330, "hey, are you awake?", true);
    this.bubble(60, 205, 240, "yeah. whats up", false);
    this.bubble(330, 270, 480, "ok so i have to tell you something", true);

    if (this.done) {
      this.bubble(60, 340, 100, "ok", false);
      noStroke(); fill(90, 83, 70); textAlign(CENTER, TOP); textSize(14);
      text("after all that waiting, the reply was ok. click to wait again.", width / 2, 475);
    } else {
      noStroke(); fill(250, 247, 239); stroke(200, 193, 175); rect(60, 340, 92, 44, 12);
      for (let i = 0; i < 3; i++) {
        let bounce = sin(frameCount * 0.15 - i * 0.8) * 4;
        noStroke(); fill(120, 112, 96); circle(84 + i * 22, 362 + bounce, 9);
      }
      noStroke(); fill(179, 64, 42); textAlign(CENTER, TOP); textSize(14);
      text("click to send another question mark. it only makes the wait longer.", width / 2, 475);
    }
  }

  mousePressed() {
    if (this.done) {
      this.start();
    } else {
      this.nudges++;
      this.startFrame = frameCount;
      playBlip();
    }
  }
}
