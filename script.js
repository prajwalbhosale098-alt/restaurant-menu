async function loadMenu(lang = "English") {

    const sheetId = "1biWj-sD-AdzZu25M48DiIjxmb3T9DUwp8FoqJQTA7lI";
    const sheetName = "Sheet1";
    const url = `https://opensheet.elk.sh/${sheetId}/${sheetName}`;

    const response = await fetch(url);
    const data = await response.json();

    const grouped = {};

    data.forEach(row => {
        const category = row["Category"] || "Other";
        if (!grouped[category]) grouped[category] = [];
        grouped[category].push(row);
    });

    const container = document.getElementById("menu-container");
    container.innerHTML = "";

    Object.keys(grouped).forEach(category => {
        const section = document.createElement("div");
        section.classList.add("menu-section");
        section.innerHTML = `<h2>${category}</h2>`;

        grouped[category].forEach(item => {
            const name = item[`Dish Name (${lang})`] || item["Dish Name (English)"];
            const desc = item[`Description (${lang})`] || item["Description (English)"];
            const price = item["Price (₹)"];
            const image = item["Image URL"];

            section.innerHTML += `
                <div class="item">
                    <img src="${image}" alt="${name}">
                    <div class="details">
                        <strong>${name}</strong><br>
                        <small>${desc || ""}</small>
                    </div>
                    <div class="price">${price}</div>
                </div>
            `;
        });

        container.appendChild(section);
    });
}

const tabs = document.querySelectorAll('.tab-btn');
tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        loadMenu(tab.dataset.lang);
    });
});

loadMenu("English");
