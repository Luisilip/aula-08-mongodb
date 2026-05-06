// ============================================================
// PARTE 1 — Preparação do Ambiente
// ============================================================

db.produtos.drop();
db.clientes.drop();

// ── PRODUTOS ────────────────────────────────────────────────
db.produtos.insertMany([
  { nome: "Notebook Pro 15",    categoria: "Informatica", preco: 4599.90, estoque: 10, ativo: true,  avaliacao: 4.8, tags: ["notebook", "pro"] },
  { nome: "Notebook Gamer X",   categoria: "Informatica", preco: 7299.00, estoque: 5,  ativo: true,  avaliacao: 4.9, tags: ["notebook", "gamer"] },
  { nome: "Notebook Basic",     categoria: "Informatica", preco: 1899.00, estoque: 0,  ativo: false, avaliacao: 3.5, tags: ["notebook"] },
  { nome: "Smartphone Ultra",   categoria: "Celulares",   preco: 5999.00, estoque: 2,  ativo: true,  avaliacao: 4.7, tags: ["smartphone", "pro"] },
  { nome: "Smartphone Lite",    categoria: "Celulares",   preco: 1299.00, estoque: 30, ativo: true,  avaliacao: 4.1, tags: ["smartphone"] },
  { nome: "Smartphone Pro",     categoria: "Celulares",   preco: 3499.00, estoque: 12, ativo: true,  avaliacao: 4.5, tags: ["smartphone", "pro"] },
  { nome: "Tablet Max",         categoria: "Tablets",     preco: 2799.00, estoque: 8,  ativo: true,  avaliacao: 4.4, tags: ["tablet"] },
  { nome: "Tablet Kids",        categoria: "Tablets",     preco:  899.00, estoque: 20, ativo: true,  avaliacao: 4.2, tags: ["tablet"] },
  { nome: "Smart TV 55",        categoria: "TV",          preco: 3299.00, estoque: 6,  ativo: true,  avaliacao: 4.6, tags: ["tv", "smart"] },
  { nome: "Smart TV 43",        categoria: "TV",          preco: 1999.00, estoque: 15, ativo: true,  avaliacao: 4.3, tags: ["tv", "smart"] },
  { nome: "Fone Bluetooth Pro", categoria: "Audio",       preco:  599.00, estoque: 50, ativo: true,  avaliacao: 4.7, tags: ["audio", "bluetooth"] },
  { nome: "Caixa de Som Max",   categoria: "Audio",       preco:  349.00, estoque: 30, ativo: true,  avaliacao: 4.0, tags: ["audio"] },
  { nome: "Monitor Gamer 27",   categoria: "Informatica", preco: 2199.00, estoque: 9,  ativo: true,  avaliacao: 4.5, tags: ["monitor", "gamer"] },
  { nome: "Teclado Mecanico",   categoria: "Informatica", preco:  399.00, estoque: 25, ativo: true,  avaliacao: 4.3, tags: ["teclado", "gamer"] },
  { nome: "Mouse Gamer Pro",    categoria: "Informatica", preco:  249.00, estoque: 40, ativo: true,  avaliacao: 4.2, tags: ["mouse", "gamer"] }
]);

// ── CLIENTES ─────────────────────────────────────────────────
db.clientes.insertMany([
  {
    nome: "Ana Lima", email: "ana.lima@email.com", vip: true, ativo: true,
    endereco: { cidade: "Vitoria", uf: "ES", bairro: "Jardim Camburi" },
    pedidos: [
      { produto: "Notebook Pro 15",    status: "entregue",    valor: 4599.90, parcelas: 12 },
      { produto: "Fone Bluetooth Pro", status: "entregue",    valor:  599.00, parcelas: 1  }
    ]
  },
  {
    nome: "Bruno Souza", email: "bruno.souza@gmail.com", vip: false, ativo: true,
    endereco: { cidade: "Vila Velha", uf: "ES", bairro: "Itaparica" },
    pedidos: [
      { produto: "Smartphone Lite", status: "entregue", valor: 1299.00, parcelas: 6 }
    ]
  },
  {
    nome: "Carla Mendes", email: "carla@empresa.com.br", vip: true, ativo: true,
    endereco: { cidade: "Cariacica", uf: "ES", bairro: "Campo Grande" },
    pedidos: [
      { produto: "Notebook Gamer X", status: "entregue",    valor: 7299.00, parcelas: 12 },
      { produto: "Monitor Gamer 27", status: "entregue",    valor: 2199.00, parcelas: 6  },
      { produto: "Teclado Mecanico", status: "em transito", valor:  399.00, parcelas: 1  }
    ]
  },
  {
    nome: "Diego Ferreira", email: "diego.f@email.com", vip: false, ativo: true,
    endereco: { cidade: "Serra", uf: "ES", bairro: "Laranjeiras" },
    pedidos: [
      { produto: "Smartphone Lite", status: "entregue", valor: 1299.00, parcelas: 3 }
    ]
  },
  {
    nome: "Elena Costa", email: "elena.costa@gmail.com", vip: true, ativo: true,
    endereco: { cidade: "Sao Paulo", uf: "SP", bairro: "Pinheiros" },
    pedidos: [
      { produto: "Smart TV 55",      status: "entregue",  valor: 3299.00, parcelas: 6  },
      { produto: "Notebook Pro 15",  status: "entregue",  valor: 4599.90, parcelas: 12 },
      { produto: "Smartphone Ultra", status: "cancelado", valor: 5999.00, parcelas: 6  }
    ]
  },
  {
    nome: "Felipe Araujo", email: "felipe@hotmail.com", vip: false, ativo: true,
    endereco: { cidade: "Rio de Janeiro", uf: "RJ", bairro: "Barra da Tijuca" },
    pedidos: [
      { produto: "Tablet Max",  status: "em transito", valor: 2799.00, parcelas: 6 },
      { produto: "Smart TV 43", status: "entregue",    valor: 1999.00, parcelas: 6 }
    ]
  },
  {
    nome: "Gabriela Nunes", email: "gabi.nunes@email.com", vip: false, ativo: false,
    endereco: { cidade: "Vitoria", uf: "ES", bairro: "Praia do Canto" },
    pedidos: []
  },
  {
    nome: "Henrique Pinto", email: "h.pinto@empresa.com.br", vip: true, ativo: true,
    endereco: { cidade: "Belo Horizonte", uf: "MG", bairro: "Savassi" },
    pedidos: [
      { produto: "Smartphone Ultra", status: "entregue", valor: 5999.00, parcelas: 2  },
      { produto: "Notebook Pro 15",  status: "entregue", valor: 4599.90, parcelas: 12 }
    ]
  },
  {
    nome: "Isabela Rocha", email: "isabela.r@gmail.com", vip: false, ativo: true,
    endereco: { cidade: "Vitoria", uf: "ES", bairro: "Mata da Praia" },
    pedidos: [
      { produto: "Tablet Kids",      status: "entregue",    valor: 899.00, parcelas: 3 },
      { produto: "Caixa de Som Max", status: "em transito", valor: 349.00, parcelas: 1 }
    ]
  },
  {
    nome: "Joao Oliveira", email: "joao.oliveira@email.com", vip: true, ativo: true,
    endereco: { cidade: "Vila Velha", uf: "ES", bairro: "Praia de Itapua" },
    pedidos: [
      { produto: "Smart TV 43",     status: "cancelado", valor: 1999.00, parcelas: 6  },
      { produto: "Notebook Pro 15", status: "entregue",  valor: 4599.90, parcelas: 12 },
      { produto: "Mouse Gamer Pro", status: "entregue",  valor:  249.00, parcelas: 1  }
    ]
  },
  {
    nome: "Karen Alves", email: "karen.alves@gmail.com", vip: false, ativo: true,
    endereco: { cidade: "Serra", uf: "ES", bairro: "Barcelona" },
    pedidos: [
      { produto: "Caixa de Som Max", status: "entregue", valor: 349.00, parcelas: 1 }
    ]
  },
  {
    nome: "Lucas Martins", email: "lucas.m@hotmail.com", vip: false, ativo: true,
    endereco: { cidade: "Guarapari", uf: "ES", bairro: "Centro" },
    pedidos: [
      { produto: "Tablet Kids", status: "em transito", valor: 899.00, parcelas: 3 }
    ]
  }
]);

// Verificação
print("Produtos: " + db.produtos.countDocuments()); // deve retornar 15
print("Clientes: " + db.clientes.countDocuments()); // deve retornar 12

// Explorar a estrutura dos documentos
db.produtos.findOne();
db.clientes.findOne();


// ============================================================
// PARTE 2 — Introdução ao aggregate() e estágio $match
// ============================================================

// 2.1 — Primeira pipeline: listar todos os produtos ativos
// Resultado esperado: 14 produtos (todos exceto Notebook Basic)
db.produtos.aggregate([
  { $match: { ativo: true } }
]);

// 2.2 — $match com múltiplas condições
// Resultado esperado: Notebook Pro 15, Notebook Gamer X,
//                     Monitor Gamer 27, Teclado Mecanico, Mouse Gamer Pro
db.produtos.aggregate([
  { $match: { categoria: "Informatica", estoque: { $gt: 0 } } }
]);

// 2.3 — Por que $match deve vir no início?
// Quando $match é o primeiro estágio, o MongoDB pode usar índices,
// reduzindo documentos antes de qualquer processamento.
// Resultado esperado: 6 produtos com preço > R$ 2.000
db.produtos.aggregate([
  { $match: { preco: { $gt: 2000 } } }
]);

// 2.4 — $match em clientes com dot notation
// Resultado esperado: 8 clientes do ES ativos (Gabriela Nunes excluída por inativa)
db.clientes.aggregate([
  { $match: { "endereco.uf": "ES", ativo: true } }
]);


// ============================================================
// PARTE 3 — Estágio $group
// ============================================================

// 3.1 — Contar quantos produtos existem por categoria
// _id define o critério de agrupamento. { $sum: 1 } = COUNT(*) do SQL.
// Resultado esperado: Informatica(6), Celulares(3), Tablets(2), TV(2), Audio(2)
db.produtos.aggregate([
  { $group: {
    _id: "$categoria",
    total: { $sum: 1 }
  }}
]);

// 3.2 — Preço médio e preço máximo por categoria
// "$preco" com cifrão = campo do documento; sem $ seria a string literal "preco".
db.produtos.aggregate([
  { $group: {
    _id: "$categoria",
    precoMedio:  { $avg: "$preco" },
    precoMaximo: { $max: "$preco" }
  }}
]);

// 3.3 — Soma do estoque total por categoria
// { $sum: "$estoque" } soma os valores do campo — diferente de { $sum: 1 } que conta documentos.
db.produtos.aggregate([
  { $group: {
    _id: "$categoria",
    totalEstoque: { $sum: "$estoque" },
    qtdProdutos:  { $sum: 1 }
  }}
]);

// 3.4 — Agrupar TUDO com _id: null (totais gerais)
// Equivale ao SELECT COUNT(*), SUM(...), AVG(...) sem GROUP BY no SQL.
db.produtos.aggregate([
  { $group: {
    _id: null,
    totalProdutos: { $sum: 1 },
    somaEstoque:   { $sum: "$estoque" },
    precoMedio:    { $avg: "$preco" },
    menorPreco:    { $min: "$preco" },
    maiorPreco:    { $max: "$preco" }
  }}
]);

// 3.5 — Contar clientes por UF
// Dot notation funciona dentro do $group.
// Resultado esperado: ES(9), SP(1), RJ(1), MG(1)
db.clientes.aggregate([
  { $group: {
    _id: "$endereco.uf",
    qtdClientes: { $sum: 1 }
  }}
]);


// ============================================================
// PARTE 4 — Estágio $project
// ============================================================

// 4.1 — Selecionar apenas nome e preço (sem _id)
// 1 = inclui, 0 = exclui. _id sempre incluído por padrão — excluir com _id: 0.
db.produtos.aggregate([
  { $project: {
    nome:  1,
    preco: 1,
    _id:   0
  }}
]);

// 4.2 — Criar campo calculado: valor do estoque (preço × estoque)
// $multiply recebe array de valores para multiplicar.
// valorEstoque não existe no documento original — criado pelo pipeline.
db.produtos.aggregate([
  { $project: {
    nome:         1,
    preco:        1,
    estoque:      1,
    valorEstoque: { $multiply: ["$preco", "$estoque"] },
    _id:          0
  }}
]);

// 4.3 — Criar campo com $round para arredondar o preço médio
// Dois estágios: $group calcula a média, $project formata a saída.
// "$_id" no $project renomeia o campo _id do $group para "categoria".
// $round recebe [valor, casas decimais].
db.produtos.aggregate([
  { $group: {
    _id: "$categoria",
    precoMedioExato: { $avg: "$preco" }
  }},
  { $project: {
    categoria:  "$_id",
    precoMedio: { $round: ["$precoMedioExato", 2] },
    _id:        0
  }}
]);

// 4.4 — Combinar $match e $project: nome e avaliação de produtos ativos
// $match vem ANTES de $project para reduzir documentos antes de projetá-los.
// Resultado esperado: 14 documentos
db.produtos.aggregate([
  { $match:   { ativo: true } },
  { $project: { nome: 1, avaliacao: 1, categoria: 1, _id: 0 } }
]);


// ============================================================
// PARTE 5 — Estágios $sort e $limit
// ============================================================

// 5.1 — Ordenar produtos por preço decrescente
// 1 = crescente, -1 = decrescente.
// Resultado esperado: Notebook Gamer X (R$ 7.299) no topo
db.produtos.aggregate([
  { $sort: { preco: -1 } }
]);

// 5.2 — Top 3 produtos mais baratos com estoque disponível
// $limit deve sempre vir APÓS $sort.
// Resultado esperado: Mouse Gamer Pro (R$249), Caixa de Som Max (R$349), Teclado Mecanico (R$399)
db.produtos.aggregate([
  { $match: { estoque: { $gt: 0 } } },
  { $sort:  { preco: 1 } },
  { $limit: 3 }
]);

// 5.3 — Categorias com maior preço médio (top 3)
// $sort vem após $group — ordena pelo valor calculado precoMedio.
// Resultado esperado: Informatica (~3.109), Celulares (~3.599), Tablets (~1.849)
db.produtos.aggregate([
  { $group: { _id: "$categoria", precoMedio: { $avg: "$preco" } } },
  { $sort:  { precoMedio: -1 } },
  { $limit: 3 }
]);

// 5.4 — Clientes do ES ordenados pelo total gasto
// { $sum: "$pedidos.valor" } no $project soma os valores do array pedidos.
// Resultado esperado: Carla Mendes no topo (~R$ 9.897)
db.clientes.aggregate([
  { $match: { "endereco.uf": "ES", ativo: true } },
  { $project: {
    nome:       1,
    totalGasto: { $sum: "$pedidos.valor" },
    _id:        0
  }},
  { $sort: { totalGasto: -1 } }
]);


// ============================================================
// PARTE 6 — Pipeline Completo (combinando todos os estágios)
// ============================================================

// 6.1 — Relatório de categorias: quantidade, preço médio e estoque total
// Estágio 1 ($match):   filtra produtos ativos
// Estágio 2 ($group):   agrupa por categoria e calcula acumuladores
// Estágio 3 ($project): formata saída e arredonda precoMedio
// Estágio 4 ($sort):    ordena por preço médio decrescente
db.produtos.aggregate([
  { $match: { ativo: true } },
  { $group: {
    _id: "$categoria",
    qtdProdutos:  { $sum: 1 },
    precoMedio:   { $avg: "$preco" },
    estoqueTotal: { $sum: "$estoque" }
  }},
  { $project: {
    categoria:    "$_id",
    qtdProdutos:  1,
    precoMedio:   { $round: ["$precoMedio", 2] },
    estoqueTotal: 1,
    _id:          0
  }},
  { $sort: { precoMedio: -1 } }
]);

// 6.2 — Top 5 produtos mais avaliados, ativos e com estoque
// Desempate por preco: -1 (mais caro primeiro).
// Resultado esperado: Notebook Gamer X (4.9), Notebook Pro 15 (4.8),
//                     Smartphone Ultra (4.7), Fone Bluetooth Pro (4.7), Smart TV 55 (4.6)
db.produtos.aggregate([
  { $match:   { ativo: true, estoque: { $gt: 0 } } },
  { $project: { nome: 1, avaliacao: 1, preco: 1, categoria: 1, _id: 0 } },
  { $sort:    { avaliacao: -1, preco: -1 } },
  { $limit:   5 }
]);

// 6.3 — Resumo geral da loja (tudo em uma pipeline)
// { $cond: ["$ativo", 1, 0] } — retorna 1 se ativo = true, 0 se false.
// Útil para contar documentos que atendem a uma condição dentro do $group.
db.produtos.aggregate([
  { $group: {
    _id: null,
    totalProdutos:  { $sum: 1 },
    produtosAtivos: { $sum: { $cond: ["$ativo", 1, 0] } },
    precoMedio:     { $avg: "$preco" },
    estoqueTotal:   { $sum: "$estoque" },
    maiorPreco:     { $max: "$preco" },
    menorPreco:     { $min: "$preco" }
  }},
  { $project: {
    _id:            0,
    totalProdutos:  1,
    produtosAtivos: 1,
    precoMedio:     { $round: ["$precoMedio", 2] },
    estoqueTotal:   1,
    maiorPreco:     1,
    menorPreco:     1
  }}
]);


// ============================================================
// PARTE 7 — Desafio Avançado (opcional)
// ============================================================

// 7.1 — Produtos com estoque abaixo da média geral
// Passo 1: descobrir a média do estoque
db.produtos.aggregate([
  { $group: { _id: null, mediaEstoque: { $avg: "$estoque" } } }
]);

// Passo 2: filtrar produtos abaixo dessa média
// Substitua 16.07 pelo valor retornado no Passo 1
db.produtos.aggregate([
  { $match:   { estoque: { $lt: 16.07 }, ativo: true } },
  { $project: { nome: 1, estoque: 1, categoria: 1, _id: 0 } },
  { $sort:    { estoque: 1 } }
]);

// 7.2 — Quantidade de pedidos por status (em todos os clientes)
// $unwind "desfaz" o array pedidos, criando um documento por elemento.
// Resultado esperado: entregue(17), em transito(4), cancelado(3)
db.clientes.aggregate([
  { $match:   { ativo: true } },
  { $project: { pedidos: 1 } },
  { $unwind:  "$pedidos" },
  { $group: {
    _id:   "$pedidos.status",
    total: { $sum: 1 }
  }},
  { $sort: { total: -1 } }
]);

// 7.3 — Categoria com mais produtos "gamer"
// $match com campo de array e valor simples retorna documentos
// onde o array contém aquele valor — mesmo comportamento do find().
// Resultado esperado: Informatica (4 produtos com tag "gamer")
db.produtos.aggregate([
  { $match:  { tags: "gamer" } },
  { $group:  { _id: "$categoria", qtdGamer: { $sum: 1 } } },
  { $sort:   { qtdGamer: -1 } },
  { $limit:  1 }
]);