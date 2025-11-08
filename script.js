// Array of sound file names (without folder prefix)
const sounds = ["sound1.mp3", "sound2.mp3", "sound3.mp3"]; // Add your sound files here

// Select the buttons container
const buttonsContainer = document.getElementById("buttons");

// Keep track of the current playing audio
let currentAudio = null;

// Function to create a button
function createButton(name, className, clickHandler) {
  const button = document.createElement("button");
  button.textContent = name;
  button.className = className;
  button.addEventListener("click", clickHandler);
  buttonsContainer.appendChild(button);
}

// Create buttons for each sound
sounds.forEach(sound => {
  createButton(sound.split(".")[0], "btn", () => {
    // Stop previous audio
    if (currentAudio) currentAudio.pause();

    // Play new audio
    currentAudio = new Audio(`sounds/${sound}`);
    currentAudio.play();
  });
});

// Create Stop button
createButton("Stop", "stop", () => {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
  }
});
