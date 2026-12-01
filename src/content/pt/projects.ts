import type { ProjectsDict } from '@/i18n/types';

export const projects: ProjectsDict = {
  kicker: 'Trabalhos selecionados',
  title: 'Projetos',
  labels: {
    live: 'site',
    code: 'código',
    demo: 'painel (entre como visitante)',
    stack: 'Stack',
    expand: 'Mais sobre',
    close: 'Fechar',
    status: 'no ar ✓',
    caseStudy: { challenge: 'desafio', approach: 'o que fiz', decision: 'decisão técnica', outcome: 'resultado' },
    opensInNewTab: 'abre em nova aba',
  },
  items: {
    caramelo: {
      summary: 'Controle financeiro para pequenos negócios.',
      description:
        'Entradas, saídas e contas de um pequeno negócio num lugar só: saldo ao longo do tempo com previsão de 30 dias, contas recorrentes com vencimentos, caixinhas para metas, clientes que sumiram, link de leitura para o contador e leitura de comprovante com IA.',
      visualAlt: 'Painel do Caramelo: saldo em caixa com linha de previsão, contas e próximos vencimentos de uma confeitaria',
      caseStudy: {
        challenge:
          'Reconstruir o FinanceFlow, meu projeto anterior, que levava de 30 a 60 segundos para logar: a API no Render dormia e o banco no Atlas pausava.',
        approach:
          'Next.js com a API nas próprias rotas (sem servidor separado para acordar), Neon Postgres com Drizzle e identidade visual nova. Os vencimentos saem de regras calculadas na hora, sem tarefa agendada, e a previsão de saldo cruza recorrências e caixinhas.',
        decision:
          'Driver HTTP do Neon, feito para serverless, com funções e banco na mesma região (São Paulo). Em desenvolvimento, PGlite: o mesmo Postgres em WASM, sem instalar nada. Link do contador guarda só o hash do token, e a leitura de comprovante usa saída estruturada do Claude, conferida no servidor.',
        outcome: 'Login caiu de 30 a 60 segundos para cerca de 0,15 s. No ar na Vercel com deploy automático a cada push, com conta de demonstração de uma confeitaria.',
      },
    },
    bendita: {
      summary: 'Loja de doceria com pedidos de verdade.',
      description:
        'Loja de uma doceria e padaria fictícia da Vila Madalena: vitrine com estoque do dia, montador de sonho, combo sonho + café, encomendas de festa e acompanhamento do pedido. Cada pedido chega ao painel do balcão em tempo real.',
      visualAlt: 'Página inicial da Bendita: “Sonho recheado na hora, do jeito que você pedir”, com fotos de sonho, bolo de pote e pão de queijo',
      caseStudy: {
        challenge:
          'Ir além de uma landing page: uma loja em que o pedido chega de verdade ao balcão, sem vender o que já acabou e sem confiar no preço que vem do navegador.',
        approach:
          'Astro e TypeScript sem framework de UI, Supabase (Postgres, Auth e Realtime) e um painel do balcão com pedidos, encomendas e estoque ao vivo. Um botão de visitante abre o painel em modo somente leitura.',
        decision:
          'As regras ficam no banco: funções em PL/pgSQL recalculam preço e desconto e reservam o estoque numa transação com trava, com RLS em todas as tabelas, limites contra abuso e link de acompanhamento com token aleatório. A loja fala com o banco por fetch, e o supabase-js só carrega no painel.',
        outcome:
          '86 testes unitários e do banco (PGlite) e 29 cenários ponta a ponta em desktop e celular com Playwright, CI no GitHub Actions, cabeçalhos de segurança testados e deploy na Vercel.',
      },
    },
    'the-dive': {
      summary: 'Blog e guia de mergulho em Angular 20.',
      description:
        'Blog de mergulho com posts em Markdown e um guia de pontos do Brasil no mapa, com temperatura da água mês a mês e favoritos. A página escurece conforme você desce, com um profundímetro na lateral.',
      visualAlt: 'Capa do The Dive: mergulhador em água azul e o título "Prepare-se para os corais e além", com um profundímetro na lateral',
      caseStudy: {
        challenge: 'Transformar uma landing page em Angular 17 num blog de verdade, com conteúdo, SEO e um guia útil para quem mergulha.',
        approach:
          'Angular 20 standalone e zoneless, com signals e formulários reativos tipados. Posts em Markdown convertidos no build, 20 páginas pré-renderizadas com Angular SSR e um mapa Leaflet carregado sob demanda.',
        decision:
          'Filtros e favoritos só leem a URL e o localStorage depois do primeiro render, para o HTML estático e a hidratação baterem. A rolagem vira profundidade: a página escurece e o profundímetro acompanha.',
        outcome: '48 testes com Jest, cerca de 100 KB de JS inicial, JSON-LD e sitemap, publicado na Vercel.',
      },
    },
  },
};
