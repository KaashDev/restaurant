import "./styles.css";

import { generateHome } from "./home.js"
import { generateContact } from "./contact.js";

const homeBtn = document.querySelector("#home");
homeBtn.addEventListener("click", generateHome);

const menuBtn = document.querySelector("#menu");
menuBtn.addEventListener("click", generateHome);

const contactBtn = document.querySelector("#contact");
contactBtn.addEventListener("click", generateContact);
generateHome();