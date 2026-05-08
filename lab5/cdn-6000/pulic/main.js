document.cookie = "SessionID=123456";

fetch("http://localhost:3000/emails")
  .then(res => res.json())
  .then(data => {
    const sidebar = document.getElementById("sidebar");
    const content = document.getElementById("content");

    data.forEach(email => {
      const item = document.createElement("div");
      item.innerText = email.subject;

      item.onclick = () => {
        content.innerText = email.body;
      };

      sidebar.appendChild(item);
    });
  });