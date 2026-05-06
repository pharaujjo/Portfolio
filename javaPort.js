

let titulo = document.querySelector('#h1-inicio');
const strText = titulo.textContent;
const splitText = strText.split("");
titulo.textContent = "";

for (var i=0; i <splitText.length; i++){
    titulo.innerHTML += "<span>" + splitText[i] + "</span>";
}

let char = 0;
let timer = setInterval(onTick, 130);

function onTick () {
    const span = titulo.querySelectorAll('span')[char];
    span.classList.add ('fade');
    char++;

    if(char >= splitText.length) {
        complete ();
        return;
    }
}

function complete() {
    clearInterval(timer);
    timer = null;
}

const myObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        } else {
            entry.target.classList.remove('show');
        }
    });
});

const elements = document.querySelectorAll('.hidden');
elements.forEach((element) => myObserver.observe(element));