// --- Global State and Canvas Setup ---
var c = document.getElementById("canvas-club");
var ctx = c.getContext("2d");
var w = c.width = window.innerWidth;
var h = c.height = window.innerHeight;

// --- State Variables ---
var isSoundOn = true;
var isRandomColor = false;
var currentColor = '#00ffff'; 
const CLEAR_COLOR = 'rgba(0, 0, 0, .1)';

// --- UI Elements ---
const dropSound = document.getElementById("dropSound");
const soundToggle = document.getElementById("soundToggle");
const colorPicker = document.getElementById("colorPicker");
const randomColorToggle = document.getElementById("randomColorToggle");
const speedSlider = document.getElementById("speedSlider");
const sizeSlider = document.getElementById("sizeSlider");
const controlsContainer = document.getElementById("controls"); 

// UI State Variables
var currentBaseSpeed = parseFloat(speedSlider.value);
var currentBaseSize = parseFloat(sizeSlider.value); 

// --- Animation Settings ---
var max = 30; 
var drops = [];

// --- Utility Function ---
function random(min, max) {
  return Math.random() * (max - min) + min;
}

function randomNeonColor() {
    let hue = random(0, 360);
    return `hsl(${hue}, 100%, 50%)`;
}

// --- Drop Object Constructor ---
function O() {}

O.prototype = {
  // Initializes or resets the drop
  init: function() {
    this.x = random(0, w);
    this.y = random(-2 * h, 0); // Staggered start position
    
    // Color Logic
    this.color = isRandomColor ? randomNeonColor() : currentColor;

    // Speed/Size Logic
    this.w = currentBaseSize; 
    this.h = currentBaseSize / 2;
    this.vy = random(currentBaseSpeed - 1, currentBaseSpeed + 1); 

    this.vw = 3; 
    this.vh = 1; 
    this.size = currentBaseSize; 
    this.hit = random(h * .8, h * .9);
    this.a = 1; 
    this.va = .96; 
    this.soundPlayed = false;
  },
  
  // Method to draw the drop or ripple
  draw: function() {
    if (this.y > this.hit) {
      // Draw ripple effect
      ctx.beginPath();
      ctx.moveTo(this.x, this.y - this.h / 2);
      
      ctx.bezierCurveTo(this.x + this.w / 2, this.y - this.h / 2,
        this.x + this.w / 2, this.y + this.h / 2,
        this.x, this.y + this.h / 2);
      ctx.bezierCurveTo(this.x - this.w / 2, this.y + this.h / 2,
        this.x - this.w / 2, this.y - this.h / 2,
        this.x, this.y - this.h / 2);
      
      // Use the selected HEX color + alpha for the ripple stroke
      let r = parseInt(this.color.slice(1,3), 16);
      let g = parseInt(this.color.slice(3,5), 16);
      let b = parseInt(this.color.slice(5,7), 16);
      ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${this.a})`;

      ctx.stroke();
      ctx.closePath();
    } else if (this.y >= 0) {
        // Draw falling rain drop
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.size, this.size * 5); 
    }
    this.update();
  },
  
  // Method to update the drop's position and state
  update: function() {
    if (this.y < this.hit) {
      this.y += this.vy;
      
      // Sound Logic
      if (isSoundOn && this.y >= this.hit - this.vy && !this.soundPlayed) {
          dropSound.currentTime = 0; 
          dropSound.play().catch(e => {});
          this.soundPlayed = true;
      }
    } else {
      // Drop has hit the ground, continue ripple effect
      if (this.a > .03) {
        this.w += this.vw; 
        this.h += this.vh; 
        
        if (this.w > 100) {
          this.a *= this.va;
          this.vw *= .98;
          this.vh *= .98;
        }
      } else {
        this.init(); 
      }
    }
  }
};

// --- Core Functions ---

function resize() {
  w = c.width = window.innerWidth;
  h = c.height = window.innerHeight;
}

function initDrops() {
    for (var i = 0; i < max; i++) {
      var d = new O();
      d.init(); 
      drops.push(d);
    }
}

function anim() {
  ctx.fillStyle = CLEAR_COLOR;
  ctx.fillRect(0, 0, w, h);
  
  for (var i in drops) {
    drops[i].draw();
  }
  
  requestAnimationFrame(anim);
}

// --- Event Listeners and UI Logic ---

// Auto-Hide Logic
let controlsTimeout;

function fadeOutControls() {
    controlsTimeout = setTimeout(() => {
        // Only set opacity to low if the mouse isn't currently over the area
        if (!controlsContainer.matches(':hover')) {
             controlsContainer.style.opacity = '0.1';
        }
    }, 3000); // 3-second delay before fading out
}

function fadeInControls() {
    clearTimeout(controlsTimeout);
    controlsContainer.style.opacity = '1';
    fadeOutControls(); // Restart the timer
}

// Attach Mouse Events to the Controls Container
controlsContainer.addEventListener('mouseenter', fadeInControls);
controlsContainer.addEventListener('mouseleave', fadeOutControls);

// Set initial timer to hide controls after loading
document.addEventListener('DOMContentLoaded', fadeOutControls);


// Function to re-initialize all drops after a setting change
function applyNewSettings() {
    drops.forEach(d => d.init());
    fadeInControls(); 
}

// 1. Speed Slider Control
speedSlider.addEventListener('input', (e) => {
    currentBaseSpeed = parseFloat(e.target.value);
    applyNewSettings(); 
});

// 2. Size Slider Control
sizeSlider.addEventListener('input', (e) => {
    currentBaseSize = parseFloat(e.target.value);
    applyNewSettings(); 
});


// 3. Sound Toggle
soundToggle.addEventListener('click', () => {
    isSoundOn = !isSoundOn;
    soundToggle.textContent = isSoundOn ? '🔇' : '🔊';
    fadeInControls();
});

// 4. Color Picker
colorPicker.addEventListener('input', (e) => {
    if (isRandomColor) {
        isRandomColor = false;
        randomColorToggle.style.border = '1px solid rgba(255, 255, 255, 0.3)';
        colorPicker.style.visibility = 'visible';
    }

    currentColor = e.target.value;
    applyNewSettings();
});

// 5. Random Color Toggle
randomColorToggle.addEventListener('click', () => {
    isRandomColor = !isRandomColor;
    
    if (isRandomColor) {
        randomColorToggle.style.border = '1px solid yellow';
        colorPicker.style.visibility = 'hidden';
    } else {
        randomColorToggle.style.border = '1px solid rgba(255, 255, 255, 0.3)';
        colorPicker.style.visibility = 'visible';
    }

    applyNewSettings();
});

// --- Execution ---
initDrops();
window.addEventListener("resize", resize);
anim(); // Start the animation