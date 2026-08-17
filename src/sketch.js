import p5 from "p5";

const sketch = function (p) {
  p.setup = function () {
    p.createCanvas(400, 400);
    p.background(255);
  };

  p.draw = function () {
    p.circle(p.mouseX, p.mouseY, 80);
  };
};

new p5(sketch);
