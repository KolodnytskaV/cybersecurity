const btn = document.createElement("button");
btn.innerText = "Chat with Support";
btn.style.position = "fixed";
btn.style.bottom = "20px";
btn.style.right = "20px";

btn.onclick = async () => {
  const res = await fetch("http://localhost:4000/support");
  const data = await res.json();
  alert(data.message);
};

document.body.appendChild(btn);