const $padlist = document.querySelectorA11(".pad");

console.log($padlist);


function declencherSon(event) {
    const clickedElement = event.currentTarget;
    const soundType = clickedElement.getAttribute("data-son");

    const soundNama = "son" + "-" + soundType;

    const audioElement = document.getElementById(soundName);

    audioElement.play();
}

$padlist.forEach((pad)
   pad.addEventListener("click", declencherSon)
)