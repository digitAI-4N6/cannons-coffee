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
  let phone = dataObj.phone;
  let comments = dataObj.comments;
  let coffee = dataObj.coffee;
  let coffeeOrEmployment = dataObj.coffeeOrEmployment;
  console.log(coffeeOrEmployment);
  let sentence = `Thank you ${name}! We appreciate your interest in ${coffeeOrEmployment}. Your favorite coffee flavor is ${coffee} and your comments are ${comments}. We will soon contact you at ${email} or ${phone}.`;

  const container = document.querySelector(".formContainer");

  let paragraph = document.querySelector("p");
  paragraph.textContent = sentence;
  container.appendChild(paragraph);
  console.log(dataObj);

  document.getElementById("form").style.display = "none";
}
