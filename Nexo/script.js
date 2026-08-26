let dados = {

    renda: 4200,

    meta: 1500,

    gastos: [

        {
            descricao: "Supermercado",
            categoria: "Alimentação",
            valor: 185.90,
            pagamento: "Pix",
            data: "2026-08-25"
        },

        {
            descricao: "Uber",
            categoria: "Transporte",
            valor: 32.50,
            pagamento: "Cartão",
            data: "2026-08-24"
        },

        {
            descricao: "Cinema",
            categoria: "Lazer",
            valor: 48.00,
            pagamento: "Pix",
            data: "2026-08-22"
        },

        {
            descricao: "Farmácia",
            categoria: "Saúde",
            valor: 76.40,
            pagamento: "Débito",
            data: "2026-08-20"
        },

        {
            descricao: "Internet",
            categoria: "Moradia",
            valor: 99.90,
            pagamento: "Cartão",
            data: "2026-08-18"
        }

    ]

};


const paginas = document.querySelectorAll(".pagina");

const botoesNavegacao =
    document.querySelectorAll(
        "[data-pagina]"
    );


botoesNavegacao.forEach(botao => {

    botao.addEventListener(
        "click",
        function () {

            const idPagina =
                this.getAttribute(
                    "data-pagina"
                );

            mostrarPagina(idPagina);

        }
    );

});


function mostrarPagina(idPagina) {

    // Esconde todas

    paginas.forEach(pagina => {

        pagina.classList.remove(
            "ativa"
        );

    });


    // Mostra a escolhida

    const pagina =
        document.getElementById(
            idPagina
        );

    if (pagina) {

        pagina.classList.add(
            "ativa"
        );

    }


    // Atualiza botão ativo

    document
        .querySelectorAll(".nav-item")
        .forEach(botao => {

            botao.classList.remove(
                "ativo"
            );

        });


    const botaoAtivo =
        document.querySelector(
            `.nav-item[data-pagina="${idPagina}"]`
        );

    if (botaoAtivo) {

        botaoAtivo.classList.add(
            "ativo"
        );

    }


    // Volta para o topo

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


function dinheiro(valor) {

    return new Intl.NumberFormat(
        "pt-BR",
        {
            style: "currency",
            currency: "BRL"
        }
    ).format(valor);

}


function totalGastos() {

    return dados.gastos.reduce(
        (total, gasto) => {

            return total + gasto.valor;

        },
        0
    );

}


function atualizarSaldo() {

    const total =
        totalGastos();

    const saldo =
        dados.renda - total;


    document.getElementById(
        "saldo"
    ).textContent = dinheiro(saldo);


    document.getElementById(
        "receitas"
    ).textContent =
        dinheiro(dados.renda);


    document.getElementById(
        "despesas"
    ).textContent =
        dinheiro(total);


    const economia =
        (saldo / dados.renda) * 100;


    document.getElementById(
        "economia"
    ).textContent =
        `${Math.max(0, economia).toFixed(0)}%`;

}

function calcularCategorias() {

    const categorias = {};


    dados.gastos.forEach(gasto => {

        if (
            !categorias[
                gasto.categoria
            ]
        ) {

            categorias[
                gasto.categoria
            ] = 0;

        }

        categorias[
            gasto.categoria
        ] += gasto.valor;

    });


    return categorias;

}

function mostrarCategorias() {

    const container =
        document.getElementById(
            "categorias"
        );


    const categorias =
        calcularCategorias();


    const lista =
        Object.entries(categorias)
            .sort(
                (a, b) => b[1] - a[1]
            );


    if (lista.length === 0) {

        container.innerHTML =
            "<p>Nenhum gasto registrado.</p>";

        return;

    }


    const maior =
        lista[0][1];


    container.innerHTML =
        lista.map(
            ([nome, valor]) => {

                const porcentagem =
                    (valor / maior) * 100;


                return `

                    <div class="categoria">

                        <div class="categoria-topo">

                            <span>
                                ${iconeCategoria(nome)}
                                ${nome}
                            </span>

                            <strong>
                                ${dinheiro(valor)}
                            </strong>

                        </div>


                        <div class="barra-categoria">

                            <div
                                style="
                                    width:${porcentagem}%
                                "
                            ></div>

                        </div>

                    </div>

                `;

            }
        ).join("");

}


function iconeCategoria(
    categoria
) {

    const icones = {

        "Alimentação": "🍔",

        "Transporte": "🚗",

        "Moradia": "🏠",

        "Lazer": "🎮",

        "Saúde": "💊",

        "Educação": "📚",

        "Outros": "•"

    };


    return (
        icones[categoria] ||
        "•"
    );

}

function atualizarMeta() {

    const total =
        totalGastos();


    const economia =
        Math.max(
            dados.renda - total,
            0
        );


    const porcentagem =
        Math.min(
            (economia / dados.meta) * 100,
            100
        );


    document.getElementById(
        "porcentagemMeta"
    ).textContent =
        `${Math.round(porcentagem)}%`;


    document.getElementById(
        "barraMeta"
    ).style.width =
        `${porcentagem}%`;


    const restante =
        Math.max(
            dados.meta - economia,
            0
        );


    document.getElementById(
        "textoMeta"
    ).textContent =

        restante === 0

            ? "Meta atingida! 🎉"

            : `Faltam ${dinheiro(restante)} para atingir sua meta.`;

}

function atualizarInsight() {

    const categorias =
        calcularCategorias();


    const lista =
        Object.entries(categorias)
            .sort(
                (a,b) => b[1] - a[1]
            );


    const texto =
        document.getElementById(
            "insightTexto"
        );


    if (!lista.length) {

        texto.textContent =
            "Adicione seus gastos para receber uma análise inteligente.";

        return;

    }


    const maior =
        lista[0];


    const percentual =
        (
            maior[1] /
            totalGastos()
        ) * 100;


    texto.textContent =

        `${maior[0]} representa ${percentual.toFixed(0)}% dos seus gastos.`;

}

function atualizarAnalise() {

    const total =
        totalGastos();


    const hoje =
        new Date();


    const dia =
        Math.max(
            hoje.getDate(),
            1
        );


    const media =
        total / dia;


    document.getElementById(
        "mediaDiaria"
    ).textContent =
        dinheiro(media);


    const rendaUtilizada =
        (total / dados.renda) * 100;


    document.getElementById(
        "rendaUtilizada"
    ).textContent =
        `${rendaUtilizada.toFixed(0)}%`;


    const categorias =
        calcularCategorias();


    const lista =
        Object.entries(categorias)
            .sort(
                (a,b) => b[1] - a[1]
            );


    if (lista.length) {

        document.getElementById(
            "maiorCategoria"
        ).textContent =
            lista[0][0];


        document.getElementById(
            "valorMaiorCategoria"
        ).textContent =
            dinheiro(lista[0][1]);

    }


    mostrarGraficoCategorias();

}

function mostrarGraficoCategorias() {

    const container =
        document.getElementById(
            "graficoCategorias"
        );


    const categorias =
        calcularCategorias();


    const lista =
        Object.entries(categorias)
            .sort(
                (a,b) => b[1] - a[1]
            );


    if (!lista.length) {

        container.innerHTML =
            "<p>Nenhum dado disponível.</p>";

        return;

    }


    const maior =
        lista[0][1];


    container.innerHTML =
        lista.map(
            ([nome, valor]) => {

                const largura =
                    (valor / maior) * 100;


                return `

                    <div class="grafico-item">

                        <div class="grafico-item-topo">

                            <span>
                                ${iconeCategoria(nome)}
                                ${nome}
                            </span>

                            <strong>
                                ${dinheiro(valor)}
                            </strong>

                        </div>

                        <div class="grafico-barra">

                            <div
                                style="
                                    width:${largura}%
                                "
                            ></div>

                        </div>

                    </div>

                `;

            }
        ).join("");

}

function mostrarGraficoDias() {

    const container =
        document.getElementById(
            "graficoDias"
        );


    const valores = [

        80,
        45,
        70,
        35,
        90,
        55,
        65

    ];


    const dias = [

        "Seg",
        "Ter",
        "Qua",
        "Qui",
        "Sex",
        "Sáb",
        "Dom"

    ];


    container.innerHTML = "";


    valores.forEach(
        (valor, indice) => {

            container.innerHTML += `

                <div class="dia">

                    <div
                        style="
                            height:${valor}%
                        "
                    ></div>

                    <small>
                        ${dias[indice]}
                    </small>

                </div>

            `;

        }
    );

}

function atualizarHistorico() {

    const lista =
        document.getElementById(
            "listaGastos"
        );


    document.getElementById(
        "quantidadeGastos"
    ).textContent =

        `${dados.gastos.length} registros encontrados.`;


    lista.innerHTML = "";


    const gastosOrdenados =
        [...dados.gastos]
            .reverse();


    gastosOrdenados.forEach(
        gasto => {

            lista.innerHTML += `

                <div class="gasto">

                    <div class="icone-gasto">

                        ${iconeCategoria(
                            gasto.categoria
                        )}

                    </div>


                    <div class="info-gasto">

                        <strong>
                            ${gasto.descricao}
                        </strong>

                        <small>

                            ${gasto.categoria}
                            •
                            ${gasto.pagamento}

                        </small>

                    </div>


                    <div class="valor-gasto">

                        - ${dinheiro(gasto.valor)}

                    </div>

                </div>

            `;

        }
    );

}

function atualizarPrevisao() {

    const total =
        totalGastos();


    const hoje =
        new Date();


    const diaAtual =
        hoje.getDate();


    const diasNoMes =
        new Date(
            hoje.getFullYear(),
            hoje.getMonth() + 1,
            0
        ).getDate();


    const restantes =
        diasNoMes - diaAtual;


    const media =
        diaAtual > 0
            ? total / diaAtual
            : 0;


    const projetado =
        total +
        (media * restantes);


    const saldoPrevisto =
        dados.renda -
        projetado;


    document.getElementById(
        "previsaoMedia"
    ).textContent =
        dinheiro(media);


    document.getElementById(
        "diasRestantes"
    ).textContent =
        restantes;


    document.getElementById(
        "gastoProjetado"
    ).textContent =
        dinheiro(projetado);


    document.getElementById(
        "saldoPrevisto"
    ).textContent =
        dinheiro(saldoPrevisto);


    document.getElementById(
        "textoPrevisao"
    ).textContent =

        saldoPrevisto >= 0

            ? "Mantendo seu ritmo atual, você termina o mês no azul."

            : "Seu ritmo atual pode comprometer seu orçamento.";

}

document
    .getElementById(
        "formularioGasto"
    )
    .addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const gasto = {

                descricao:
                    document.getElementById(
                        "descricaoGasto"
                    ).value,

                categoria:
                    document.getElementById(
                        "categoriaGasto"
                    ).value,

                valor:
                    Number(
                        document.getElementById(
                            "valorGasto"
                        ).value
                    ),

                pagamento:
                    document.getElementById(
                        "pagamentoGasto"
                    ).value,

                data:
                    document.getElementById(
                        "dataGasto"
                    ).value

            };


            if (
                !gasto.descricao ||
                !gasto.valor ||
                gasto.valor <= 0
            ) {

                return;

            }


            dados.gastos.push(
                gasto
            );


            atualizarTudo();


            mostrarNotificacao();


            this.reset();


            mostrarPagina(
                "pagina-inicio"
            );

        }
    );

function mostrarNotificacao() {

    const notificacao =
        document.getElementById(
            "notificacao"
        );


    notificacao.classList.add(
        "mostrar"
    );


    setTimeout(
        () => {

            notificacao.classList.remove(
                "mostrar"
            );

        },
        2200
    );

}

let saldoOculto = false;


document
    .getElementById(
        "botaoSaldo"
    )
    .addEventListener(
        "click",
        function() {

            saldoOculto =
                !saldoOculto;


            if (saldoOculto) {

                document.getElementById(
                    "saldo"
                ).textContent =
                    "••••••";

            } else {

                atualizarSaldo();

            }

        }
    );

function atualizarTudo() {

    atualizarSaldo();

    mostrarCategorias();

    atualizarMeta();

    atualizarInsight();

    atualizarAnalise();

    mostrarGraficoDias();

    atualizarHistorico();

    atualizarPrevisao();

}

atualizarTudo();