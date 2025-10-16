// Arrays para armazenar dados
let transacoes = [];
let categorias = [];

// Elementos do DOM
const formTransacao = document.getElementById('formTransacao');
const formCategoria = document.getElementById('formCategoria');
const listaTransacoes = document.getElementById('listaTransacoes');
const saldoEl = document.getElementById('saldo');
const totalReceitasEl = document.getElementById('totalReceitas');
const totalDespesasEl = document.getElementById('totalDespesas');
const categoriaSelect = document.getElementById('categoria');
const filtroMes = document.getElementById('filtroMes');

// Função para atualizar o dashboard
function atualizarDashboard() {
    const totalReceitas = transacoes
        .filter(t => t.tipo === 'receita')
        .reduce((sum, t) => sum + t.valor, 0);
    const totalDespesas = transacoes
        .filter(t => t.tipo === 'despesa')
        .reduce((sum, t) => sum + t.valor, 0);
    const saldo = totalReceitas - totalDespesas;

    totalReceitasEl.textContent = `R$ ${totalReceitas.toFixed(2)}`;
    totalDespesasEl.textContent = `R$ ${totalDespesas.toFixed(2)}`;
    saldoEl.textContent = `R$ ${saldo.toFixed(2)}`;
}

// Função para atualizar lista de transações
function atualizarLista(filtro = null) {
    listaTransacoes.innerHTML = '';
    let transacoesFiltradas = transacoes;

    if (filtro) {
        transacoesFiltradas = transacoes.filter(t => t.data.slice(0, 7) === filtro);
    }

    transacoesFiltradas.forEach((t, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${t.descricao}</td>
            <td>R$ ${t.valor.toFixed(2)}</td>
            <td>${t.tipo}</td>
            <td>${t.categoria}</td>
            <td>${t.data}</td>
            <td>
                <button onclick="deletarTransacao(${index})">Excluir</button>
            </td>
        `;
        listaTransacoes.appendChild(tr);
    });

    atualizarDashboard();
}

// Função para adicionar transação
formTransacao.addEventListener('submit', (e) => {
    e.preventDefault();
    const descricao = document.getElementById('descricao').value;
    const valor = parseFloat(document.getElementById('valor').value);
    const tipo = document.getElementById('tipo').value;
    const data = document.getElementById('data').value;
    const categoria = document.getElementById('categoria').value;

    transacoes.push({ descricao, valor, tipo, data, categoria });
    formTransacao.reset();
    atualizarLista(filtroMes.value);
});

// Função para deletar transação
function deletarTransacao(index) {
    transacoes.splice(index, 1);
    atualizarLista(filtroMes.value);
}

// Função para adicionar categoria
formCategoria.addEventListener('submit', (e) => {
    e.preventDefault();
    const nomeCategoria = document.getElementById('nomeCategoria').value;
    categorias.push(nomeCategoria);
    atualizarCategorias();
    formCategoria.reset();
});

// Função para atualizar select de categorias
function atualizarCategorias() {
    categoriaSelect.innerHTML = '<option value="">Selecione a categoria</option>';
    categorias.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat;
        option.textContent = cat;
        categoriaSelect.appendChild(option);
    });
}

// Filtrar transações por mês
filtroMes.addEventListener('input', () => {
    atualizarLista(filtroMes.value);
});

// Inicialização
atualizarCategorias();
atualizarDashboard();