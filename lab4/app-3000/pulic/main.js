console.log("MAIN JS LOADED");
document.cookie = "SessionID=123456";

fetch("http://localhost:3000/emails")
  .then(res => res.json())
  .then(emails => {

    const sidebar = document.getElementById("sidebar");
    const content = document.getElementById("content");

    emails.forEach(email => {
      const item = document.createElement("div");

      item.innerText = email.subject;
      item.style.cursor = "pointer";
      item.style.marginBottom = "10px";

      item.onclick = () => {
        content.innerHTML = `
          <h3>${email.subject}</h3>
          <p><b>From:</b> ${email.sender}</p>
          <p>${email.body}</p>
        `;
      };

      sidebar.appendChild(item);
    });

  });

function login() {
  const user = document.getElementById("username").value;

  fetch(`http://localhost:3000/login?user=${user}`)
    .then(res => res.text())
    .then(msg => {
      document.getElementById("status").innerText = "Logged in as " + user;
    });
}