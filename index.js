const header = document.getElementById("header");
const content = document.getElementById("content");

const blablaguesURL = "https://api.blablagues.net/?rub=blagues";

const getJoke = () => {
  fetch(blablaguesURL)
    .then((res) => res.json())
    .then((data) => {
      const joke = data.data.content;
      header.textContent = joke.text_head;
      content.textContent =
        joke.text_hidden === "" ? joke.text : joke.text_hidden;
    });
};

getJoke();

document.addEventListener("click", getJoke);
