const bulbTop = document.querySelector(".bulb-top");
const bulbBottom = document.querySelector(".bulb-bottom");
const wirePositive = document.querySelector(".wire-positive");
const wireNegative = document.querySelector(".wire-negative");
const wireContainer = document.querySelector(".wire-container");
const switchButton = document.querySelector(".switch");
const switchButtonOn = document.querySelector(
  ".switch-container .switch-holder .switch #on"
);
const switchButtonOff = document.querySelector(
  ".switch-container .switch-holder .switch #off"
);

switchButtonOff.style.backgroundColor = "#dc0e0e73";
switchButtonOff.style.boxShadow = "0 0 10px #ff0000";

let isOn = false;
switchButton.addEventListener("click", () => {
  if (!isOn) {
    wireAnimation(true);
    bulbAnimation(true);
    switchAnimation(true);
    document.body.classList.add("on");
    isOn = true;
  } else {
    wireAnimation(false);
    bulbAnimation(false);
    switchAnimation(false);
    document.body.classList.remove("on");
    isOn = false;
  }
});

function switchAnimation(isOn) {
  if (isOn) {
    switchButton.style.borderTop = "8px solid #6a6a6c";
    switchButton.style.borderBottom = "2px solid #6a6a6c";
    switchButton.style.transition = "all 0.2s ease-in-out";
    switchButtonOn.style.backgroundColor = "#8cfc91ff";
    switchButtonOn.style.transition = "all 0.2s ease-in-out";
    switchButtonOff.style.backgroundColor = "#d6d6d831";
    switchButtonOff.style.transition = "all 0.2s ease-in-out";
    switchButtonOn.style.boxShadow = "0 0 10px #8cfc91ff";
    switchButtonOff.style.boxShadow = "none";

    isOn = true;
  } else {
    switchButton.style.borderTop = "2px solid #6a6a6c";
    switchButton.style.borderBottom = "8px solid #6a6a6c";
    switchButton.style.transition = "all 0.2s ease-in-out";
    switchButtonOn.style.backgroundColor = "#d6d6d831";
    switchButtonOn.style.transition = "all 0.2s ease-in-out";
    switchButtonOff.style.backgroundColor = "#dc0e0e73";
    switchButtonOff.style.transition = "all 0.2s ease-in-out";
    switchButtonOff.style.boxShadow = "0 0 10px #ff0000";
    switchButtonOn.style.boxShadow = "none";
    isOn = false;
  }
}

function wireAnimation(isOn) {
  if (isOn) {
    wirePositive.classList.add("on");
    wireNegative.classList.add("on");
    isOn = true;
  } else {
    wirePositive.classList.remove("on");
    wireNegative.classList.remove("on");
    isOn = false;
  }
}

function bulbAnimation(isOn) {
  if (isOn) {
    bulbTop.classList.add("on");
    bulbBottom.classList.add("on");
    isOn = true;
  } else {
    bulbTop.classList.remove("on");
    bulbBottom.classList.remove("on");
    isOn = false;
  }
}
