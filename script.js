const filtros = document.querySelectorAll(".filtro");
const cards = document.querySelectorAll(".card-serie");
filtros.forEach(botao => {
    botao.addEventListener("click", () => {
        const generoSelecionado = botao.dataset.filtro;

        cards.forEach(card => {
            const generosCard = card.dataset.genero;

            if (generoSelecionado === "Todos" || generosCard.includes(generoSelecionado)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
});

const modal = document.getElementById("modal-serie");
const modalImgBackground = document.querySelector(".modal-background");
const modalTitulo = document.getElementById("modal-titulo");
const modalSinopse = document.getElementById("modal-sinopse");
const btnFechar = document.getElementById("fechar-modal");
const btnTrailer = document.getElementById("btn-trailer");

cards.forEach(card => {
    card.addEventListener("click", () => {
        const imagemSrc = card.querySelector("img").src;
        const titulo = card.querySelector("h3").innerText;
        const descricao = card.querySelector(".descricao").innerText;
        const linkTrailer = card.dataset.link || "#"; 
        modalImgBackground.style.backgroundImage = `url('${imagemSrc}')`;
        modalTitulo.innerText = titulo;
        modalSinopse.innerText = descricao;
        btnTrailer.href = linkTrailer;
        modal.style.display = "block";
        document.body.style.overflow = "hidden";
    });
});

btnFechar.addEventListener("click", () => {
    modal.style.display = "none";
    document.body.style.overflow = "auto";
});

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
        document.body.style.overflow = "auto";
    }
});

 const inputPesquisa = document.getElementById("pesquisa");
    inputPesquisa.addEventListener("input", () => {
        const texto = inputPesquisa.value.toLowerCase();

        cards.forEach(card => {
            const titulo = card.querySelector("h3").innerText.toLowerCase();
            const genero = card.dataset.genero.toLowerCase();

            if (titulo.includes(texto) || genero.includes(texto)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
    filtros.forEach(botao => {
        botao.addEventListener("click", () => {
            const generoSelecionado = botao.dataset.filtro.toLowerCase();
            inputPesquisa.value = "";

            cards.forEach(card => {
                const generoCard = card.dataset.genero.toLowerCase();

                if (
                    generoSelecionado === "todos" ||
                    generoCard.includes(generoSelecionado)
                ) {
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }
            });
        });
    });