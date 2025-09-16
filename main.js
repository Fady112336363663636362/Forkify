var recepiesArr = [];

var Row = document.querySelector("#Row");
var Details = document.getElementById("Details");

(function () {
  var links = document.querySelectorAll(".nav-link");

  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener("click", function (e) {
      var mot8eer = e.target.innerHTML;
      getData(mot8eer);
    });
  }
})();

function getData(recepie) {
  var xml = new XMLHttpRequest();

  xml.open("GET", `https://forkify-api.herokuapp.com/api/search?q=${recepie}`);
  xml.send();
  xml.addEventListener("readystatechange", function () {
    if (xml.readyState == 4 && xml.status == 200)
      recepiesArr = JSON.parse(xml.response).recipes;
   display();
  });
}

getData("pizza");

function display() {
  var box = ``;
  for (var i = 0; i < recepiesArr.length; i++) {
    box += `
    <div class="col-md-4">
          <div class="item" onclick="getDataDetails(${recepiesArr[i].recipe_id})">
            <img src="${recepiesArr[i].image_url}" class="w-100">
            <p>${recepiesArr[i].title}</p>
            <p>${recepiesArr[i].publisher}</p>
          </div>
        </div>
    `;
  }
  Row.innerHTML = box;
}

var recepieObj = {};
var ingredients = [];
function getDataDetails(id) {
  var xml = new XMLHttpRequest();

  xml.open("GET", `https://forkify-api.herokuapp.com/api/get?rId=${id}`);
  xml.send();
  xml.addEventListener("readystatechange", function () {
    if (xml.readyState == 4 && xml.status == 200)
      {recepieObj = JSON.parse(xml.response).recipe;

    ingredients = JSON.parse(xml.response).recipe.ingredients;
    displayDetails()
  }
  });
}

function displayDetails() {
  var box = ``;
  box+=` <img src="${recepieObj.image_url}" class="w-100">`
  box += `
 
  <p>${recepieObj.publisher}</p>
   <ul>
  `;
  for (var i = 0; i < ingredients.length; i++) {
    box += `<li>${ingredients[i]}</li>`;
  }
  box += `</ul>`;
  Details.innerHTML = box;
}
