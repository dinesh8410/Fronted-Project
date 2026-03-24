let hr = document.getElementById('hour');
let min = document.getElementById('minute');
let sec = document.getElementById('second');

function displayTime() {
    let date = new Date();

    let hh = date.getHours();
    let mm = date.getMinutes();
    let ss = date.getSeconds();
    
    let hRotation = 30 * hh + mm / 2; // 360/12 = 30
    let mRotation = 6 * mm;           // 360/60 = 6
    let sRotation = 6 * ss;           // 360/60 = 6

    hr.style.transform = `translate(-50%, 0) rotate(${hRotation}deg)`;
    min.style.transform = `translate(-50%, 0) rotate(${mRotation}deg)`;
    sec.style.transform = `translate(-50%, 0) rotate(${sRotation}deg)`;
}

setInterval(displayTime, 1000);
displayTime(); // initial call
