// ============================================
// CORPO CULTO SUPLEMENTOS - DADOS CENTRALIZADOS
// Edite este arquivo para atualizar informações do site
// ============================================

const DADOS = {
  loja: {
    nome: "Corpo Culto Suplementos",
    cidade: "Toledo - PR",
    whatsapp: "55459999509659",
    whatsappLink: "https://wa.me/55459999509659",
    horarios: {
      semana: "Segunda a sexta: 08h às 22h",
      sabado: "Sábado: 08h às 19h",
      domingo: "Domingo: Fechado"
    },
    instagram: "https://www.instagram.com/corpocultosuplementos/"
  },

  produtos: [
    { id: 1, nome: "Whey Protein", categoria: "suplementos", preco: "Consulte o preço", imagem: "", descricao: "Proteína de alta qualidade para ganho de massa muscular." },
    { id: 2, nome: "Creatina", categoria: "suplementos", preco: "Consulte o preço", imagem: "", descricao: "Aumenta força, potência e performance nos treinos." },
    { id: 3, nome: "Pré-treino", categoria: "suplementos", preco: "Consulte o preço", imagem: "", descricao: "Energia, foco e pump para treinos intensos." },
    { id: 4, nome: "Camiseta Dragão", categoria: "roupas", preco: "Consulte o preço", imagem: "", descricao: "Camiseta exclusiva com estampa do dragão Corpo Culto." },
    { id: 5, nome: "Camiseta Bulking", categoria: "roupas", preco: "Consulte o preço", imagem: "", descricao: "Camiseta temática de bulk com visual hardcore." },
    { id: 6, nome: "Camiseta Leg Day", categoria: "roupas", preco: "Consulte o preço", imagem: "", descricao: "Camiseta especial para os sobreviventes do leg day." },
    { id: 7, nome: "Coqueteleira Preta/Laranja", categoria: "acessorios", preco: "Consulte o preço", imagem: "", descricao: "Coqueteleira oficial Corpo Culto - preta com detalhes laranja." },
    { id: 8, nome: "Coqueteleira Laranja/Preta", categoria: "acessorios", preco: "Consulte o preço", imagem: "", descricao: "Coqueteleira oficial Corpo Culto - versão alternativa." }
  ],

  planos: [
    {
      id: "elite",
      nome: "ELITE",
      preco: "14,99",
      destaque: false,
      cor: "laranja",
      beneficios: [
        "Descontos especiais em produtos e serviços oferecidos por parceiros selecionados (academias, nutricionistas, personal trainers e estabelecimentos locais)."
      ]
    },
    {
      id: "elite-pro",
      nome: "ELITE PRO",
      preco: "39,99",
      destaque: false,
      cor: "roxo",
      beneficios: [
        "Descontos especiais em produtos e serviços oferecidos por parceiros selecionados (academias, nutricionistas, personal trainers e estabelecimentos locais).",
        "Produto mensal gratuito."
      ]
    },
    {
      id: "elite-black",
      nome: "ELITE BLACK",
      preco: "59,99",
      destaque: true,
      cor: "preto",
      beneficios: [
        "Descontos especiais em produtos e serviços oferecidos por parceiros selecionados (academias, nutricionistas, personal trainers e estabelecimentos locais).",
        "Box mensal: ganhe mensalmente uma caixa premium recheada com produtos gratuitos e produtos exclusivos ELITE BLACK.",
        "Sorteios mensais exclusivos com prêmios especiais.",
        "Promoções exclusivas com acesso antecipado e condições diferenciadas.",
        "Cashback: acumule crédito em todas as suas compras para usar em futuras aquisições."
      ]
    }
  ],

  campanha: {
    titulo: "RESPIRE FUNDO",
    slogan: "VAPE NÃO CONSTRÓI SHAPE.",
    mensagem: "Descarte seu vape usado na unidade Corpo Culto Lago e receba um brinde.",
    hashtag: "#RespireFundo"
  },

  grupos: [
    {
      id: "nova-era",
      nome: "Grupo VIP Nova Era",
      descricao: "Comunidade exclusiva da cultura Corpo Culto. Novidades, eventos e conteúdo da galera.",
      link: "https://chat.whatsapp.com/Hrq0w7SWoYW5X1cEhFkgfG"
    },
    {
      id: "promocoes",
      nome: "Promoções Especiais",
      descricao: "Receba as melhores ofertas e promoções exclusivas em primeira mão.",
      link: "https://chat.whatsapp.com/JRss5wThlhM8ZO5VGQXayA"
    },
    {
      id: "roupa-fit",
      nome: "Promoções Roupa Fit",
      descricao: "Ofertas especiais de vestuário fitness e lançamentos de camisetas.",
      link: "https://chat.whatsapp.com/L03t1GbukGrFy6Pr19ailm"
    }
  ]
};
