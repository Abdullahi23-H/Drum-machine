const audio = [
  { id: "Heater1", name: "Q", src: "Heater-1.mp3" },
  { id: "Heater2", name: "W", src: "Heater-2.mp3" },
  { id: "Heater3", name: "E", src: "Heater-3.mp3" },
  { id: "Heater4", name: "A", src: "Heater-4_1.mp3" },
  { id: "Clap", name: "S", src: "Heater-6.mp3" },
  { id: "Open-HH", name: "D", src: "Dsc_Oh.mp3" },
  { id: "Kick-n'-Hat", name: "Z", src: "Kick_n_Hat.mp3" },
  { id: "Kick", name: "X", src: "RP4_KICK_1.mp3" },
  { id: "Closed-HH", name: "C", src: "Cev_H2.mp3" },
];
const pads = document.querySelectorAll(".drum-pad");
const displayEl = document.getElementById("display");
pads.forEach((pad) => {
  pad.addEventListener("click", () => {
    const audioElement = pad.querySelector("audio");
    audioElement.currentTime = 0;
    audioElement.play();
    const drum = audio.find((d) => d.id === pad.id);
    displayEl.textContent = drum.id;
  });
});

document.addEventListener("keydown", (e) => {
  const keyPressed = e.key.toUpperCase();
  const audioElement = document.getElementById(keyPressed);

  if (audioElement) {
    audioElement.currentTime = 0;
    audioElement.play();
    displayEl.textContent = audioElement.parentElement.id;
  }
});
