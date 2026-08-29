// ========================================
// VARIÁVEIS
// ========================================

let tipoAtual = "cliente";
let encomendaEmEdicao = null;


// ========================================
// NAVEGAÇÃO PRINCIPAL
// ========================================

function mostrarPagina(paginaId) {

    const paginas = document.querySelectorAll("main");

    paginas.forEach(function(pagina) {
        pagina.classList.add("escondida");
    });

    const pagina = document.getElementById(paginaId);

    if (pagina) {
        pagina.classList.remove("escondida");
    }

    if (paginaId === "encomendas") {
        mostrarEncomendas();
    }
}


// ========================================
// MENU DAS ENCOMENDAS
// ========================================

function mostrarSubPagina(subPaginaId) {

    const subPaginas =
        document.querySelectorAll(".subPagina");

    subPaginas.forEach(function(pagina) {
        pagina.classList.add("escondida");
    });

    const pagina =
        document.getElementById(subPaginaId);

    if (pagina) {
        pagina.classList.remove("escondida");
    }
}


// ========================================
// VOLTAR AO MENU DAS ENCOMENDAS
// ========================================

function voltarMenuEncomendas() {

    const subPaginas =
        document.querySelectorAll(".subPagina");

    subPaginas.forEach(function(pagina) {
        pagina.classList.add("escondida");
    });
}


// ========================================
// CLIENTE / RESTAURAÇÃO
// ========================================

function selecionarTipo(tipo) {

    tipoAtual = tipo;

    const cliente =
        document.getElementById("tipoCliente");

    const restauracao =
        document.getElementById("tipoRestauracao");


    if (cliente) {
        cliente.classList.remove(
            "tipoSelecionado"
        );
    }


    if (restauracao) {
        restauracao.classList.remove(
            "tipoSelecionado"
        );
    }


    if (tipo === "cliente") {

        if (cliente) {
            cliente.classList.add(
                "tipoSelecionado"
            );
        }

    } else {

        if (restauracao) {
            restauracao.classList.add(
                "tipoSelecionado"
            );
        }

    }
}


// ========================================
// ABRIR / FECHAR CATEGORIAS
// ========================================

function abrirCategoria(categoriaId) {

    const categoria =
        document.getElementById(categoriaId);

    if (categoria) {
        categoria.classList.toggle(
            "escondida"
        );
    }
}


// ========================================
// CALCULAR TOTAL DA ENCOMENDA
// ========================================

function calcularTotal() {

    const produtos =
        document.querySelectorAll(
            ".itemPedido input[type='number']"
        );

    let total = 0;


    produtos.forEach(function(input) {

        const quantidade =
            Number(input.value) || 0;

        const preco =
            Number(input.dataset.preco) || 0;

        total += quantidade * preco;

    });


    const totalElemento =
        document.getElementById("total");


    if (totalElemento) {

        totalElemento.textContent =
            total
                .toFixed(2)
                .replace(".", ",");

    }
}


// ========================================
// ATUALIZAR TOTAL AUTOMATICAMENTE
// ========================================

document.addEventListener(
    "input",
    function(event) {

        if (
            event.target.matches(
                ".itemPedido input"
            )
        ) {

            calcularTotal();

        }

    }
);


// ========================================
// GUARDAR NOVA ENCOMENDA
// ========================================

function guardarEncomenda() {

    // Se estamos a alterar uma encomenda
    if (encomendaEmEdicao !== null) {

        guardarAlteracaoEncomenda();

        return;
    }


    const nomeElemento =
        document.getElementById(
            "nomeCliente"
        );

    const contactoElemento =
        document.getElementById(
            "contactoCliente"
        );

    const horaElemento =
        document.getElementById(
            "horaLevantamento"
        );

    const observacoesElemento =
        document.getElementById(
            "observacoes"
        );


    const nome =
        nomeElemento
            ? nomeElemento.value.trim()
            : "";


    const contacto =
        contactoElemento
            ? contactoElemento.value.trim()
            : "";


    const hora =
        horaElemento
            ? horaElemento.value
            : "";


    const observacoes =
        observacoesElemento
            ? observacoesElemento.value.trim()
            : "";


    // -----------------------------
    // VALIDAÇÕES
    // -----------------------------

    if (nome === "") {

        alert(
            "Por favor, indique o nome."
        );

        return;
    }


    if (hora === "") {

        alert(
            "Por favor, indique a hora."
        );

        return;
    }


    // -----------------------------
    // RECOLHER PRODUTOS
    // -----------------------------

    const inputs =
        document.querySelectorAll(
            ".itemPedido input"
        );


    const pedido = [];

    let total = 0;


    inputs.forEach(function(input) {

        const quantidade =
            Number(input.value) || 0;


        if (quantidade > 0) {

            const nomeProduto =
                input.dataset.produto;


            const preco =
                Number(input.dataset.preco) || 0;


            const subtotal =
                quantidade * preco;


            pedido.push({

                nome: nomeProduto,

                quantidade: quantidade,

                preco: preco,

                subtotal: subtotal

            });


            total += subtotal;

        }

    });


    if (pedido.length === 0) {

        alert(
            "Escolha pelo menos um produto."
        );

        return;
    }


    // -----------------------------
    // CRIAR ENCOMENDA
    // -----------------------------

    const encomenda = {

        id: Date.now(),
        data: new Date().toISOString().split("T")[0],
        tipo: tipoAtual,

        nome: nome,

        contacto: contacto,

        hora: hora,

        observacoes: observacoes,

        pedido: pedido,

        total: total,

        feita: false

    };


    let encomendas =
        JSON.parse(
            localStorage.getItem(
                "encomendas"
            )
        ) || [];


    encomendas.push(encomenda);


    localStorage.setItem(
        "encomendas",
        JSON.stringify(encomendas)
    );


    alert(
        "✅ Encomenda registada!"
    );


    // Fica na página para poder
    // inserir outra encomenda.

    limparFormulario();
}


// ========================================
// LIMPAR FORMULÁRIO
// ========================================

function limparFormulario() {

    const nome =
        document.getElementById(
            "nomeCliente"
        );

    const contacto =
        document.getElementById(
            "contactoCliente"
        );

    const hora =
        document.getElementById(
            "horaLevantamento"
        );

    const observacoes =
        document.getElementById(
            "observacoes"
        );


    if (nome) {
        nome.value = "";
    }


    if (contacto) {
        contacto.value = "";
    }


    if (hora) {
        hora.value = "";
    }


    if (observacoes) {
        observacoes.value = "";
    }


    document
        .querySelectorAll(
            ".itemPedido input"
        )
        .forEach(function(input) {

            input.value = 0;

        });


    tipoAtual = "cliente";


    selecionarTipo("cliente");


    encomendaEmEdicao = null;


    const botao =
        document.querySelector(
            "#novaEncomenda > button:last-child"
        );


    if (botao) {

        botao.textContent =
            "✅ Registar encomenda";

    }


    calcularTotal();
}


// ========================================
// MOSTRAR ESTADO DAS ABAS
// ========================================

function mostrarEstado(
    tipo,
    estado
) {

    const porFazer =
        document.getElementById(
            tipo + "PorFazer"
        );


    const feitas =
        document.getElementById(
            tipo + "Feitas"
        );


    if (!porFazer || !feitas) {
        return;
    }


    if (estado === "porFazer") {

        porFazer.classList.remove(
            "escondida"
        );

        feitas.classList.add(
            "escondida"
        );

    } else {

        porFazer.classList.add(
            "escondida"
        );

        feitas.classList.remove(
            "escondida"
        );

    }


    const section =
        porFazer.closest(
            ".subPagina"
        );


    if (section) {

        const botoes =
            section.querySelectorAll(
                ".abas button"
            );


        botoes.forEach(
            function(botao) {

                botao.classList.remove(
                    "abaAtiva"
                );

            }
        );


        if (estado === "porFazer") {

            if (botoes[0]) {
                botoes[0].classList.add(
                    "abaAtiva"
                );
            }

        } else {

            if (botoes[1]) {
                botoes[1].classList.add(
                    "abaAtiva"
                );
            }

        }

    }
}


// ========================================
// ESTADO DA PRODUÇÃO
// ========================================

function mostrarEstadoProducao(
    estado
) {

    const porFazer =
        document.getElementById(
            "producaoPorFazer"
        );


    const feitas =
        document.getElementById(
            "producaoFeitas"
        );


    if (!porFazer || !feitas) {
        return;
    }


    if (estado === "porFazer") {

        porFazer.classList.remove(
            "escondida"
        );

        feitas.classList.add(
            "escondida"
        );

    } else {

        porFazer.classList.add(
            "escondida"
        );

        feitas.classList.remove(
            "escondida"
        );

    }


    const section =
        porFazer.closest(
            ".subPagina"
        );


    if (section) {

        const botoes =
            section.querySelectorAll(
                ".abas button"
            );


        botoes.forEach(
            function(botao) {

                botao.classList.remove(
                    "abaAtiva"
                );

            }
        );


        if (estado === "porFazer") {

            if (botoes[0]) {
                botoes[0].classList.add(
                    "abaAtiva"
                );
            }

        } else {

            if (botoes[1]) {
                botoes[1].classList.add(
                    "abaAtiva"
                );
            }

        }

    }
}


// ========================================
// MOSTRAR ENCOMENDAS
// ========================================

function mostrarEncomendas() {

    const encomendas =
        JSON.parse(
            localStorage.getItem(
                "encomendas"
            )
        ) || [];


    // CLIENTES

    const clientesPorFazer =
        encomendas.filter(
            function(e) {

                return (
                    e.tipo === "cliente" &&
                    !e.feita
                );

            }
        );


    const clientesFeitas =
        encomendas.filter(
            function(e) {

                return (
                    e.tipo === "cliente" &&
                    e.feita
                );

            }
        );


    // RESTAURAÇÃO

    const restauracaoPorFazer =
        encomendas.filter(
            function(e) {

                return (
                    e.tipo === "restauracao" &&
                    !e.feita
                );

            }
        );


    const restauracaoFeitas =
        encomendas.filter(
            function(e) {

                return (
                    e.tipo === "restauracao" &&
                    e.feita
                );

            }
        );


    mostrarLista(
        "clientesPorFazer",
        clientesPorFazer,
        false
    );


    mostrarLista(
        "clientesFeitas",
        clientesFeitas,
        true
    );


    mostrarLista(
        "restauracaoPorFazer",
        restauracaoPorFazer,
        false
    );


    mostrarLista(
        "restauracaoFeitas",
        restauracaoFeitas,
        true
    );


    calcularProducao(
        encomendas
    );
}


// ========================================
// MOSTRAR LISTA
// ========================================

function mostrarLista(
    elementoId,
    encomendas,
    feita
) {

    const elemento =
        document.getElementById(
            elementoId
        );


    if (!elemento) {
        return;
    }


    elemento.innerHTML = "";


    if (encomendas.length === 0) {

        elemento.innerHTML =
            '<p class="semEncomendas">' +
            'Não existem encomendas nesta secção.' +
            '</p>';

        return;
    }


    encomendas
        .slice()
        .reverse()
        .forEach(
            function(encomenda) {

                elemento.appendChild(
                    criarCartao(
                        encomenda,
                        feita
                    )
                );

            }
        );
}


// ========================================
// CARTÃO DA ENCOMENDA
// ========================================

function criarCartao(
    encomenda,
    feita
) {

    const div =
        document.createElement(
            "div"
        );


    div.className =
        "encomenda";


    let produtos = "";


    if (
        encomenda.pedido &&
        Array.isArray(encomenda.pedido)
    ) {

        encomenda.pedido.forEach(
            function(produto) {

                produtos +=
                    `${produto.quantidade} × ${produto.nome}<br>`;

            }
        );

    }


    div.innerHTML = `

        <div class="cabecalhoEncomenda">

            <strong>
                ${encomenda.nome}
            </strong>

            <span>
                🕐 ${encomenda.hora}
            </span>

        </div>


        <div class="produtosEncomenda">

            ${produtos}

        </div>


        ${
            encomenda.contacto
            ?
            `<div>
                📞 ${encomenda.contacto}
            </div>`
            :
            ""
        }


        ${
            encomenda.observacoes
            ?
            `<div>
                📝 ${encomenda.observacoes}
            </div>`
            :
            ""
        }


        <strong class="valorEncomenda">

            €${Number(encomenda.total || 0)
                .toFixed(2)
                .replace(".", ",")}

        </strong>


        <div class="acoesEncomenda">


            <button
                onclick="
                    alterarEncomenda(
                        ${encomenda.id}
                    )
                ">

                ✏️ Alterar

            </button>


            ${
                feita

                ?

                `
                <button
                    onclick="
                        marcarComoPorRealizar(
                            ${encomenda.id}
                        )
                    ">

                    ↩️ Por fazer

                </button>
                `

                :

                `
                <button
                    onclick="
                        marcarComoFeita(
                            ${encomenda.id}
                        )
                    ">

                    ✅ Feita

                </button>
                `

            }


            <button
                onclick="
                    apagarEncomenda(
                        ${encomenda.id}
                    )
                ">

                🗑️ Apagar

            </button>


        </div>

    `;


    return div;
}


// ========================================
// MARCAR COMO FEITA
// ========================================

function marcarComoFeita(id) {

    alterarEstadoEncomenda(
        id,
        true
    );
}


// ========================================
// MARCAR COMO POR FAZER
// ========================================

function marcarComoPorRealizar(id) {

    alterarEstadoEncomenda(
        id,
        false
    );
}


// ========================================
// ALTERAR ESTADO
// ========================================

function alterarEstadoEncomenda(
    id,
    feita
) {

    let encomendas =
        JSON.parse(
            localStorage.getItem(
                "encomendas"
            )
        ) || [];


    const encomenda =
        encomendas.find(
            function(e) {

                return e.id === id;

            }
        );


    if (!encomenda) {
        return;
    }


    encomenda.feita = feita;


    localStorage.setItem(
        "encomendas",
        JSON.stringify(encomendas)
    );


    mostrarEncomendas();
}


// ========================================
// APAGAR ENCOMENDA
// ========================================

function apagarEncomenda(id) {

    const confirmar =
        confirm(
            "Tem a certeza que quer apagar esta encomenda?"
        );


    if (!confirmar) {
        return;
    }


    let encomendas =
        JSON.parse(
            localStorage.getItem(
                "encomendas"
            )
        ) || [];


    encomendas =
        encomendas.filter(
            function(encomenda) {

                return encomenda.id !== id;

            }
        );


    localStorage.setItem(
        "encomendas",
        JSON.stringify(encomendas)
    );


    mostrarEncomendas();
}


// ========================================
// ALTERAR ENCOMENDA
// ========================================

function alterarEncomenda(id) {

    const encomendas =
        JSON.parse(
            localStorage.getItem(
                "encomendas"
            )
        ) || [];


    const encomenda =
        encomendas.find(
            function(item) {

                return item.id === id;

            }
        );


    if (!encomenda) {
        return;
    }


    encomendaEmEdicao = id;


    const nome =
        document.getElementById(
            "nomeCliente"
        );

    const contacto =
        document.getElementById(
            "contactoCliente"
        );

    const hora =
        document.getElementById(
            "horaLevantamento"
        );

    const observacoes =
        document.getElementById(
            "observacoes"
        );


    if (nome) {
        nome.value =
            encomenda.nome || "";
    }


    if (contacto) {
        contacto.value =
            encomenda.contacto || "";
    }


    if (hora) {
        hora.value =
            encomenda.hora || "";
    }


    if (observacoes) {
        observacoes.value =
            encomenda.observacoes || "";
    }


    selecionarTipo(
        encomenda.tipo || "cliente"
    );


    // Limpar produtos

    document
        .querySelectorAll(
            ".itemPedido input"
        )
        .forEach(
            function(input) {

                input.value = 0;

            }
        );


    // Colocar produtos da encomenda

    if (
        encomenda.pedido &&
        Array.isArray(encomenda.pedido)
    ) {

        encomenda.pedido.forEach(
            function(produto) {

                const input =
                    document.querySelector(
                        `.itemPedido input[data-produto="${produto.nome}"]`
                    );


                if (input) {

                    input.value =
                        produto.quantidade;

                }

            }
        );

    }


    calcularTotal();


    const botao =
        document.querySelector(
            "#novaEncomenda > button:last-child"
        );


    if (botao) {

        botao.textContent =
            "💾 Guardar alterações";

    }


    mostrarPagina(
        "novaEncomenda"
    );
}


// ========================================
// GUARDAR ALTERAÇÕES
// ========================================

function guardarAlteracaoEncomenda() {

    if (encomendaEmEdicao === null) {
        return;
    }


    let encomendas =
        JSON.parse(
            localStorage.getItem(
                "encomendas"
            )
        ) || [];


    const encomenda =
        encomendas.find(
            function(item) {

                return (
                    item.id ===
                    encomendaEmEdicao
                );

            }
        );


    if (!encomenda) {
        return;
    }


    const nome =
        document
            .getElementById(
                "nomeCliente"
            )
            .value
            .trim();


    const contacto =
        document
            .getElementById(
                "contactoCliente"
            )
            .value
            .trim();


    const hora =
        document
            .getElementById(
                "horaLevantamento"
            )
            .value;


    const observacoes =
        document
            .getElementById(
                "observacoes"
            )
            .value
            .trim();


    if (nome === "") {

        alert(
            "Por favor, indique o nome."
        );

        return;
    }


    if (hora === "") {

        alert(
            "Por favor, indique a hora."
        );

        return;
    }


    const inputs =
        document.querySelectorAll(
            ".itemPedido input"
        );


    const pedido = [];

    let total = 0;


    inputs.forEach(
        function(input) {

            const quantidade =
                Number(input.value) || 0;


            if (quantidade > 0) {

                const preco =
                    Number(
                        input.dataset.preco
                    ) || 0;


                pedido.push({

                    nome:
                        input.dataset.produto,

                    quantidade:
                        quantidade,

                    preco:
                        preco,

                    subtotal:
                        quantidade * preco

                });


                total +=
                    quantidade * preco;

            }

        }
    );


    if (pedido.length === 0) {

        alert(
            "Escolha pelo menos um produto."
        );

        return;
    }


    encomenda.tipo =
        tipoAtual;


    encomenda.nome =
        nome;


    encomenda.contacto =
        contacto;


    encomenda.hora =
        hora;


    encomenda.observacoes =
        observacoes;


    encomenda.pedido =
        pedido;


    encomenda.total =
        total;


    localStorage.setItem(
        "encomendas",
        JSON.stringify(encomendas)
    );


    alert(
        "✅ Encomenda alterada!"
    );


    limparFormulario();


    mostrarPagina(
        "encomendas"
    );
}


// ========================================
// CALCULAR PRODUÇÃO
// ========================================

function calcularProducao(
    encomendas
) {

    const porFazer = {};
    const feitas = {};


    // Só contamos produtos que pertencem
    // a encomendas realmente guardadas.

    if (!Array.isArray(encomendas)) {

        encomendas = [];

    }


    encomendas.forEach(
        function(encomenda) {

            // Ignorar dados inválidos

            if (
                !encomenda ||
                !Array.isArray(
                    encomenda.pedido
                )
            ) {

                return;

            }


            encomenda.pedido.forEach(
                function(produto) {

                    const quantidade =
                        Number(
                            produto.quantidade
                        ) || 0;


                    // Nunca contar zero
                    // ou valores negativos

                    if (quantidade <= 0) {
                        return;
                    }


                    const destino =
                        encomenda.feita
                        ? feitas
                        : porFazer;


                    if (
                        !destino[
                            produto.nome
                        ]
                    ) {

                        destino[
                            produto.nome
                        ] = 0;

                    }


                    destino[
                        produto.nome
                    ] += quantidade;

                }
            );

        }
    );


    mostrarTotais(
        "producaoPorFazer",
        porFazer,
        "Não existem produtos por fazer."
    );


    mostrarTotais(
        "producaoFeitas",
        feitas,
        "Ainda não existem produtos feitos."
    );
}


// ========================================
// MOSTRAR TOTAIS
// ========================================

function mostrarTotais(
    elementoId,
    totais,
    mensagem
) {

    const elemento =
        document.getElementById(
            elementoId
        );


    if (!elemento) {
        return;
    }


    elemento.innerHTML = "";


    const produtos =
        Object.keys(totais);


    if (produtos.length === 0) {

        elemento.innerHTML =
            `<p class="semEncomendas">
                ${mensagem}
            </p>`;

        return;
    }


    produtos.forEach(
        function(nomeProduto) {

            const linha =
                document.createElement(
                    "div"
                );


            linha.className =
                "linhaTotalProduto";


            linha.innerHTML = `

                <span>
                    ${nomeProduto}
                </span>

                <strong>
                    ${totais[nomeProduto]}
                </strong>

            `;


            elemento.appendChild(
                linha
            );

        }
    );
}


// ========================================
// INICIAR
// ========================================

document.addEventListener(
    "DOMContentLoaded",
    function() {

        mostrarEncomendas();

        calcularTotal();

    }
);
// ========================================
// ADMINISTRAÇÃO
// ========================================

const PIN_ADMIN = "1002";


function abrirAdmin() {

    mostrarPagina("administracao");

}


function entrarAdmin() {

    const pin =
        document.getElementById(
            "pinAdmin"
        );


    const erro =
        document.getElementById(
            "erroPin"
        );


    if (!pin) {
        return;
    }


    if (pin.value === PIN_ADMIN) {

        document
            .getElementById(
                "areaAdminBloqueada"
            )
            .classList.add(
                "escondida"
            );


        document
            .getElementById(
                "areaAdmin"
            )
            .classList.remove(
                "escondida"
            );


        erro.textContent = "";


        calcularResumoAdmin();

    } else {

        erro.textContent =
            "❌ PIN incorreto.";

        pin.value = "";

    }

}


function sairAdmin() {

    document
        .getElementById(
            "areaAdmin"
        )
        .classList.add(
            "escondida"
        );


    document
        .getElementById(
            "areaAdminBloqueada"
        )
        .classList.remove(
            "escondida"
        );


    document
        .getElementById(
            "pinAdmin"
        )
        .value = "";


    mostrarPagina("paginaInicial");

}


function calcularResumoAdmin() {

    const encomendas =
        JSON.parse(
            localStorage.getItem(
                "encomendas"
            )
        ) || [];


    const feitas =
        encomendas.filter(
            function(encomenda) {

                return encomenda.feita === true;

            }
        );


    let faturacao = 0;

    let paes = 0;

    let bolos = 0;


    feitas.forEach(
        function(encomenda) {

            faturacao +=
                Number(
                    encomenda.total
                ) || 0;


            if (
                !Array.isArray(
                    encomenda.pedido
                )
            ) {
                return;
            }


            encomenda.pedido.forEach(
                function(produto) {

                    const nome =
                        produto.nome
                            .toLowerCase();


                    const quantidade =
                        Number(
                            produto.quantidade
                        ) || 0;


                    if (
                        nome.includes("pão")
                    ) {

                        paes +=
                            quantidade;

                    }


                    if (
                        nome.includes(
                            "bolos"
                        )
                    ) {

                        bolos +=
                            quantidade;

                    }

                }
            );

        }
    );


    const faturacaoElemento =
        document.getElementById(
            "faturacaoDia"
        );


    const paesElemento =
        document.getElementById(
            "paesDia"
        );


    const bolosElemento =
        document.getElementById(
            "bolosDia"
        );


    const encomendasElemento =
        document.getElementById(
            "encomendasDia"
        );


    if (faturacaoElemento) {

        faturacaoElemento.textContent =
            "€" +
            faturacao
                .toFixed(2)
                .replace(".", ",");

    }


    if (paesElemento) {

        paesElemento.textContent =
            paes;

    }


    if (bolosElemento) {

        bolosElemento.textContent =
            bolos;

    }


    if (encomendasElemento) {

        encomendasElemento.textContent =
            feitas.length;

    }

}