for(let i = 0; i < 10; i++) {
    div1.innerHTML += "<span>" + i + "</span>";
}
var n = Math.floor(Math.random() * 10);
console.log(n);
for(let i = 0; i < 10; i++) {
    div2.innerHTML += "<button>" + i + "</button>";
    div2.innerHTML += `<button onclick="if(${i} === ${n}) { alert('You clicked the correct button!'); }">${i}</button>`;
}