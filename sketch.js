

function setup() {
  // creates a canvas 600 pixels wide and 400 pixes high)
  createCanvas(600, 400);
}

function draw() {
  // blue background (RGB values from google colour picker)
  background(50, 147, 168);
  // sunrgb(0,255,141)p right
  fill("rgb(237,159,38)");
  stroke("yellow"); // note: fill(), stroke() and
  strokeWeight(20); // strokeweight() must be called before
  // the shape is drawn.
  // outline is 20 pixels thick
  circle(550, 50, 100); // 1st value controls x axis
  // 2nd value controls y axis
  // 3rd value controls size (diameter)
  
  //adding grass
  stroke(1)
  strokeWeight(1)
  fill("green")
  rect(0,250,700,300) //(x,y,width, height)
  
  //adding emojis
  textSize(60)   
  //text("🎃",100,325) //(text,x,y) 
  text("🎃", mouseX, mouseY) // mouseX and mouseY are build in variables in the jsp5 library
}
