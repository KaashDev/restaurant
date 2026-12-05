function generateContact(){
    const content = document.querySelector("#content");
    content.innerHTML = "";

    const homeContainer = document.createElement("div");
    homeContainer.classList.add("container");

    const div1 = document.createElement("div");
    const div2 = document.createElement("div");

    const lines = [
        "35 Industriel St, The Nation, ON K0A 1M0",
        "+1 (613) 764 - 5329",
        "Monday - Friday   8 a.m. - 4 p.m.",
        "Saturday   9 a.m. - 12 p.m.",
        "Sunday   Closed",
    ];
    lines.forEach((line) => {
        const p = document.createElement("p");
        p.textContent = line;
        div1.appendChild(p);
    });

    div2.innerHTML = '<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2806.1484495972304!2d-75.0777138!3d45.3054268!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4d594f58f6a228e1%3A0xa313c1ce6415c6c6!2sTraiteur%20La%20Bonne%20Bouffe%20%7C%20TBB%20Catering!5e0!3m2!1sen!2sca!4v1796289047691!5m2!1sen!2sca" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>';

    homeContainer.appendChild(div1);
    homeContainer.appendChild(div2);

    content.appendChild(homeContainer);
}

export {generateContact}