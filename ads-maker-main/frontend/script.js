// ================= GET ELEMENTS =================
const templateList = document.getElementById("templateList");

const poster = document.getElementById("poster");
const posterShop = document.getElementById("posterShop");
const posterD1 = document.getElementById("posterD1");
const posterD2 = document.getElementById("posterD2");

const shopName = document.getElementById("shopName");
const detail1 = document.getElementById("detail1");
const detail2 = document.getElementById("detail2");

const shopColor = document.getElementById("shopColor");
const detailColor = document.getElementById("detailColor");

const shopSize = document.getElementById("shopSize");
const detailSize = document.getElementById("detailSize");

const downloadBtn = document.getElementById("downloadBtn");

// ================= TEMPLATE AUTO LOAD =================
// ================= TEMPLATE AUTO LOAD (JPG + JPEG) =================
const TOTAL_TEMPLATES = 100;
const IMAGE_EXTENSIONS = ["jpg", "jpeg"];

for (let i = 1; i <= TOTAL_TEMPLATES; i++) {
  IMAGE_EXTENSIONS.forEach(ext => {
    const img = new Image();
    img.src = `assets/templates/template${i}.${ext}`;
    img.alt = `Template ${i}`;

    img.onload = () => {
      img.onclick = () => setTemplate(i, ext);
      templateList.appendChild(img);
    };

    img.onerror = () => {
      /* ignore if file does not exist */
    };
  });
}



// ================= TEXT INPUT =================
shopName.oninput = () => posterShop.innerText = shopName.value;
detail1.oninput = () => posterD1.innerText = detail1.value;
detail2.oninput = () => posterD2.innerText = detail2.value;

// ================= COLOR =================
shopColor.oninput = () => posterShop.style.color = shopColor.value;

detailColor.oninput = () => {
  posterD1.style.color = detailColor.value;
  posterD2.style.color = detailColor.value;
};

// ================= FONT SIZE =================
shopSize.oninput = () =>
  posterShop.style.fontSize = shopSize.value + "px";

detailSize.oninput = () => {
  posterD1.style.fontSize = detailSize.value + "px";
  posterD2.style.fontSize = detailSize.value + "px";
};

// ================= FONT FAMILY =================
function setShopFont(font) {
  posterShop.style.fontFamily = font;
}

function setDetailFont(font) {
  posterD1.style.fontFamily = font;
  posterD2.style.fontFamily = font;
}

// ================= TEMPLATE APPLY =================
function setTemplate(num, ext = "jpg") {
  poster.style.backgroundImage =
    `url('assets/templates/template${num}.${ext}')`;
  poster.style.backgroundSize = "cover";
  poster.style.backgroundPosition = "center";
}



// ================= DOWNLOAD =================
downloadBtn.onclick = () => {
  html2canvas(poster, { scale: 2 }).then(canvas => {
    const link = document.createElement("a");
    link.download = "poster.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  });
};
