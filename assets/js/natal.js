(() => {
    // Horário de Brasília. A campanha termina na virada para 1º de janeiro.
    const inicio = Date.parse("2026-12-01T00:00:00-03:00");
    const fim = Date.parse("2027-01-01T00:00:00-03:00");
    const chaveSessao = "disc-boas-festas-2026";
    const logos = Array.from(document.querySelectorAll("[data-natal-src]"), logo => ({
        elemento: logo,
        original: logo.getAttribute("src")
    }));
    const modal = document.querySelector(".natal-modal");
    let iniciouCampanha = false;
    let timer;

    function criarNeve() {
        const camada = document.createElement("div");
        camada.className = "natal-neve";
        camada.setAttribute("aria-hidden", "true");

        for (let indice = 0; indice < 32; indice++) {
            const cristal = indice % 5 === 0;
            const floco = document.createElement("span");
            const duracao = 14 + Math.random() * 11;

            floco.className = cristal
                ? "natal-floco natal-floco--cristal"
                : "natal-floco natal-floco--neve";
            if (cristal) floco.textContent = "\u2744\uFE0E";
            floco.style.setProperty("--posicao", `${(indice + Math.random()) / 32 * 100}%`);
            floco.style.setProperty("--tamanho", `${cristal ? 10 + Math.random() * 7 : 2 + Math.random() * 4}px`);
            floco.style.setProperty("--opacidade", 0.52 + Math.random() * 0.33);
            floco.style.setProperty("--duracao", `${duracao}s`);
            floco.style.setProperty("--atraso", `-${duracao * Math.random()}s`);
            floco.style.setProperty("--deriva", `${-48 + Math.random() * 96}px`);
            floco.style.setProperty("--giro", `${-100 + Math.random() * 200}deg`);
            camada.append(floco);
        }

        return camada;
    }

    function exibirSaudacao() {
        if (!modal || typeof modal.showModal !== "function") return;

        try {
            if (sessionStorage.getItem(chaveSessao)) return;
        } catch {
            // Com o armazenamento bloqueado, abre uma vez nesta página.
        }

        const logoModal = modal.querySelector("[data-src]");
        logoModal.src = logoModal.dataset.src;
        const neve = criarNeve();
        modal.addEventListener("click", event => {
            if (event.target === modal) modal.close();
        });
        modal.addEventListener("close", () => neve.remove(), { once: true });
        document.body.append(neve);
        modal.showModal();

        try {
            sessionStorage.setItem(chaveSessao, "1");
        } catch {
            // A campanha já foi iniciada nesta página.
        }
    }

    function atualizarCampanha() {
        clearTimeout(timer);
        const agora = Date.now();

        if (agora < inicio) {
            timer = setTimeout(atualizarCampanha, Math.min(inicio - agora, 2147483647));
            return;
        }

        if (agora >= fim) {
            if (iniciouCampanha) {
                logos.forEach(({ elemento, original }) => {
                    elemento.src = original;
                    delete elemento.dataset.natalActive;
                });
                iniciouCampanha = false;
            }
            if (modal?.open) modal.close();
            return;
        }

        if (!iniciouCampanha) {
            iniciouCampanha = true;
            if (logos.length) {
                const logoNatal = new Image();
                logoNatal.addEventListener("load", () => {
                    if (Date.now() < fim) {
                        logos.forEach(({ elemento }) => {
                            elemento.src = logoNatal.src;
                            elemento.dataset.natalActive = "";
                        });
                    }
                }, { once: true });
                logoNatal.src = logos[0].elemento.dataset.natalSrc;
            }
            exibirSaudacao();
        }

        timer = setTimeout(atualizarCampanha, Math.min(fim - agora, 2147483647));
    }

    atualizarCampanha();
    window.addEventListener("pageshow", atualizarCampanha);
    document.addEventListener("visibilitychange", () => {
        if (!document.hidden) atualizarCampanha();
    });
})();
