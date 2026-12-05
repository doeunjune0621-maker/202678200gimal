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
        info.innerHTML = "<h3>리락쿠마</h3><p>특징: 느긋한 갈색 곰, 등에 지퍼가 있음<br>좋아하는 것: 경단, 핫케이크</p>";
    } else if (idx == 1) {
        info.innerHTML = "<h3>코리락쿠마</h3><p>특징: 빨간 단추가 달린 하얀 곰<br>좋아하는 것: 딸기, 사과, 장난치기</p>";
    } else if (idx == 2) {
        info.innerHTML = "<h3>키이로이토리</h3><p>특징: 부지런한 노란 병아리<br>좋아하는 것: 청소, 저축</p>";
    } else if (idx == 3) {
        info.innerHTML = "<h3>차이로이코구마</h3><p>특징: 가슴에 하얀 털이 있는 아기 곰<br>좋아하는 것: 벌꿀</p>";
    } else {
        info.innerHTML = "<h3>아와와네코</h3><p>특징: 연보라색 고양이 캐릭터<br>좋아하는 것: 거품 놀이, 낮잠</p>";
    }
}
