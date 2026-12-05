
const menuData = [
    {
        title: "Featured",
        items: [
            {
                name: "Blaster Double Cheeseburger",
                price: "$12",
                description: "Two premium beef patties.<br>Two slices of melted cheese.<br>Our signature G14 sauce.<br>That's it, nowhere to hide.<br>We dare you to try this burger in its purest form.<br><br><em>810 Cals</em>"
            },
            {
                name: "Smokehouse Stack",
                price: "$14",
                description: "Beef patty, crispy bacon and cheddar.<br>Smoked BBQ glaze and onion rings.<br>Piled high on a toasted brioche bun.<br><br><em>920 Cals</em>"
            },
            {
                name: "Spicy Inferno Chicken",
                price: "$13",
                description: "Crispy buttermilk chicken thigh.<br>Fiery chilli sauce, pickles and slaw.<br>Not for the faint of heart.<br><br><em>780 Cals</em>"
            }
        ]
    },
    {
        title: "Signature",
        items: [
            {
                name: "G14 Classic",
                price: "$11",
                description: "Single beef patty, American cheese.<br>Lettuce, tomato and our G14 sauce.<br><br><em>640 Cals</em>"
            },
            {
                name: "Truffle Mushroom Swiss",
                price: "$15",
                description: "Beef patty with sautéed mushrooms.<br>Swiss cheese and truffle mayo.<br><br><em>870 Cals</em>"
            },
            {
                name: "The Hawaiian",
                price: "$13",
                description: "Beef patty, grilled pineapple and ham.<br>Cheddar and teriyaki glaze.<br><br><em>810 Cals</em>"
            }
        ]
    },
    {
        title: "OG Burgers",
        items: [
            {
                name: "Plain Jane",
                price: "$8",
                description: "A single patty on a soft bun.<br>Salt, pepper, nothing else.<br><br><em>480 Cals</em>"
            },
            {
                name: "Classic Cheeseburger",
                price: "$9",
                description: "Beef patty, cheese, pickles.<br>Ketchup and mustard.<br><br><em>560 Cals</em>"
            },
            {
                name: "Bacon Cheeseburger",
                price: "$11",
                description: "Beef patty, cheese and crispy bacon.<br>Finished with a smear of mayo.<br><br><em>710 Cals</em>"
            }
        ]
    },
    {
        title: "Vegan",
        items: [
            {
                name: "Garden Black Bean Burger",
                price: "$11",
                description: "House-made black bean patty.<br>Avocado, lettuce and tomato.<br>Vegan mayo on a plant-based bun.<br><br><em>590 Cals</em>"
            },
            {
                name: "Crispy Cauliflower Burger",
                price: "$12",
                description: "Panko-crusted cauliflower steak.<br>Hot honey-free buffalo sauce and slaw.<br><br><em>620 Cals</em>"
            },
            {
                name: "Beyond G14",
                price: "$13",
                description: "Plant-based patty and vegan cheese.<br>Our signature G14 sauce, made vegan.<br><br><em>650 Cals</em>"
            }
        ]
    },
    {
        title: "Sides",
        items: [
            {
                name: "Skin-On Fries",
                price: "$4",
                description: "Crispy, salted and golden.<br><br><em>380 Cals</em>"
            },
            {
                name: "Onion Rings",
                price: "$5",
                description: "Beer-battered and fried to order.<br><br><em>450 Cals</em>"
            },
            {
                name: "Loaded Cheese Fries",
                price: "$7",
                description: "Fries with melted cheese sauce.<br>Bacon bits and spring onion.<br><br><em>620 Cals</em>"
            }
        ]
    },
    {
        title: "Drinks",
        items: [
            {
                name: "Vanilla Milkshake",
                price: "$6",
                description: "Thick, creamy and hand-spun.<br><br><em>540 Cals</em>"
            },
            {
                name: "Chocolate Milkshake",
                price: "$6",
                description: "Rich chocolate ice cream, whole milk.<br><br><em>580 Cals</em>"
            },
            {
                name: "Fresh Lemonade",
                price: "$4",
                description: "Squeezed daily with a hint of mint.<br><br><em>140 Cals</em>"
            }
        ]
    }
];

function createMenuItem(name, price, description){
    const menuItem = document.createElement("div");
    menuItem.classList.add("menu-item");

    const itemName = document.createElement("h4");
    itemName.textContent = name;
    menuItem.appendChild(itemName);

    const itemPrice = document.createElement("h4");
    itemPrice.textContent = price;
    menuItem.appendChild(itemPrice);

    const itemDescription = document.createElement("p");
    itemDescription.innerHTML = description;
    menuItem.appendChild(itemDescription);

    return menuItem;
}

function createMenuSection(title, items){
    const section = document.createElement("div");
    
    const sectionTitle = document.createElement("h3");
    sectionTitle.textContent = title;
    section.appendChild(sectionTitle);

    const separator = document.createElement("div");
    separator.classList.add("separator");
    section.appendChild(separator);

    items.forEach(item => {
        section.appendChild(createMenuItem(item.name, item.price, item.description));
    });

    return section;
}


function generateMenu(){
    const content = document.querySelector("#content");
    content.innerHTML = "";

    const title = document.createElement("h2");
    title.textContent = "Explore our Menu";
    content.appendChild(title);

    const container = document.createElement("div");
    container.classList.add("container");

    menuData.forEach(section => {
        container.appendChild(createMenuSection(section.title, section.items));
    });

    content.appendChild(container);
}

export { generateMenu }