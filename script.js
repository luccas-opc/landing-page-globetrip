

 const botao = document.getElementById("btmSaibaMais");

 botao.addEventListener("click", () => {
    window.scrollTo({
     top:document.querySelector(".info").offsetTop,
     behavior:"smooth"
    });
});