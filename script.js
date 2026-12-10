let count = 0;
let heading = document.querySelector("#count");
let increase = document.querySelector("#increase");
let decrease = document.querySelector("#decrease");
let reset = document.querySelector("#reset");

increase.addEventListener("mouseover", () => {
    count++;
    heading.textContent = count;
});

decrease.addEventListener("mouseover", () => {
    count--;
    heading.textContent = count;
});

reset.addEventListener("mouseover", () => {
    count = 0;
    heading.textContent = count;
});

