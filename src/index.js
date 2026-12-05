import "./styles.css";

import { generateHome } from "./home.js"
import { generateContact } from "./contact.js";
import { generateMenu } from "./menu.js";

const homeBtn = document.querySelector("#home");
homeBtn.addEventListener("click", generateHome);

const menuBtn = document.querySelector("#menu");
menuBtn.addEventListener("click", generateMenu);

const contactBtn = document.querySelector("#contact");
contactBtn.addEventListener("click", generateContact);
generateHome();