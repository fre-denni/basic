window.addEventListener("DOMContentLoaded", function () {
  const allSpans = document.querySelectorAll("span");

  allSpans.forEach((id, index, arr) => {
    //load animation
    if (id.style.display != "none") {
    }

    if (index == 0) return;

    if (id) {
      //assign a button for everyone, minus the last one
      const alsoButton = document.createElement("button");

      if (index != arr.length - 1) {
        alsoButton.setAttribute("class", "alsoButton");
        const label = document.createTextNode("Also...");
        alsoButton.appendChild(label);
        id.appendChild(alsoButton);
      }

      //fai sparire tutti tranne il primo
      if (index != 1) {
        id.style.display = "none";
      }

      alsoButton.addEventListener("click", () => {
        const nextAlso = id.nextElementSibling;
        nextAlso.style.display = "inline";

        alsoButton.remove(alsoButton);
      });
    } else {
      return;
    }
  });
});
