let changed = false;

function changeTitleColor() {
    let t = document.getElementById("mainTitle");
    if (changed == false) {
        t.style.color = "blue";
        changed = true;
    } else {
        t.style.color = "brown";
        changed = false;
    }
}

function showProfile() {
    let sel = document.getElementById("charSelect");
    let idx = sel.selectedIndex;

    let imgs = [
        "images/rilak.jpg",
        "images/kori.jpg",
        "images/tori.jpg",
        "images/koguma.jpg",
        "images/neko.jpg"
    ];

    let img = document.getElementById("charImg");
    let info = document.getElementById("charInfo");

    img.src = imgs[idx];

    if (idx == 0) {
        info.innerHTML = "<p>리락쿠마: 느긋한 갈색 곰, 좋아하는 것 경단·핫케이크</p>";
    } else if (idx == 1) {
        info.innerHTML = "<p>코리락쿠마: 빨간 단추가 달린 하얀 곰, 좋아하는 것 딸기·사과</p>";
    } else if (idx == 2) {
        info.innerHTML = "<p>키이로이토리: 부지런한 노란 병아리, 좋아하는 것 청소·저축</p>";
    } else if (idx == 3) {
        info.innerHTML = "<p>차이로이코구마: 가슴에 하얀 털이 있는 아기 곰, 좋아하는 것 벌꿀</p>";
    } else {
        info.innerHTML = "<p>아와와네코: 연보라색 고양이 캐릭터, 좋아하는 것 거품 놀이·낮잠</p>";
    }
}
