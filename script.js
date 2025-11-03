$(document).ready(function () {
  setTimeout(() => {
    loadBreeds();
  }, 2000);

  $("#load-more-btn").on("click", function () {
    if (shownCounter < retrievedImg.length) {
      render6();
    } else {
      alert("No more images to load!");
    }
  });
});

function loadBreeds() {
  $.ajax({
    url: "https://dog.ceo/api/breeds/list/all",
    method: "GET",
    success: function (data) {
      console.log("Recieved data: ", JSON.stringify(data));
      $("#loading-el").hide();
      const breedList = Object.keys(data.message);
      showBreedMenu(breedList);
    },
    error: function (xhr, status, error) {
      console.log("An error occured: ", error);
      alert("Could not load data!");
    },
  });
}

function showBreedMenu(breedList) {
  const menu = $("#breed-menu");
  menu.empty();

  breedList.forEach((element) => {
    const li = $("<li>").text(element);
    li.on("click", function () {
      //   alert("Ati selectat rasa" + element);
      $("#loading-img").show();
      showBreedImage(element);
    });

    menu.append(li);
  });
}

let retrievedImg = null;
let shownCounter = 0;

let currentBreed = null;
let allFavorites = {};

function showBreedImage(breed) {
  $.ajax({
    url: "https://dog.ceo/api/breed/" + breed + "/images",
    method: "GET",
    success: function (data) {
      console.log("recieved images", data);
      setTimeout(() => {
        $("#loading-img").hide();
        retrievedImg = data.message;
        shownCounter = 0;
        currentBreed = breed;

        if (allFavorites[breed] == null) {
          allFavorites[breed] = [];
        }

        $("#picture-grid").empty();
        render6();
        if (shownCounter < retrievedImg.length) {
          $("#load-more-btn").show();
        } else {
          $("#load-more-btn").hide();
        }

        console.log("ImagesReady", data.message.slice(0, 6));
      }, 2000);
    },
    error: function (xhr, status, error) {
      console.log("an error occured", error);
    },
  });
}

function render6() {
  const images6 = retrievedImg.slice(shownCounter, shownCounter + 6);
  images6.forEach((url) => {
    const li = $(`
      <li id="card">
        <img src = "${url}" alt="dog"/>
        <button type=button class="btn-share">Share</button>
      </li>
      `);
    $("#picture-grid").append(li);
  });
  shownCounter += 6;
}

$("#picture-grid").on("click", ".btn-share", function (e) {
  e.preventDefault();
  e.stopPropagation();

  const ok = confirm(
    "Sunteți sigur(ă) că doriți să trimiteți această imagine?"
  );

  if (ok) {
    $(this).replaceWith('<span class="shared-tag">Shared</span>');
  }
});
