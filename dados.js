/* =========================================================
   DADOS E CLASSES (baseado num diagrama de classes de loja)
   Classes: Categoria, Produto, Cliente, ItemCarrinho, Carrinho
   ========================================================= */

class Categoria {
  constructor(id, nome) { this.id = id; this.nome = nome; }
}

class Produto {
  constructor({ id, nome, categoria, preco, marca, cor, tamanhos, estoque, descricao }) {
    this.id = id;
    this.nome = nome;
    this.categoria = categoria;   // objeto da classe Categoria
    this.preco = preco;
    this.marca = marca;
    this.cor = cor;
    this.tamanhos = tamanhos;     // lista de textos
    this.estoque = estoque;
    this.descricao = descricao;
  }
}

class Cliente {
  constructor({ nome, email, cpf, telefone, nascimento, cidade }) {
    Object.assign(this, { nome, email, cpf, telefone, nascimento, cidade });
  }
}

const CATEGORIAS = [
  new Categoria("camisas", "Camisas"),
  new Categoria("chuteiras", "Chuteiras"),
  new Categoria("bolas", "Bolas"),
  new Categoria("acessorios", "Acessórios"),
];

// Função de apoio: procura a categoria pelo id
const cat = (id) => CATEGORIAS.find((c) => c.id === id);

const PRODUTOS = [
  { id: 1, nome: "Camisa Canarinho", categoria: cat("camisas"), preco: 149.9, marca: "Nota 10", cor: "#ffd23f", tamanhos: ["P","M","G","GG"], estoque: 12, descricao: "Camisa amarela de tecido leve que seca rápido. Pode levar seu nome e número." },
  { id: 2, nome: "Camisa Gramado", categoria: cat("camisas"), preco: 129.9, marca: "Nota 10", cor: "#0b6b3a", tamanhos: ["P","M","G"], estoque: 8, descricao: "Camisa verde para treino, com tecido que respira. Pode levar seu nome e número." },
  { id: 3, nome: "Camisa Azul de Visitante", categoria: cat("camisas"), preco: 139.9, marca: "Várzea", cor: "#1d4ed8", tamanhos: ["M","G","GG"], estoque: 5, descricao: "Camisa azul para jogar fora de casa. Pode levar seu nome e número." },
  { id: 4, nome: "Chuteira Campo Relâmpago", categoria: cat("chuteiras"), preco: 299.9, marca: "Várzea", cor: "#e8590c", tamanhos: ["38","39","40","41","42"], estoque: 6, descricao: "Chuteira com travas para gramado natural." },
  { id: 5, nome: "Chuteira Futsal Drible", categoria: cat("chuteiras"), preco: 219.9, marca: "Nota 10", cor: "#1f2937", tamanhos: ["37","38","39","40","41"], estoque: 9, descricao: "Solado liso e aderente para quadra." },
  { id: 6, nome: "Bola Oficial de Campo", categoria: cat("bolas"), preco: 119.9, marca: "Nota 10", cor: "#ffffff", tamanhos: ["5"], estoque: 20, descricao: "Bola tamanho 5, costurada, para campo." },
  { id: 7, nome: "Bola de Futsal", categoria: cat("bolas"), preco: 99.9, marca: "Várzea", cor: "#ffd23f", tamanhos: ["Único"], estoque: 15, descricao: "Bola com pouco quique, própria para quadra." },
  { id: 8, nome: "Luvas de Goleiro Paredão", categoria: cat("acessorios"), preco: 89.9, marca: "Várzea", cor: "#7c3aed", tamanhos: ["7","8","9","10"], estoque: 7, descricao: "Luvas com palma de látex para segurar firme." },
  { id: 9, nome: "Meião Titular", categoria: cat("acessorios"), preco: 29.9, marca: "Nota 10", cor: "#dc2626", tamanhos: ["Único"], estoque: 30, descricao: "Meião longo com elástico reforçado." },
].map((dados) => new Produto(dados));

/* IMAGENS: desenhos em SVG feitos por código (carregam rápido e sem direitos autorais).
   Para usar fotos, troque esta função por uma tag <img src="img/...">. */
function desenho(produto, nome = "NOTA", numero = "10") {
  const c = produto.cor;
  const borda = 'stroke="#11221a" stroke-width="3"';
  const escura = ["#0b6b3a", "#1d4ed8"].includes(c);
  const formas = {
    camisas: `<path d="M65 25 L90 15 Q100 30 110 15 L135 25 L175 60 L150 85 L140 75 V180 H60 V75 L50 85 L25 60 Z" fill="${c}" ${borda}/>
      <g fill="${escura ? "#fff" : "#06371f"}" text-anchor="middle" font-family="Arial" font-weight="bold">
      <text x="100" y="70" font-size="14">${seguro(nome)}</text><text x="100" y="130" font-size="52">${seguro(numero)}</text></g>`,
    chuteiras: `<path d="M25 70 H80 L110 105 Q175 110 180 145 H25 Z" fill="${c}" ${borda}/>
      <path d="M80 85 l-14 18 M95 98 l-14 14" stroke="#fff" stroke-width="6"/>
      <path d="M40 145v18 M70 145v18 M125 145v18 M160 145v18" stroke="#11221a" stroke-width="12"/>`,
    bolas: `<circle cx="100" cy="100" r="75" fill="${c}" ${borda}/>
      <path d="M100 70 L128 91 L117 124 H83 L72 91 Z" fill="#11221a"/>
      <path d="M100 70V25 M128 91L172 78 M117 124L144 160 M83 124L56 160 M72 91L28 78" ${borda}/>`,
    acessorios: produto.nome.startsWith("Luvas")
      ? `<path d="M60 180V120L35 85q10-18 28 2l7 8V35q12-16 22 0v45V25q12-16 22 0v55V35q12-16 22 0v50V55q12-14 20 0v70l-16 55Z" fill="${c}" ${borda}/>`
      : `<path d="M75 15H125V125L165 150Q175 185 135 182L75 150Z" fill="${c}" ${borda}/><path d="M75 35H125 M75 52H125" stroke="#fff" stroke-width="9"/>`,
  };
  return `<svg viewBox="0 0 200 200" role="img" aria-label="${produto.nome}">${formas[produto.categoria.id]}</svg>`;
}
