console.log("dunaday.js carregou");

// Some com o texto inicial ao rolar a página
window.addEventListener("scroll", function() {
    const inicio = document.querySelector(".inicio");
    inicio.style.opacity = window.scrollY > 100 ? "0" : "1";
});

// Dados dos filmes (a chave deve ser igual ao data-filme do HTML)
const filmes = {
    doomsday: {
        titulo: "VINGADORES: DOUTOR DESTINO\n\nQuando o colapso do multiverso coloca três realidades distintas em rota de colisão, os Vingadores, o Quarteto Fantástico e os X-Men precisam superar suas diferenças e unir forças pela primeira vez para evitar o fim de tudo. Em meio ao caos, surge Victor von Doom, o implacável Doutor Destino, que pretende usar sua mente brilhante e poderes sombrios não apenas para dominar a existência, mas para reescrever a realidade à sua própria imagem, forçando os maiores heróis da Terra a encarar uma batalha desesperada onde salvar um mundo pode custar o sacrifício definitivo de todos os outros.",
        descricao: ""
    },
    duna: {
        titulo: "DUNA: PARTE TRÊS\n\nQuase duas décadas após conquistar o trono e mergulhar o universo em uma sangrenta Guerra Santa, o Imperador Paul Atreides enfrenta o peso devastador do poder absoluto. Assombrado por visões sombrias da queda de seu império e envolvido em uma teia mortal de conspirações políticas e fanatismo religioso que coloca Chani no centro de um grande mistério, Paul vê antigos aliados retornarem e novos inimigos surgirem nas sombras. Agora, no capítulo final da trilogia de Denis Villeneuve, o Messias de Arrakis precisará encarar o verdadeiro preço de sua ascensão, e decidir até onde está disposto a ir para proteger o destino daqueles que ama.",
        descricao: ""
    }
};

const cartazes = document.querySelectorAll(".cartaz");
const caixaDescricao = document.querySelector(".descricao");
const tituloDescricao = caixaDescricao.querySelector("h2");
const textoDescricao = caixaDescricao.querySelector("p");

cartazes.forEach(function(cartaz) {

    cartaz.addEventListener("mouseenter", function() {
        const filme = filmes[cartaz.dataset.filme];
        if (!filme) return;

        tituloDescricao.textContent = filme.titulo;
        textoDescricao.textContent = filme.descricao;

        caixaDescricao.classList.add("ativa");
        document.body.classList.add("filme-em-foco");
    });

    cartaz.addEventListener("mouseleave", function() {
        caixaDescricao.classList.remove("ativa");
        document.body.classList.remove("filme-em-foco");
    });

});

const mapa = document.getElementById("mapa");
const statusMapa = document.getElementById("mapa-status");

function mapaIndisponivel() {
    statusMapa.innerHTML = 'Não foi possível detectar sua cidade. <a href="https://www.google.com/maps/search/cinemas" target="_blank" rel="noopener">Buscar cinemas no Google Maps</a>';
}

fetch("https://ipwho.is/")
    .then(function(resposta) { return resposta.json(); })
    .then(function(dados) {
        if (!dados.success) throw new Error("Falha ao localizar o IP");

        const local = [dados.city, dados.region, dados.country].filter(Boolean).join(", ");

        mapa.src = "https://maps.google.com/maps?q=" + encodeURIComponent("cinemas em " + local) + "&z=12&output=embed";
        mapa.hidden = false;
        statusMapa.textContent = "Cinemas em " + dados.city + ":";
    })
    .catch(mapaIndisponivel);