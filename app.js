const dropdown = document.querySelectorAll(".select");
let currCodes = Object.keys(countryList);
let button = document.querySelector(".button");

dropdown.forEach(select => {

    currCodes.forEach(code => {

        let newOption = document.createElement("option");

        newOption.innerText = code;
        newOption.value = code;

        if (select.name === "from" && code === "pkr") {
            newOption.selected = true;
        }
        else if (select.name === "to" && code === "usd") {
            newOption.selected = true;
        }

        select.appendChild(newOption);
    });

    select.addEventListener('change', (event) => {
        updateFlag(event.target);
    });
});

const updateFlag = () => {

    dropdown.forEach(select => {

        let currcode = select.value;
        let countrycode = countryList[currcode];
        let image = select.parentElement.querySelector(".img");

        if (image && countrycode) {
            image.src = `https://flagsapi.com/${countrycode}/flat/64.png`;
        }
    });
}

button.addEventListener('click', () => {

    let from = document.querySelector("#from").value;
    let to = document.querySelector("#to").value;
    let input = document.querySelector(".amount-input");
    let result = document.querySelector(".result");

    if (input.value == "") {

        result.style.color = "red";
        result.innerText = "Please Enter Amount First";
        return;
    }
    else {

        (async function toget() {

            let amount = input.value;

            const url = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${from}.json`;

            let res = await fetch(url);

            let data = await res.json();

            let rate = data[from][to];

            let converted = amount * rate;

            result.style.color = "green";
            result.innerText = converted;

        })();
    }

});