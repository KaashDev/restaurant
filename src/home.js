import homeimg from "./assets/la_bonne_bouffe.png";

function generateHome(){
    const content = document.querySelector("#content");
    content.innerHTML = "";

    const homeContainer = document.createElement("div");
    homeContainer.classList.add("container");

    const div1 = document.createElement("div");
    const div2 = document.createElement("div");

    div1.classList.add("div1");
    const p = document.createElement("p");
    p.textContent = "La meilleur bouffe de toute la ville."
    div1.appendChild(p);

    const img = document.createElement("img");
    img.classList.add("image-home");
    img.src = homeimg;
    div2.appendChild(img);

    homeContainer.appendChild(div1);
    homeContainer.appendChild(div2);

    content.appendChild(homeContainer);
}

export {generateHome}