(() => {
  "use strict";

  const CHAVE_PRODUTOS = "tenditudo_produtos_v3";
  const CHAVE_MOVIMENTACOES = "tenditudo_movimentacoes_v3";
  const $ = (id) => document.getElementById(id);

  const formulario = $("form-produto");
  const listaProdutos = $("lista-produtos");
  const campoPesquisa = $("pesquisa");
  const filtroCategoria = $("filtro-categoria");
  const botaoSubmit = $("botao-submit");
  const botaoCancelar = $("botao-cancelar");
  const mensagemGlobal = $("mensagem-global");
  const formularioMovimentacao = $("form-movimentacao");

  let produtos = carregar(CHAVE_PRODUTOS);
  let movimentacoes = carregar(CHAVE_MOVIMENTACOES);
  let idEditando = null;

  function carregar(chave) {
    try {
      const dados = JSON.parse(localStorage.getItem(chave) || "[]");
      return Array.isArray(dados) ? dados : [];
    } catch {
      return [];
    }
  }

  function salvar() {
    localStorage.setItem(CHAVE_PRODUTOS, JSON.stringify(produtos));
    localStorage.setItem(CHAVE_MOVIMENTACOES, JSON.stringify(movimentacoes));
  }

  function moeda(valor) {
    return Number(valor).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  }

  function nomeCategoria(valor) {
    const categorias = {
      materiais: "Materiais de Construção", ferramentas: "Ferramentas",
      tintas: "Tintas", hidraulica: "Hidráulica", eletrica: "Elétrica",
      acabamentos: "Acabamentos", outros: "Outros"
    };
    return categorias[valor] || valor;
  }

  function mostrarMensagem(elemento, texto, tipo = "") {
    elemento.textContent = texto;
    elemento.className = `mensagem ${tipo}`.trim();
  }

  function statusProduto(produto) {
    if (Number(produto.quantidade) === 0) return { texto: "Sem estoque", classe: "status-zero" };
    if (Number(produto.quantidade) <= Number(produto.estoqueMinimo)) return { texto: "Estoque baixo", classe: "status-baixo" };
    return { texto: "Normal", classe: "status-ok" };
  }

  function atualizarIndicadores() {
    $("total-produtos").textContent = produtos.length;
    $("estoque-baixo").textContent = produtos.filter(p => Number(p.quantidade) > 0 && Number(p.quantidade) <= Number(p.estoqueMinimo)).length;
    const total = produtos.reduce((soma, p) => soma + Number(p.preco) * Number(p.quantidade), 0);
    $("valor-estoque").textContent = moeda(total);
  }

  function criarCelula(linha, texto) {
    const td = document.createElement("td");
    td.textContent = texto;
    linha.appendChild(td);
    return td;
  }

  function renderizarProdutos() {
    const termo = campoPesquisa.value.trim().toLocaleLowerCase("pt-BR");
    const categoria = filtroCategoria.value;
    const filtrados = produtos.filter(p => {
      const correspondeTexto = p.nome.toLocaleLowerCase("pt-BR").includes(termo) ||
        p.codigo.toLocaleLowerCase("pt-BR").includes(termo);
      return correspondeTexto && (!categoria || p.categoria === categoria);
    });

    listaProdutos.replaceChildren();
    $("sem-resultado").hidden = filtrados.length > 0;

    filtrados.forEach(produto => {
      const linha = document.createElement("tr");
      criarCelula(linha, produto.codigo);
      criarCelula(linha, produto.nome);
      criarCelula(linha, nomeCategoria(produto.categoria));
      criarCelula(linha, moeda(produto.preco));
      criarCelula(linha, String(produto.quantidade));

      const celulaStatus = document.createElement("td");
      const status = statusProduto(produto);
      const selo = document.createElement("span");
      selo.className = `status ${status.classe}`;
      selo.textContent = status.texto;
      celulaStatus.appendChild(selo);
      linha.appendChild(celulaStatus);

      const acoes = document.createElement("td");
      const grupo = document.createElement("div");
      grupo.className = "acoes-tabela";
      const editar = document.createElement("button");
      editar.type = "button";
      editar.className = "botao-mini";
      editar.textContent = "Editar";
      editar.dataset.acao = "editar";
      editar.dataset.id = produto.id;
      const excluir = document.createElement("button");
      excluir.type = "button";
      excluir.className = "botao-mini botao-excluir";
      excluir.textContent = "Excluir";
      excluir.dataset.acao = "excluir";
      excluir.dataset.id = produto.id;
      grupo.append(editar, excluir);
      acoes.appendChild(grupo);
      linha.appendChild(acoes);
      listaProdutos.appendChild(linha);
    });
  }

  function renderizarSeletorProdutos() {
    const seletor = $("produto-movimentacao");
    const selecionado = seletor.value;
    seletor.replaceChildren(new Option("Selecione um produto", ""));
    produtos.forEach(p => seletor.add(new Option(`${p.codigo} — ${p.nome}`, p.id)));
    if (produtos.some(p => p.id === selecionado)) seletor.value = selecionado;
  }

  function renderizarMovimentacoes() {
    const tbody = $("lista-movimentacoes");
    tbody.replaceChildren();
    $("sem-movimentacoes").hidden = movimentacoes.length > 0;
    movimentacoes.slice().reverse().forEach(m => {
      const linha = document.createElement("tr");
      criarCelula(linha, new Date(m.data).toLocaleString("pt-BR"));
      criarCelula(linha, m.nomeProduto);
      const tipo = document.createElement("td");
      tipo.className = m.tipo === "entrada" ? "tipo-entrada" : "tipo-saida";
      tipo.textContent = m.tipo === "entrada" ? "Entrada" : "Saída";
      linha.appendChild(tipo);
      criarCelula(linha, `${m.tipo === "entrada" ? "+" : "−"}${m.quantidade}`);
      tbody.appendChild(linha);
    });
  }

  function limparFormulario() {
    formulario.reset();
    idEditando = null;
    $("titulo-formulario").textContent = "Cadastrar produto";
    botaoSubmit.textContent = "Cadastrar produto";
    botaoCancelar.hidden = true;
  }

  formulario.addEventListener("submit", event => {
    event.preventDefault();
    if (!formulario.reportValidity()) return;

    const codigo = $("codigo").value.trim();
    const nome = $("nome").value.trim();
    const categoria = $("categoria").value;
    const preco = Number($("preco").value);
    const quantidade = Number($("quantidade").value);
    const estoqueMinimo = Number($("estoque-minimo").value);

    if (!codigo || !nome || !categoria || !Number.isFinite(preco) || preco < 0 ||
        !Number.isInteger(quantidade) || quantidade < 0 ||
        !Number.isInteger(estoqueMinimo) || estoqueMinimo < 0) {
      mostrarMensagem(mensagemGlobal, "Confira os campos. Preço deve ser positivo ou zero e quantidades devem ser números inteiros não negativos.", "erro");
      return;
    }

    const codigoDuplicado = produtos.some(p =>
      p.codigo.toLocaleLowerCase("pt-BR") === codigo.toLocaleLowerCase("pt-BR") && p.id !== idEditando
    );
    if (codigoDuplicado) {
      mostrarMensagem(mensagemGlobal, "Já existe um produto cadastrado com esse código.", "erro");
      $("codigo").focus();
      return;
    }

    if (idEditando) {
      const indice = produtos.findIndex(p => p.id === idEditando);
      if (indice >= 0) produtos[indice] = { ...produtos[indice], codigo, nome, categoria, preco, quantidade, estoqueMinimo };
      mostrarMensagem(mensagemGlobal, "Produto atualizado com sucesso.", "sucesso");
    } else {
      produtos.push({ id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`, codigo, nome, categoria, preco, quantidade, estoqueMinimo });
      mostrarMensagem(mensagemGlobal, "Produto cadastrado com sucesso.", "sucesso");
    }

    salvar();
    limparFormulario();
    atualizarTudo();
  });

  listaProdutos.addEventListener("click", event => {
    const botao = event.target.closest("button[data-acao]");
    if (!botao) return;
    const produto = produtos.find(p => p.id === botao.dataset.id);
    if (!produto) return;

    if (botao.dataset.acao === "editar") {
      idEditando = produto.id;
      $("codigo").value = produto.codigo;
      $("nome").value = produto.nome;
      $("categoria").value = produto.categoria;
      $("preco").value = produto.preco;
      $("quantidade").value = produto.quantidade;
      $("estoque-minimo").value = produto.estoqueMinimo;
      $("titulo-formulario").textContent = "Editar produto";
      botaoSubmit.textContent = "Salvar alterações";
      botaoCancelar.hidden = false;
      $("cadastro").scrollIntoView({ behavior: "smooth" });
      $("codigo").focus({ preventScroll: true });
    } else if (botao.dataset.acao === "excluir") {
      if (!confirm(`Deseja realmente excluir "${produto.nome}"?`)) return;
      produtos = produtos.filter(p => p.id !== produto.id);
      salvar();
      if (idEditando === produto.id) limparFormulario();
      mostrarMensagem(mensagemGlobal, "Produto excluído.", "sucesso");
      atualizarTudo();
    }
  });

  botaoCancelar.addEventListener("click", limparFormulario);
  campoPesquisa.addEventListener("input", renderizarProdutos);
  filtroCategoria.addEventListener("change", renderizarProdutos);

  formularioMovimentacao.addEventListener("submit", event => {
    event.preventDefault();
    const idProduto = $("produto-movimentacao").value;
    const tipo = $("tipo-movimentacao").value;
    const quantidade = Number($("quantidade-movimentacao").value);
    const produto = produtos.find(p => p.id === idProduto);

    if (!produto) {
      mostrarMensagem($("mensagem-movimentacao"), "Cadastre ou selecione um produto antes de registrar a movimentação.", "erro");
      return;
    }
    if (!Number.isInteger(quantidade) || quantidade <= 0) {
      mostrarMensagem($("mensagem-movimentacao"), "Informe uma quantidade inteira maior que zero.", "erro");
      return;
    }
    if (tipo === "saida" && quantidade > Number(produto.quantidade)) {
      mostrarMensagem($("mensagem-movimentacao"), "A saída não pode ser maior que a quantidade disponível em estoque.", "erro");
      return;
    }

    produto.quantidade = Number(produto.quantidade) + (tipo === "entrada" ? quantidade : -quantidade);
    movimentacoes.push({ id: `${Date.now()}-${movimentacoes.length}`, produtoId: produto.id, nomeProduto: produto.nome, tipo, quantidade, data: new Date().toISOString() });
    salvar();
    formularioMovimentacao.reset();
    mostrarMensagem($("mensagem-movimentacao"), "Movimentação registrada e estoque atualizado.", "sucesso");
    atualizarTudo();
  });

  function atualizarTudo() {
    atualizarIndicadores();
    renderizarProdutos();
    renderizarSeletorProdutos();
    renderizarMovimentacoes();
  }

  atualizarTudo();
})();