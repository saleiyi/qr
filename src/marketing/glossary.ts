import { section as s, type MarketingPage } from './types';
interface Term {
  slug: string;
  name: string;
  lead: string;
  definition: string;
  context: string;
  example: string;
  care: string;
  record: string;
  rows: string[][];
  related: string[];
}
const terms: Term[] = [
  {
    slug: 'confiabilidade',
    name: 'Confiabilidade',
    lead: 'A função requerida, o tempo e as condições de uso fazem parte da mesma pergunta.',
    definition:
      'Na manutenção, confiabilidade descreve a capacidade de um item cumprir uma função requerida, durante um intervalo e em condições especificadas. Em análises quantitativas, essa ideia costuma ser expressa como uma probabilidade associada ao recorte adotado.',
    context:
      'Dizer que um equipamento é confiável sem explicar sua função, o período e o contexto de operação produz uma avaliação incompleta. Uma mesma máquina pode apresentar comportamentos diferentes conforme a carga, o ambiente e o critério utilizado para definir uma falha.',
    example:
      'Considere duas bombas com a mesma identificação de modelo, mas submetidas a regimes de uso diferentes. Contar apenas as ocorrências de um mês não permite uma comparação adequada sem conhecer o tempo de operação, as condições e a definição de falha usada em cada caso.',
    care: 'Ausência de apontamentos não demonstra ausência de falhas. Antes de interpretar o histórico, verifique se as pessoas registram as ocorrências de forma consistente e se o período observado é suficiente para a análise pretendida.',
    record:
      'Preserve a função afetada, a condição de uso e a ocorrência identificada. O histórico por equipamento ajuda a organizar informações para uma análise de confiabilidade; ele não transforma uma amostra pequena em garantia de desempenho futuro.',
    rows: [
      ['Função', 'O que o equipamento precisa fazer?'],
      ['Tempo', 'Em qual intervalo será observado?'],
      ['Condições', 'Sob qual regime de uso e ambiente?'],
      ['Falha', 'Qual critério define o não atendimento?'],
    ],
    related: ['/guia/glossario/falha-funcional/', '/guia/mttr/', '/gestao-de-equipamentos/'],
  },
  {
    slug: 'exatidao',
    name: 'Exatidão',
    lead: 'Proximidade de um valor de referência e repetibilidade de resultados não são a mesma coisa.',
    definition:
      'Exatidão de medição é um conceito relacionado à proximidade entre um valor medido e um valor verdadeiro da grandeza. Na prática, referências adequadas e a avaliação das condições de medição são necessárias para interpretar um resultado.',
    context:
      'Precisão trata da proximidade entre resultados obtidos sob condições especificadas. Um conjunto de leituras muito próximo entre si pode continuar deslocado em relação à referência. Portanto, resultados repetidos não demonstram, sozinhos, exatidão.',
    example:
      'Um instrumento pode repetir leituras semelhantes em uma comparação e apresentar um desvio em relação ao valor de referência. Esse exemplo mostra por que é importante guardar a referência e as condições, em vez de avaliar apenas a aparência consistente dos números.',
    care: 'Não use exatidão como um percentual genérico sem esclarecer a especificação e o contexto. Também não confunda o número de casas decimais exibidas com evidência de melhor qualidade de medição.',
    record:
      'Ao registrar uma leitura, associe valor, unidade, ponto de medição e identificação do instrumento. Guarde a referência utilizada e o encaminhamento definido quando o resultado precisar de avaliação.',
    rows: [
      ['Exatidão', 'Relação de proximidade com o valor verdadeiro'],
      ['Precisão', 'Proximidade entre resultados em condições definidas'],
      ['Resolução', 'Menor variação que pode ser distinguida na indicação'],
    ],
    related: [
      '/guia/afericao-e-calibracao/',
      '/guia/glossario/valor-nominal/',
      '/guia/glossario/metrologia-industrial/',
    ],
  },
  {
    slug: 'valor-nominal',
    name: 'Valor nominal',
    lead: 'O valor usado para designar uma característica não deve ser confundido com uma leitura realizada.',
    definition:
      'Valor nominal é um valor atribuído ou designado para identificar uma característica de um item. Ele aparece em especificações, identificações e documentos, servindo como referência de designação no contexto definido.',
    context:
      'Uma leitura obtida em uma inspeção descreve outra informação: o resultado observado naquele momento e condição. Para decidir se uma leitura é aceitável, é necessário conhecer o critério aplicável, e não apenas compará-la informalmente com o valor nominal.',
    example:
      'Em um exemplo hipotético, uma identificação pode indicar 220 V e uma leitura registrar 214 V. Esses dois números têm papéis diferentes. A aceitação do resultado depende da especificação, das condições e do procedimento utilizado, não de uma regra presumida nesta página.',
    care: 'Não use valor nominal, tolerância e limite de aceitação como sinônimos. Uma identificação incompleta ou uma unidade omitida pode fazer a equipe comparar grandezas ou condições que não correspondem entre si.',
    record:
      'Mantenha a especificação de referência separada dos resultados de inspeção. Registre a unidade e a origem da referência, preservando a identificação do equipamento e do instrumento utilizado.',
    rows: [
      ['Nominal', 'Valor de designação ou especificação'],
      ['Medido', 'Resultado observado na medição'],
      ['Critério', 'Regra usada para avaliar a adequação'],
    ],
    related: [
      '/guia/afericao-e-calibracao/',
      '/guia/glossario/exatidao/',
      '/checklist-de-inspecao/',
    ],
  },
  {
    slug: 'metrologia-industrial',
    name: 'Metrologia industrial',
    lead: 'Medições comparáveis começam com grandeza, unidade, método e referências bem definidos.',
    definition:
      'Metrologia industrial é a aplicação dos conhecimentos de medição às atividades industriais. Ela apoia a escolha e o uso de instrumentos, os métodos de medição e a interpretação de resultados nos processos de produção e manutenção.',
    context:
      'Uma leitura só é útil quando a equipe sabe o que foi medido e em quais condições. Identificação do instrumento, unidade, procedimento e referências ajudam a tornar o registro interpretável por outras pessoas.',
    example:
      'Uma inspeção pode registrar uma temperatura para acompanhar um equipamento. Para comparar execuções, é necessário manter o ponto de medição e o método definidos, além de informar unidade e contexto de operação.',
    care: 'Guardar números em uma planilha não estabelece, por si só, rastreabilidade metrológica ou adequação do método. A documentação e a avaliação técnica do processo de medição precisam acompanhar a rotina.',
    record:
      'Organize instrumentos, referências de serviço e resultados sem misturar suas funções. Uma ficha por QR pode ajudar a localizar informações operacionais, mas não substitui a documentação metrológica pertinente.',
    rows: [
      ['Grandeza', 'O que será medido'],
      ['Unidade', 'Como o resultado será expresso'],
      ['Método', 'Como a medição será executada'],
      ['Referência', 'Com o que o resultado será relacionado'],
    ],
    related: [
      '/guia/afericao-e-calibracao/',
      '/guia/glossario/exatidao/',
      '/gestao-de-equipamentos/',
    ],
  },
  {
    slug: 'manutenibilidade',
    name: 'Manutenibilidade',
    lead: 'O contexto em que a manutenção acontece também faz parte do desempenho do equipamento.',
    definition:
      'Manutenibilidade é a capacidade de um item ser mantido ou restaurado a uma condição requerida sob condições estabelecidas de manutenção. O conceito envolve o equipamento, os procedimentos e os recursos disponíveis para a atividade.',
    context:
      'Acesso a componentes, clareza da identificação, ferramentas, peças e documentação podem influenciar o trabalho. Avaliar apenas o tempo final de uma intervenção pode esconder essas diferenças de contexto.',
    example:
      'Dois equipamentos podem exigir a mesma substituição de componente, mas ter acessos e necessidades de desmontagem diferentes. Mesmo com equipes semelhantes, a organização e as condições da intervenção podem produzir durações distintas.',
    care: 'Não confunda manutenibilidade com ausência de falhas. Um equipamento pode ter intervenções relativamente simples e ainda apresentar ocorrências frequentes; frequência e restauração são dimensões diferentes.',
    record:
      'Ao registrar uma intervenção, descreva as condições que influenciaram o trabalho. Diferencie espera, acesso, diagnóstico, execução e verificação quando essas informações forem necessárias à análise.',
    rows: [
      ['Acesso', 'É possível alcançar o componente conforme o procedimento?'],
      ['Recursos', 'Ferramentas e peças estavam disponíveis?'],
      ['Informação', 'A documentação utilizada estava clara?'],
      ['Resultado', 'Como a restauração foi verificada?'],
    ],
    related: ['/guia/mttr/', '/guia/homem-hora/', '/guia/overhaul/'],
  },
  {
    slug: 'disponibilidade',
    name: 'Disponibilidade',
    lead: 'Defina o período considerado e o que conta como tempo disponível antes de calcular.',
    definition:
      'Disponibilidade está relacionada à condição de um item poder cumprir a função requerida quando necessário, no contexto estabelecido. Em um indicador simples de tempo, pode ser representada pela parcela de tempo disponível em relação ao período considerado.',
    context:
      'O resultado depende do recorte e das regras: período de operação previsto, paradas incluídas e definição de condição disponível. Indicadores calculados com regras diferentes não devem ser comparados como se medissem a mesma coisa.',
    example:
      'Em um exemplo simplificado, se uma operação considera 100 horas e registra 90 horas disponíveis, o indicador nesse recorte é de 90%. O exemplo não determina quais paradas sua empresa deve incluir nem substitui sua convenção de cálculo.',
    care: 'Não confunda disponibilidade com utilização ou produtividade. Um equipamento pode estar disponível e não ser utilizado; também pode operar sem alcançar o desempenho requerido por outro indicador.',
    record:
      'Preserve os marcos de início e fim das ocorrências e declare as regras de classificação dos tempos. O histórico de equipamentos oferece contexto para compreender o resultado agregado.',
    rows: [
      ['Disponível', 'Condição definida como apta à função no recorte'],
      ['Utilizado', 'Tempo efetivamente empregado na atividade'],
      ['Período considerado', 'Base de tempo declarada para o cálculo'],
    ],
    related: ['/guia/mttr/', '/guia/glossario/confiabilidade/', '/manutencao-preventiva/'],
  },
  {
    slug: 'falha-funcional',
    name: 'Falha funcional',
    lead: 'A classificação depende da função requerida e do desempenho que precisa ser atendido.',
    definition:
      'Falha funcional é o não atendimento de uma função requerida nas condições e no desempenho estabelecidos. Ela pode envolver perda total ou incapacidade de cumprir um critério relevante, conforme a definição adotada pela operação.',
    context:
      'O fato de um equipamento ainda apresentar movimento ou funcionamento parcial não demonstra que todas as suas funções requeridas estejam atendidas. É necessário explicitar qual função e qual critério estão sendo avaliados.',
    example:
      'Uma bomba pode continuar funcionando e não atender à condição de entrega definida para o processo. A observação precisa ser relacionada à função e ao requisito; apenas escrever “ligada” não descreve sua adequação operacional.',
    care: 'Separe função, modo de ocorrência observado e causa investigada. Registrar um sintoma não confirma automaticamente sua causa, e a classificação precisa ser compreendida por quem tratará a ocorrência.',
    record:
      'Identifique o equipamento, o requisito não atendido, a condição observada e o encaminhamento. Preserve as evidências e a avaliação responsável para que o histórico não se reduza a uma classificação sem contexto.',
    rows: [
      ['Função requerida', 'O que precisa ser atendido'],
      ['Condição observada', 'O que foi encontrado na execução'],
      ['Efeito', 'Qual requisito ficou comprometido'],
      ['Encaminhamento', 'Qual próximo passo foi definido'],
    ],
    related: [
      '/guia/defeito-funcional/',
      '/sistema-de-inspecao-de-equipamentos/',
      '/guia/glossario/confiabilidade/',
    ],
  },
  {
    slug: 'ordem-de-servico',
    name: 'Ordem de serviço',
    lead: 'Uma ocorrência precisa de responsável, ação e acompanhamento até a verificação do resultado.',
    definition:
      'Ordem de serviço é um registro utilizado para organizar uma atividade a ser executada. Na manutenção, ela relaciona a necessidade identificada ao equipamento, ao responsável e às informações necessárias para acompanhar o trabalho.',
    context:
      'Sua utilidade depende da clareza do escopo e das transições do processo. Uma descrição inicial, um prazo e um status sem informação sobre a ação realizada podem deixar a gestão sem entender o que de fato aconteceu.',
    example:
      'Uma inspeção identifica uma condição inadequada. O registro é encaminhado, recebe responsável, passa pelo tratamento e segue para verificação. Preservar cada etapa ajuda a distinguir a observação original da ação e da avaliação final.',
    care: 'Evite encerrar uma ocorrência apenas para retirar uma pendência da lista. O registro deve explicar a ação e o resultado, seguindo os critérios definidos pela operação para revisão ou aprovação.',
    record:
      'Relacione a ordem ao equipamento e à ocorrência. Mantenha descrições, responsáveis, datas e evidências das etapas. No Tagronda, o fluxo de pendências ajuda a acompanhar o tratamento e sua revisão.',
    rows: [
      ['Abertura', 'Necessidade e contexto registrados'],
      ['Atribuição', 'Responsável e encaminhamento definidos'],
      ['Tratamento', 'Ação e evidências de execução'],
      ['Revisão', 'Resultado verificado conforme o processo'],
    ],
    related: [
      '/guia/defeito-funcional/',
      '/guia/manutencao-preventiva-e-corretiva/',
      '/gestao-de-equipamentos/',
    ],
  },
];
export const glossary: MarketingPage[] = terms.map((t) => ({
  path: `/guia/glossario/${t.slug}/`,
  kind: 'glossary',
  title: `${t.name}: significado e exemplo na manutenção`,
  description: `Entenda ${t.name.toLocaleLowerCase('pt-BR')}, veja um exemplo na manutenção e saiba quais informações preservar no histórico do equipamento.`,
  h1: t.name,
  lead: t.lead,
  image:
    t.slug === 'valor-nominal' || t.slug === 'exatidao' || t.slug === 'metrologia-industrial'
      ? 'workbench'
      : 'inspection',
  diagram:
    t.slug === 'exatidao' || t.slug === 'metrologia-industrial' || t.slug === 'valor-nominal'
      ? 'measurement'
      : 'reliability',
  sections: [
    s(`O que é ${t.name.toLocaleLowerCase('pt-BR')}`, [t.definition, t.context]),
    {
      heading: 'Um exemplo na rotina',
      paragraphs: [t.example],
      table: { headers: ['Elemento', 'Como interpretar'], rows: t.rows },
    },
    s('Um cuidado de interpretação', [t.care]),
    s('Como organizar a informação', [
      t.record,
      'Consulte também os guias relacionados para conectar o conceito ao cadastro, à inspeção e ao acompanhamento das ocorrências.',
    ]),
  ],
  faqs: [
    ['Qual é o primeiro passo para usar esse conceito?', t.context],
    ['O que evitar ao interpretar um registro?', t.care],
    ['Quais informações vale preservar?', t.record],
  ],
  related: t.related,
}));
