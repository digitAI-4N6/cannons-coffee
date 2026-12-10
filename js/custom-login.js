const container = document.querySelector(".container");
const form = document.querySelector("form");

form.addEventListener("submit", onSubmit);

function onSubmit(event) {
  event.preventDefault();

  const data = new FormData(form);
  const dataObj = Object.fromEntries(data.entries());

  form.reset();

  let name = dataObj.name;
  let email = dataObj.email;
  let password = dataObj.password;
  let sentence = `Welcome, ${name}! You are logged in!`;

  const container = document.querySelector(".formContainer");

  let paragraph = document.querySelector("p");
  paragraph.textContent = sentence;
  container.appendChild(paragraph);
  console.log(dataObj);

  document.getElementById("form").style.display = "none";
}
