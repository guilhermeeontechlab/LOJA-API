// Função para buscar produtos da API Fake Store
async function buscarProdutos() {
    try {
        const response = await fetch('https://fakestoreapi.com/products');
        
        if (!response.ok) {
            throw new Error('Erro ao buscar produtos');
        }
        
        const produtos = await response.json();
        return produtos;
    } catch (error) {
        console.error('Erro ao buscar produtos:', error);
        return [];
    }
}

// Função para formatar preço em Real (R$)
function formatarPreco(preco) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(preco);
}

// Função para criar um card de produto
function criarCardProduto(produto) {
    const card = document.createElement('div');
    card.className = 'produto';
    
    card.innerHTML = `
        <img src="${produto.image}" alt="${produto.title}" class="imagem-produto">
        <h3 class="nome-produto">${produto.title}</h3>
        <p class="descricao-produto">${produto.description.substring(0, 100)}...</p>
        <p class="preco-produto">${formatarPreco(produto.price)}</p>
        <button class="botao-comprar" data-id="${produto.id}">Comprar</button>
    `;
    
    return card;
}

// Função para renderizar todos os produtos
async function renderizarProdutos() {
    const containerProdutos = document.querySelector('.produtos');
    
    if (!containerProdutos) {
        console.error('Container de produtos não encontrado');
        return;
    }
    
    // Limpar container antes de adicionar novos produtos
    containerProdutos.innerHTML = '<p>Carregando produtos...</p>';
    
    const produtos = await buscarProdutos();
    
    if (produtos.length === 0) {
        containerProdutos.innerHTML = '<p>Nenhum produto encontrado.</p>';
        return;
    }
    
    // Limpar mensagem de carregamento
    containerProdutos.innerHTML = '';
    
    // Criar e adicionar cards de produtos
    produtos.forEach(produto => {
        const card = criarCardProduto(produto);
        containerProdutos.appendChild(card);
    });
    
    // Adicionar event listeners aos botões de comprar
    adicionarEventListeners();
}

// Função para adicionar event listeners aos botões
function adicionarEventListeners() {
    const botoesComprar = document.querySelectorAll('.botao-comprar');
    
    botoesComprar.forEach(botao => {
        botao.addEventListener('click', (e) => {
            const produtoId = e.target.getAttribute('data-id');
            console.log('Produto adicionado ao carrinho:', produtoId);
            // Aqui você pode adicionar a lógica para adicionar ao carrinho
            alert('Produto adicionado ao carrinho!');
        });
    });
}

// Inicializar quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    renderizarProdutos();
});

