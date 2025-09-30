// // --- Canvas Setup ---
// var c = document.getElementById("canvas-club");
// var ctx = c.getContext("2d");
// var w = c.width = window.innerWidth;
// var h = c.height = window.innerHeight;

// // Settings for the animation
// var clearColor = 'rgba(0, 0, 0, .1)';
// var max = 30; 
// var drops = [];

// // --- Utility Function ---
// function random(min, max) {
//   return Math.random() * (max - min) + min;
// }

// // --- Drop Object Constructor ---
// function O() {}

// O.prototype = {
//   // 🔑 KEY CHANGE: Start the drop at a random position FAR ABOVE the screen.
//   // Using -2 * h ensures a large time offset for staggering the start.
//   // Drops will fall for a while before they become visible, creating a smooth, random flow.
//   init: function() {
//     this.x = random(0, w);
//     this.y = random(-2 * h, 0); // Starting Y is randomized between -2*H and 0
//     this.color = 'hsl(180, 100%, 50%)';
//     this.w = 2; 
//     this.h = 1; 
//     this.vy = random(4, 5); // Speed of fall
//     this.vw = 3; 
//     this.vh = 1; 
//     this.size = 2; 
//     this.hit = random(h * .8, h * .9); // Where the drop hits the "ground"
//     this.a = 1; 
//     this.va = .96; 
//   },
  
//   // Method to draw the drop or ripple
//   draw: function() {
//     if (this.y > this.hit) {
//       // Draw ripple effect when hit is reached
//       ctx.beginPath();
//       ctx.moveTo(this.x, this.y - this.h / 2);
      
//       // Use Bézier curves for the ripple shape
//       ctx.bezierCurveTo(this.x + this.w / 2, this.y - this.h / 2,
//         this.x + this.w / 2, this.y + this.h / 2,
//         this.x, this.y + this.h / 2);
//       ctx.bezierCurveTo(this.x - this.w / 2, this.y + this.h / 2,
//         this.x - this.w / 2, this.y - this.h / 2,
//         this.x, this.y - this.h / 2);
      
//       ctx.strokeStyle = 'hsla(180, 100%, 50%, ' + this.a + ')';
//       ctx.stroke();
//       ctx.closePath();
//     } else if (this.y >= 0) {
//         // Draw falling rain drop ONLY IF IT'S VISIBLE (y >= 0)
//         ctx.fillStyle = this.color;
//         ctx.fillRect(this.x, this.y, this.size, this.size * 5);
//     }
//     this.update();
//   },
  
//   // Method to update the drop's position and state
//   update: function() {
//     // Drop is still falling (or waiting to fall if y is negative)
//     if (this.y < this.hit) {
//       this.y += this.vy;
//     } else {
//       // Drop has hit the ground, start ripple effect
//       if (this.a > .03) {
//         this.w += this.vw; 
//         this.h += this.vh; 
        
//         if (this.w > 100) {
//           this.a *= this.va;
//           this.vw *= .98;
//           this.vh *= .98;
//         }
//       } else {
//         // Ripple faded, reset and restart drop with a new random offset
//         this.init(); 
//       }
//     }
//   }
// };

// // --- Core Functions ---

// function resize() {
//   w = c.width = window.innerWidth;
//   h = c.height = window.innerHeight;
// }

// // Initialize the required number of drops
// function initDrops() {
//     for (var i = 0; i < max; i++) {
//       var d = new O();
//       d.init(); 
//       drops.push(d);
//     }
// }

// // Main animation loop
// function anim() {
//   // Clear the canvas with a slightly transparent black color for the glow effect
//   ctx.fillStyle = clearColor;
//   ctx.fillRect(0, 0, w, h);
  
//   // Draw and update each drop
//   for (var i in drops) {
//     drops[i].draw();
//   }
  
//   requestAnimationFrame(anim);
// }

// // --- Execution ---
// initDrops();
// window.addEventListener("resize", resize);
// anim(); // Start the animation

///////////////////////////////////////////////
// --- Canvas Setup ---
var c = document.getElementById("canvas-club");
var ctx = c.getContext("2d");
var w = c.width = window.innerWidth;
var h = c.height = window.innerHeight;

// --- 🎧 Audio Setup (New) ---
// Get the audio element once.
var dropSound = document.getElementById("dropSound");

// Settings for the animation
var clearColor = 'rgba(0, 0, 0, .1)';
var max = 30; 
var drops = [];

// --- Utility Function ---
function random(min, max) {
  return Math.random() * (max - min) + min;
}

// --- Drop Object Constructor ---
function O() {}

O.prototype = {
  // 🔑 KEY CHANGE 1: Add a sound played flag to the drop object.
  init: function() {
    this.x = random(0, w);
    this.y = random(-2 * h, 0); 
    this.color = 'hsl(180, 100%, 50%)';
    this.w = 2; 
    this.h = 1; 
    this.vy = random(4, 5); 
    this.vw = 3; 
    this.vh = 1; 
    this.size = 2; 
    this.hit = random(h * .8, h * .9);
    this.a = 1; 
    this.va = .96; 
    this.soundPlayed = false; // Initial state: sound has not been played for this drop cycle
  },
  
  // Method to draw the drop or ripple
  draw: function() {
    // Check for the ripple state
    if (this.y > this.hit) {
      // Draw ripple effect (Bézier curves)
      ctx.beginPath();
      ctx.moveTo(this.x, this.y - this.h / 2);
      
      ctx.bezierCurveTo(this.x + this.w / 2, this.y - this.h / 2,
        this.x + this.w / 2, this.y + this.h / 2,
        this.x, this.y + this.h / 2);
      ctx.bezierCurveTo(this.x - this.w / 2, this.y + this.h / 2,
        this.x - this.w / 2, this.y - this.h / 2,
        this.x, this.y - this.h / 2);
      
      ctx.strokeStyle = 'hsla(180, 100%, 50%, ' + this.a + ')';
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
      
      // 🔑 KEY CHANGE 2: Check if the drop JUST crossed the hit line (and sound hasn't played).
      if (this.y >= this.hit - this.vy && !this.soundPlayed) {
          // Play the sound!
          dropSound.currentTime = 0; // Rewind the audio clip to the start
          dropSound.play();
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
        // Ripple faded, reset and restart drop.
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

// Initialize the required number of drops
function initDrops() {
    for (var i = 0; i < max; i++) {
      var d = new O();
      d.init(); 
      drops.push(d);
    }
}

// Main animation loop
function anim() {
  ctx.fillStyle = clearColor;
  ctx.fillRect(0, 0, w, h);
  
  for (var i in drops) {
    drops[i].draw();
  }
  
  requestAnimationFrame(anim);
}

// --- Execution ---
initDrops();
window.addEventListener("resize", resize);
anim(); // Start the animation