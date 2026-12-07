function color() {
    let t = document.getElementById("title");
    t.style.color = "blue";
}

function show() {
    let list = [
        "rilak.jpg",
        "kori.jpg",
        "tori.jpg",
        "koguma.jpg",
        "neko.jpg"
    ];
    let s = document.getElementById("menu");
    let p = document.getElementById("pic");
    p.src = list[s.selectedIndex];
}
