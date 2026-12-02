const toggle = document.getElementById("billingToggle");

const prices = document.querySelectorAll(".price");

const periods = document.querySelectorAll(".period");

toggle.addEventListener("change", function() {

    prices.forEach((price, index) => {

        if (toggle.checked) {
            price.textContent = price.dataset.yearly;
            periods[index].textContent = "/year";
        } 
        else {
            price.textContent = price.dataset.monthly;
            periods[index].textContent = "/month";
        }

    });

});