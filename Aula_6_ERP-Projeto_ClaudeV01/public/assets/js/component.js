/////////////////////////////////////////
// CARREGAR COMPONENTES
/////////////////////////////////////////

function carregarComponente(id, arquivo) {

    return fetch(arquivo)
        .then(response => response.text())
        .then(data => {

            document.getElementById(id).innerHTML = data;

        });

}


/////////////////////////////////////////
// CRIAR VLIBRAS
/////////////////////////////////////////

function carregarVLibras() {

    // evita duplicação
    if(document.getElementById("vlibras-script")){
        return;
    }

    /////////////////////////////////////////
    // DIV PRINCIPAL
    /////////////////////////////////////////

    const divPrincipal =
        document.createElement("div");

    divPrincipal.setAttribute("vw", "");

    divPrincipal.classList.add("enabled");


    /////////////////////////////////////////
    // BOTÃO
    /////////////////////////////////////////

    const botao =
        document.createElement("div");

    botao.setAttribute(
        "vw-access-button",
        ""
    );

    botao.classList.add("active");


    /////////////////////////////////////////
    // WRAPPER
    /////////////////////////////////////////

    const wrapper =
        document.createElement("div");

    wrapper.setAttribute(
        "vw-plugin-wrapper",
        ""
    );


    /////////////////////////////////////////
    // TOPO
    /////////////////////////////////////////

    const topo =
        document.createElement("div");

    topo.classList.add(
        "vw-plugin-top-wrapper"
    );


    /////////////////////////////////////////
    // MONTA
    /////////////////////////////////////////

    wrapper.appendChild(topo);

    divPrincipal.appendChild(botao);

    divPrincipal.appendChild(wrapper);

    document.body.appendChild(divPrincipal);


    /////////////////////////////////////////
    // SCRIPT
    /////////////////////////////////////////

    const script =
        document.createElement("script");

    script.src =
        "https://vlibras.gov.br/app/vlibras-plugin.js";

    script.id =
        "vlibras-script";


    /////////////////////////////////////////
    // INICIALIZA
    /////////////////////////////////////////

    script.onload = function(){

        new window.VLibras.Widget(
            "https://vlibras.gov.br/app"
        );

    };

    document.body.appendChild(script);

}


/////////////////////////////////////////
// TEMA
/////////////////////////////////////////

function iniciarTema() {

    const temaBtn =
        document.getElementById("temaBtn");

    if(!temaBtn){
        return;
    }

    /////////////////////////////////////////
    // RECUPERA TEMA
    /////////////////////////////////////////

    const temaSalvo =
        localStorage.getItem("tema");

    /////////////////////////////////////////
    // APLICA DARK
    /////////////////////////////////////////

    if(temaSalvo === "dark"){

        document.body.classList.add("dark");

        temaBtn.checked = true;

    }

    /////////////////////////////////////////
    // EVENTO SWITCH
    /////////////////////////////////////////

    temaBtn.addEventListener(
        "change",
        () => {

            document.body.classList.toggle(
                "dark"
            );

            /////////////////////////////////////////
            // SALVAR
            /////////////////////////////////////////

            if(
                document.body.classList.contains(
                    "dark"
                )
            ){

                localStorage.setItem(
                    "tema",
                    "dark"
                );

            }else{

                localStorage.setItem(
                    "tema",
                    "light"
                );

            }

        }
    );

}


/////////////////////////////////////////
// EXECUTAR
/////////////////////////////////////////

document.addEventListener(
    "DOMContentLoaded",
    async () => {

        /////////////////////////////////////////
        // CARREGA COMPONENTES
        /////////////////////////////////////////

        await carregarComponente(
            "header",
            "../components/header.html"
        );

        await carregarComponente(
            "footer",
            "../components/footer.html"
        );

        /////////////////////////////////////////
        // INICIA TEMA
        /////////////////////////////////////////

        iniciarTema();

        /////////////////////////////////////////
        // VLibras
        /////////////////////////////////////////

        carregarVLibras();

    }
);