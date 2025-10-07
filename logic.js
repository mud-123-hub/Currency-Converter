let main_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies"

let dropDown = document.querySelectorAll(".dropDown select");
let btn = document.querySelector("button");
let fromCurrecy = document.querySelector(".from1")
let toCurrecy = document.querySelector(".to1")
let msg = document.querySelector(".massage");



for (let select of dropDown) {
    for (cunCode in countryCode) {
        let newOption = document.createElement("option")
        newOption.innerText = cunCode;
        newOption.value = cunCode;
        if (select.name === "from" && cunCode === "USD") {
            newOption.selected = true;
        } else if (select.name === "to" && cunCode === "PKR") {
            newOption.selected = true;
        }
        select.append(newOption);
    }

    select.addEventListener("change", (evt) => {
        updatFlag(evt.target)
    });
};

const updatFlag = (element) => {
    let countryList = countryCode[element.value];
    let newSrc = `https://flagsapi.com/${countryList}/shiny/64.png`;

    let img = element.closest(".maindrop").querySelector("img");
    img.src = newSrc;
}

btn.addEventListener("click", async (evt) => {
    evt.preventDefault();
    let amount = document.querySelector("input");

    if (amount.value === "" || amount.value < 1) {
        amount.value = "1";
    }

    let from = fromCurrecy.value.toLowerCase();
    let to = toCurrecy.value.toLowerCase();

    const URL = `${main_URL}/${from}.json`;

    const response = await fetch(URL);
    const data = await response.json();

    let rate = data[from][to];

    if (!rate) {
        msg.innerText = "Exchange rate not available!";
        return;
    }

    let finalAmount = (amount.value * rate).toFixed(2);

    msg.innerText = `${amount.value} ${fromCurrecy.value} = ${finalAmount} ${toCurrecy.value}`;
});

