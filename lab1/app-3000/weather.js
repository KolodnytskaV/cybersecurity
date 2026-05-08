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