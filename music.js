// music.js
window.addEventListener("DOMContentLoaded", () => {
  const audio = document.createElement("audio");
  audio.id = "bg-song";
  audio.src = "cancion.mp3"; // cambia por el nombre de tu archivo
  audio.loop = true;
  audio.volume = 0.5;

  document.body.appendChild(audio);

  // botón para reproducir / pausar
  const btn = document.createElement("button");
  btn.innerText = "🎵 Reproducir música";
  Object.assign(btn.style, {
    position: "absolute",
    bottom: "20px",
    left: "50%",
    transform: "translateX(-50%)",
    padding: "10px 20px",
    fontSize: "1em",
    border: "none",
    borderRadius: "20px",
    background: "#ff0080",
    color: "white",
    cursor: "pointer",
    boxShadow: "0 0 10px #ff0080"
  });

  btn.addEventListener("click", () => {
    if (audio.paused) {
      audio.play();
      btn.innerText = "⏸️ Pausar música";
    } else {
      audio.pause();
      btn.innerText = "🎵 Reproducir música";
    }
  });

  document.body.appendChild(btn);
});
