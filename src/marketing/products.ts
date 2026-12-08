import { section as s, type MarketingPage } from './types';
export const products: MarketingPage[] = [
  {
    path: '/',
    kind: 'home',
    title: 'Plano de manutenção preventiva com QR Code | Tagronda',
    description:
      'Organize seu plano de manutenção preventiva, identifique equipamentos com QR Code e acompanhe inspeções, fotos e pendências da equipe.',
    h1: 'Plano de manutenção preventiva',
    lead: 'Da etiqueta no equipamento ao registro da inspeção. Organize o trabalho da equipe e encontre o histórico pelo QR Code.',
    image: 'inspection',
    diagram: 'workflow',
    sections: [
      s('Uma rotina que sai do papel e chega ao equipamento', [
        'Um plano de manutenção preventiva organiza o que precisa ser verificado, em qual equipamento, com que frequência e por quem. Sua utilidade aparece na execução: o responsável precisa encontrar a tarefa, registrar o que observou e comunicar uma pendência sem perder o contexto.',
        'O Tagronda conecta o cadastro do equipamento, sua etiqueta QR, o checklist no celular e o histórico da empresa. Assim, uma observação feita em campo pode ser consultada pela gestão com o responsável, a data e a foto correspondente.',
      ]),
      s(
        'Como funciona na prática',
        [
          'Comece por uma unidade e pelos equipamentos que sua equipe já acompanha. Cadastre nome, código, local e responsável. Depois, escolha o checklist adequado à rotina e imprima as etiquetas.',
          'No local de trabalho, o operador abre o QR Code, entra com seu acesso e preenche a inspeção. O registro enviado fica disponível para a empresa. Quando há uma não conformidade, a equipe pode acompanhar seu tratamento e revisão.',
        ],
        [
          'Cadastre e identifique o equipamento.',
          'Defina a rotina e o responsável.',
          'Registre respostas, observações e fotos no celular.',
          'Acompanhe o histórico e as pendências no painel.',
        ],
      ),
      s(
        'O que uma boa manutenção preventiva precisa registrar',
        [
          'Uma lista de equipamentos, sozinha, não forma um plano. Relacione cada atividade ao ativo correto, descreva o resultado esperado e estabeleça uma frequência compatível com as orientações do fabricante e as condições de uso.',
          'Separe uma inspeção visual de uma intervenção de manutenção. Um checklist pode revelar uma condição que exige avaliação; ele não autoriza automaticamente um reparo nem substitui a atuação de uma pessoa habilitada.',
        ],
        [
          'Equipamento e localização identificados.',
          'Atividade e critério de verificação claros.',
          'Periodicidade e responsável definidos.',
          'Evidências e acompanhamento das ocorrências.',
        ],
      ),
      s('Comece com um processo que a equipe consegue manter', [
        'Teste a rotina em um grupo pequeno de ativos. Observe quanto tempo leva para abrir a ficha, entender as perguntas e concluir o registro. Ajuste perguntas ambíguas antes de ampliar a operação.',
        'A demonstração permite conhecer o fluxo com dados de exemplo. Para registrar dados da sua equipe, use um espaço de trabalho com contas próprias. O histórico de uma empresa fica associado ao acesso dessa empresa.',
      ]),
    ],
    faqs: [
      [
        'Preciso instalar um aplicativo?',
        'O fluxo de inspeção funciona no navegador do celular. O envio de registros e fotos precisa de conexão com o serviço.',
      ],
      [
        'O QR Code deixa meus registros públicos?',
        'O QR Code leva à ficha do equipamento. O acesso aos dados reais depende de uma conta autorizada na empresa.',
      ],
      [
        'Posso conhecer antes de cadastrar minha operação?',
        'Sim. A demonstração pública usa exemplos identificados como demonstração. Os registros reais ficam no ambiente da empresa.',
      ],
    ],
    related: [
      '/checklist-de-inspecao/',
      '/etiquetas-qr-para-equipamentos/',
      '/guia/qr-code-na-manutencao/',
    ],
    tool: 'plan',
  },
  {
    path: '/sistema-de-inspecao-de-equipamentos/',
    kind: 'product',
    title: 'Sistema de inspeção de equipamentos com QR | Tagronda',
    description:
      'Padronize inspeções de equipamentos com checklist no celular, fotos, identificação por QR Code e histórico para a gestão.',
    h1: 'Sistema de inspeção de equipamentos',
    lead: 'A mesma ficha para quem inspeciona em campo e para quem acompanha os resultados na gestão.',
    image: 'inspection',
    diagram: 'workflow',
    sections: [
      s('Inspecionar, registrar e acompanhar', [
        'Um sistema de inspeção reúne identificação do ativo, critérios de verificação e evidências de cada execução. Seu objetivo é transformar uma observação em um registro que outra pessoa consiga entender e acompanhar.',
        'No Tagronda, o cadastro e a etiqueta QR direcionam o operador para o equipamento correto. O checklist orienta a coleta; o painel reúne as inspeções e as pendências. Cada etapa permanece ligada ao mesmo ativo.',
      ]),
      s(
        'Um checklist adequado à atividade',
        [
          'Perguntas genéricas como “está tudo certo?” deixam margem para interpretações. Prefira itens observáveis: existência de vazamento visível, integridade de uma identificação ou leitura dentro de uma faixa previamente definida.',
          'Use os modelos de inspeção para organizar seções e tipos de resposta. Em uma não conformidade, descreva o que foi encontrado e acrescente uma foto quando ela ajudar a esclarecer a situação.',
        ],
        [
          'Conformidade, não conformidade ou não aplicável.',
          'Leituras numéricas com critérios definidos.',
          'Perguntas condicionais quando fizerem sentido.',
          'Observações e fotos ligadas ao item verificado.',
        ],
      ),
      s('Do campo para a gestão', [
        'O operador usa sua própria conta para executar a inspeção. Depois da confirmação do envio, a gestão consulta o registro e suas evidências em outro dispositivo. Um rascunho local ainda não equivale a um registro recebido pela empresa.',
        'A equipe pode distinguir o resultado da inspeção do tratamento de uma ocorrência. Encontrar um defeito, executar uma ação e revisar o resultado são etapas diferentes e merecem registros diferentes.',
      ]),
      s('Implantação em uma unidade', [
        'Escolha uma rotina recorrente e um pequeno conjunto de equipamentos. Valide o cadastro, teste a leitura das etiquetas no local real e acompanhe as primeiras execuções com a equipe.',
        'Avalie perguntas sem resposta, fotos pouco claras e itens que sempre recebem “não aplicável”. Esses sinais ajudam a melhorar o modelo antes de ampliar o uso.',
      ]),
    ],
    faqs: [
      [
        'Quem aparece como inspetor?',
        'O registro real usa a identidade da pessoa autenticada que enviou a inspeção.',
      ],
      [
        'Posso anexar uma foto?',
        'Sim. Os fluxos de inspeção permitem registrar evidências fotográficas nos itens.',
      ],
      [
        'O sistema substitui o procedimento técnico?',
        'O sistema organiza a execução e o histórico. Os critérios e procedimentos precisam ser definidos pela operação responsável.',
      ],
    ],
    related: ['/checklist-de-inspecao/', '/gestao-de-equipamentos/', '/guia/defeito-funcional/'],
  },
  {
    path: '/checklist-de-inspecao/',
    kind: 'product',
    title: 'Checklist de inspeção: modelo para usar e baixar | Tagronda',
    description:
      'Use um modelo de checklist de inspeção de equipamentos, baixe em CSV e veja como registrar respostas, fotos e pendências pelo celular.',
    h1: 'Checklist de inspeção',
    lead: 'Perguntas claras, um equipamento identificado e uma evidência que ajuda a decidir o próximo passo.',
    image: 'inspection',
    diagram: 'workflow',
    tool: 'checklist',
    sections: [
      s('O que torna um checklist útil', [
        'Um checklist de inspeção é uma lista organizada de verificações para uma atividade. Ele ajuda a manter consistência entre execuções e pessoas, mas só funciona bem quando cada pergunta indica o que observar e como registrar o resultado.',
        'O modelo abaixo é um ponto de partida para uma inspeção visual geral. Adapte as perguntas ao equipamento, ao ambiente, ao procedimento da empresa e à competência de quem executa. Não use uma lista genérica como autorização para intervir em máquinas.',
      ]),
      s(
        'Como preencher sem perder informação',
        [
          'Confira primeiro o código e a localização. Em seguida, percorra os itens com atenção ao critério de cada pergunta. Registre “não aplicável” somente quando a verificação realmente não se aplicar àquela situação.',
          'Quando encontrar uma condição inadequada, descreva o local e o que foi observado. Uma foto pode complementar a descrição, mas não substitui um relato que permita localizar e compreender o problema.',
        ],
        [
          'Identifique equipamento, data e responsável.',
          'Responda cada item de forma explícita.',
          'Descreva toda não conformidade.',
          'Confirme o envio e acompanhe a pendência.',
        ],
      ),
      s('Exemplo de critérios de uma inspeção visual', [
        'A mesma resposta pode significar coisas diferentes em equipes diferentes. Combine o critério antes de colocar o checklist em uso. A tabela mostra uma estrutura de perguntas, não um procedimento universal.',
      ]),
      s('Da planilha ao registro por QR Code', [
        'O CSV ajuda a começar e a discutir o conteúdo com a equipe. Quando várias pessoas precisam consultar o mesmo histórico, o próximo passo é ligar o checklist ao cadastro do equipamento.',
        'Com o Tagronda, a etiqueta abre a ficha no celular e a inspeção enviada fica disponível no painel. O objetivo é manter identificação, respostas e evidências juntas, sem depender de localizar uma conversa ou uma planilha diferente a cada execução.',
      ]),
    ],
    faqs: [
      [
        'Posso baixar o checklist sem criar conta?',
        'Sim. O modelo em CSV está disponível nesta página.',
      ],
      [
        'Preencher o exemplo envia dados para a empresa?',
        'Não. O exemplo serve para experimentar e baixar uma lista. Registros compartilhados são feitos no ambiente de trabalho do Tagronda.',
      ],
      [
        'Como adaptar para outro equipamento?',
        'Revise perguntas, critérios, periodicidade e necessidades de evidência com a pessoa responsável pela rotina.',
      ],
    ],
    related: [
      '/guia/como-fazer-checklist-de-inspecao/',
      '/sistema-de-inspecao-de-equipamentos/',
      '/guia/defeito-funcional/',
    ],
  },
  {
    path: '/etiquetas-qr-para-equipamentos/',
    kind: 'product',
    title: 'Etiqueta QR para equipamentos e inspeções | Tagronda',
    description:
      'Identifique equipamentos com etiquetas QR e conecte o ativo físico à ficha, ao checklist e ao histórico de inspeções da sua empresa.',
    h1: 'Etiqueta QR para equipamentos',
    lead: 'Uma identificação no ativo. Um caminho direto para a ficha e para a próxima inspeção.',
    image: 'inspection',
    diagram: 'workflow',
    sections: [
      s('O que vai na etiqueta', [
        'Uma etiqueta de equipamento deve permitir identificação mesmo quando o celular não está à mão. Inclua um código legível e um QR Code que leve à ficha correta. O código humano ajuda em consultas, trocas de turno e conferências de cadastro.',
        'No Tagronda, o endereço do QR Code corresponde ao equipamento cadastrado. A etiqueta conecta o objeto físico ao histórico digital; ela não precisa expor dados operacionais sensíveis para quem simplesmente a encontrou.',
      ]),
      s(
        'Escolha o local e o material com a operação',
        [
          'Considere sujeira, umidade, calor, exposição ao sol e produtos utilizados na limpeza. A escolha do material e do adesivo deve acompanhar as condições reais do local. Faça um teste antes de produzir um lote grande.',
          'Aplique a etiqueta em uma superfície que permita leitura segura, sem cobrir avisos, placas técnicas ou identificações originais. O operador não deve precisar entrar em uma área de risco para alcançar o QR Code.',
        ],
        [
          'Mantenha contraste e margem em torno do código.',
          'Inclua identificação humana legível.',
          'Teste com os celulares usados pela equipe.',
          'Confira a associação entre etiqueta e equipamento.',
        ],
      ),
      s('Uma implantação simples e verificável', [
        'Cadastre um equipamento, gere sua etiqueta e faça a primeira leitura no local de instalação. Verifique se o nome, o código e o local correspondem ao ativo diante de você.',
        'Depois, execute uma inspeção de teste com uma conta autorizada e confirme o registro no painel. Só então repita o processo para os demais ativos. Essa conferência evita etiquetas trocadas e registros ligados ao equipamento errado.',
      ]),
      s('Como cuidar da identificação ao longo do tempo', [
        'Inclua a legibilidade da etiqueta na rotina de conferência. Se houver desgaste, substitua a impressão preservando a associação com o cadastro existente.',
        'Quando um equipamento mudar de local, atualize a ficha. Quando sair de operação, preserve seu histórico e sinalize a situação no cadastro em vez de reaproveitar sua identificação para outro ativo.',
      ]),
    ],
    faqs: [
      [
        'O QR Code funciona com a câmera do celular?',
        'Ele contém um endereço web, que pode ser aberto por uma câmera ou leitor compatível. A ficha real exige acesso autorizado.',
      ],
      [
        'Preciso comprar um leitor dedicado?',
        'O fluxo foi pensado para uso no navegador do celular. Teste os aparelhos disponíveis na sua operação.',
      ],
      [
        'Posso imprimir novamente?',
        'Sim. Use a etiqueta do mesmo cadastro para manter o vínculo com o histórico.',
      ],
    ],
    related: [
      '/controle-de-ativos/',
      '/guia/qr-code-na-manutencao/',
      '/sistema-de-inspecao-de-equipamentos/',
    ],
  },
  {
    path: '/gestao-de-equipamentos/',
    kind: 'product',
    title: 'Gestão de equipamentos: cadastro e histórico | Tagronda',
    description:
      'Organize a gestão de equipamentos com identificação, localização, responsável, inspeções e histórico acessível por QR Code.',
    h1: 'Gestão de equipamentos',
    lead: 'Saiba qual é o ativo, onde ele está e o que já foi observado pela equipe.',
    image: 'workbench',
    diagram: 'calendar',
    sections: [
      s('Organize a base antes de ampliar o controle', [
        'A gestão de equipamentos começa com um cadastro confiável. Duplicidades, nomes pouco claros e responsáveis indefinidos dificultam até as rotinas mais simples. Um bom inventário operacional permite encontrar o ativo sem depender da memória de uma pessoa.',
        'Use códigos únicos e uma convenção de nomes compreensível para a equipe. Registre local, setor, categoria e responsável. Acrescente fabricante, modelo e número de série quando essas informações ajudarem a identificar o equipamento.',
      ]),
      s(
        'Um histórico ligado ao equipamento',
        [
          'Fotos e observações têm mais valor quando estão vinculadas ao ativo correto e à execução que as originou. Isso permite compreender a sequência dos fatos, comparar condições e preparar uma intervenção.',
          'No Tagronda, a ficha reúne informações do cadastro e registros de inspeção. O QR Code ajuda a chegar a essa ficha no local de uso. A gestão consulta o mesmo histórico para acompanhar a rotina e as pendências.',
        ],
        [
          'Identificação consistente.',
          'Localização e responsabilidade.',
          'Checklists e periodicidades.',
          'Histórico e evidências por equipamento.',
        ],
      ),
      s('Cadastro, inspeção e manutenção são camadas diferentes', [
        'O cadastro descreve o equipamento. A inspeção registra uma condição observada em um momento. O tratamento registra o que foi feito diante de uma ocorrência. Separar essas camadas ajuda a evitar um histórico composto apenas por anotações soltas.',
        'Use a classificação de situações para organizar decisões. Um equipamento desativado ainda pode ter histórico relevante; uma ocorrência em revisão ainda precisa ser acompanhada.',
      ]),
      s('O que acompanhar na primeira implantação', [
        'Comece medindo a qualidade do cadastro e a adesão à rotina: ativos corretamente identificados, inspeções efetivamente recebidas e ocorrências com descrição suficiente.',
        'Em seguida, avalie indicadores compatíveis com a qualidade dos dados. Métricas como MTTR exigem definições consistentes dos tempos considerados. Um painel não corrige registros incompletos na origem.',
      ]),
    ],
    faqs: [
      [
        'Gestão de equipamentos é só inventário?',
        'O inventário é a base. A gestão operacional também acompanha responsáveis, condições, inspeções e ações ao longo do tempo.',
      ],
      [
        'Posso manter o histórico de um ativo desativado?',
        'Sim. Desativar um equipamento permite preservar seus registros sem tratá-lo como parte da rotina ativa.',
      ],
      [
        'Por onde começar com uma base desorganizada?',
        'Escolha uma unidade, padronize os códigos e confira o cadastro no local antes de ampliar a operação.',
      ],
    ],
    related: ['/controle-de-ativos/', '/manutencao-preventiva/', '/guia/mttr/'],
  },
  {
    path: '/manutencao-preventiva/',
    kind: 'product',
    title: 'Plano de manutenção preventiva: modelo e cronograma',
    description:
      'Monte um plano de manutenção preventiva com equipamentos, tarefas, frequência e responsáveis. Baixe um modelo e organize a execução por QR Code.',
    h1: 'Plano de manutenção preventiva: do modelo à execução',
    lead: 'Um cronograma útil diz o que fazer, em qual equipamento e como confirmar a execução.',
    image: 'workbench',
    diagram: 'calendar',
    tool: 'plan',
    sections: [
      s('O que é um plano de manutenção preventiva', [
        'Um plano de manutenção preventiva reúne atividades programadas para acompanhar e conservar equipamentos antes de uma falha. Ele relaciona ativo, tarefa, frequência, responsável e forma de registrar o resultado.',
        'A frequência deve considerar documentação do fabricante, condições de uso, histórico e critérios da operação. Copiar a mesma periodicidade para todos os ativos pode produzir tanto trabalho desnecessário quanto verificações insuficientes.',
      ]),
      s(
        'Como montar o primeiro plano',
        [
          'Liste os equipamentos de uma área e escolha as atividades que já têm procedimento definido. Descreva cada tarefa de forma objetiva, indique a referência técnica utilizada e atribua um responsável.',
          'Teste o plano em uma escala que permita acompanhar as primeiras execuções. Ajuste duração, clareza das perguntas e necessidades de evidência com base na experiência real da equipe.',
        ],
        [
          'Defina os equipamentos e a área atendida.',
          'Descreva atividades e critérios de verificação.',
          'Estabeleça frequência, responsável e janela de execução.',
          'Registre o resultado e o próximo passo.',
        ],
      ),
      s('Exemplo de cronograma', [
        'Um cronograma pode organizar tarefas diárias, semanais e mensais. A tabela abaixo é apenas um exemplo de estrutura: as atividades e intervalos precisam ser definidos para cada operação.',
        'Distinga a data prevista da data realizada. Quando uma atividade atrasa, preserve essa informação. Um registro de execução posterior não deve apagar o fato de que havia uma pendência.',
      ]),
      s('Como usar o plano no Tagronda', [
        'Vincule o equipamento a um modelo de inspeção e organize as tarefas por responsável. O operador pode acessar a ficha pelo QR Code e registrar a execução no celular. A gestão acompanha o resultado e as ocorrências.',
        'O modelo em CSV ajuda a estruturar a rotina antes da implantação. Use a demonstração para conhecer o fluxo e o ambiente da empresa para compartilhar dados reais entre as pessoas autorizadas.',
      ]),
    ],
    faqs: [
      [
        'Existe uma periodicidade universal?',
        'Não. A definição depende do equipamento, das orientações aplicáveis e das condições de operação.',
      ],
      [
        'O modelo substitui um plano técnico?',
        'Ele organiza as informações. O conteúdo técnico e as atividades precisam ser definidos pela pessoa responsável.',
      ],
      [
        'Qual a diferença entre plano e checklist?',
        'O plano organiza o que deve ocorrer e quando. O checklist detalha as verificações de uma execução.',
      ],
    ],
    related: [
      '/guia/manutencao-preventiva-e-corretiva/',
      '/checklist-de-inspecao/',
      '/guia/como-fazer-checklist-de-inspecao/',
    ],
  },
  {
    path: '/controle-de-ativos/',
    kind: 'product',
    title: 'Controle de ativos com QR Code e histórico | Tagronda',
    description:
      'Ligue o controle de ativos ao trabalho em campo com etiquetas QR, cadastro de equipamentos, responsáveis e histórico de inspeções.',
    h1: 'Controle de ativos com QR Code',
    lead: 'Identificação física e cadastro digital trabalhando juntos na rotina da equipe.',
    image: 'inspection',
    diagram: 'workflow',
    sections: [
      s('O que significa controlar um ativo na operação', [
        'Controlar um ativo operacional significa conseguir identificá-lo, localizar seu cadastro e acompanhar o que acontece com ele. O código precisa distinguir aquele equipamento dos demais, mesmo quando existem vários modelos iguais.',
        'A identificação por QR Code facilita o acesso à ficha. O valor do controle depende da atualização do cadastro e da disciplina de registrar as atividades no ativo correto.',
      ]),
      s(
        'Quais informações organizar',
        [
          'Defina primeiro o conjunto mínimo de dados que a equipe consegue manter atualizado: código, nome, local e responsável. Acrescente dados técnicos quando eles ajudarem no trabalho, evitando campos sem uso claro.',
          'Combine uma regra para mudanças de local, substituições e desativações. Reaproveitar o código de um equipamento para outro pode misturar históricos e prejudicar a interpretação dos registros.',
        ],
        [
          'Código único e nome reconhecível.',
          'Local, setor e pessoa responsável.',
          'Dados técnicos relevantes.',
          'Inspeções, fotos e ocorrências vinculadas.',
        ],
      ),
      s('Como o QR Code ajuda no dia a dia', [
        'Ao abrir a etiqueta, o operador chega à ficha do equipamento. Isso reduz o caminho entre a observação em campo e seu registro, sem exigir que a pessoa encontre manualmente o ativo em uma lista extensa.',
        'A equipe autorizada consulta a mesma ficha em outros dispositivos. O QR Code oferece acesso ao endereço; a autorização para ler ou registrar dados permanece associada à conta da empresa.',
      ]),
      s('Controle operacional e controle patrimonial', [
        'O histórico de uso e manutenção é uma dimensão do controle de ativos. Depreciação contábil, avaliação patrimonial e obrigações fiscais são processos diferentes.',
        'Use o Tagronda para organizar equipamentos e sua rotina de inspeções. Antes de adotar uma ferramenta como parte de um processo mais amplo, delimite quais dados e atividades serão tratados nela.',
      ]),
    ],
    faqs: [
      [
        'QR Code substitui o código do equipamento?',
        'Os dois se complementam. O código legível ajuda a conferir a identificação mesmo sem abrir o link.',
      ],
      [
        'Posso usar em equipamentos parecidos?',
        'Sim. Cada cadastro deve ter sua própria identificação, independentemente de fabricante ou modelo serem iguais.',
      ],
      [
        'É um sistema de depreciação contábil?',
        'O foco apresentado aqui é o controle operacional de equipamentos, inspeções e histórico.',
      ],
    ],
    related: [
      '/etiquetas-qr-para-equipamentos/',
      '/gestao-de-equipamentos/',
      '/guia/qr-code-na-manutencao/',
    ],
  },
  {
    path: '/sistema-de-gestao-de-extintores/',
    kind: 'product',
    title: 'Sistema de gestão de extintores com QR Code | Tagronda',
    description:
      'Organize o cadastro e as inspeções visuais de extintores com identificação QR, checklist, fotos e acompanhamento de pendências.',
    h1: 'Sistema de gestão de extintores',
    lead: 'Identifique cada ponto, registre a verificação e preserve o histórico das ocorrências observadas.',
    image: 'inspection',
    diagram: 'calendar',
    sections: [
      s('Organização da rotina de verificação', [
        'Um sistema de gestão de extintores, ou SGE, organiza equipamentos, locais e registros. Um inventário claro ajuda a equipe a encontrar o ponto correto e identificar qual item foi verificado.',
        'O Tagronda pode organizar o cadastro, a identificação por QR e os registros de inspeção visual. O responsável define o checklist, os intervalos e o encaminhamento das ocorrências de acordo com o procedimento adotado na operação.',
      ]),
      s(
        'O que registrar no cadastro e no checklist',
        [
          'Inclua a identificação do equipamento e sua localização. Registre os dados que a equipe está autorizada a conferir e que sejam necessários ao seu processo, como referências de manutenção e observações do ponto de instalação.',
          'Um checklist visual pode registrar acesso ao equipamento, legibilidade da identificação e condições externas observáveis. O conteúdo deve ser definido por quem responde tecnicamente pela rotina.',
        ],
        [
          'Código e localização sem ambiguidade.',
          'Referência do procedimento utilizado.',
          'Resultado de cada verificação visual.',
          'Fotos e encaminhamento das irregularidades.',
        ],
      ),
      s('Do apontamento ao acompanhamento', [
        'Uma condição inadequada precisa de descrição suficiente para ser localizada. Registre o que foi observado, em qual ponto e qual encaminhamento foi definido. Não trate uma foto sem contexto como conclusão de uma ocorrência.',
        'No painel, diferencie a inspeção registrada da ação corretiva e da sua revisão. A confirmação de uma tarefa no sistema não equivale à emissão de um certificado ou à realização de manutenção especializada.',
      ]),
      s('Limites claros para uma implantação segura', [
        'A ferramenta organiza dados e evidências. Ela não executa recarga, ensaio, dimensionamento ou certificação de extintores e não transforma um checklist genérico em comprovação de conformidade.',
        'Faça a implantação em conjunto com a pessoa responsável pelo processo. Valide a localização das etiquetas e a clareza dos itens antes de utilizar o fluxo na rotina de uma unidade.',
      ]),
    ],
    faqs: [
      [
        'O Tagronda faz recarga ou certificação?',
        'Não. A ferramenta apresentada organiza cadastros, verificações e histórico; serviços técnicos são atividades distintas.',
      ],
      [
        'Posso anexar fotos da inspeção visual?',
        'Sim. As evidências ficam vinculadas ao registro enviado no ambiente da empresa.',
      ],
      [
        'Qual checklist devo usar?',
        'Use um modelo definido pela pessoa responsável pela rotina e adequado ao equipamento e ao procedimento da operação.',
      ],
    ],
    related: [
      '/checklist-de-inspecao/',
      '/etiquetas-qr-para-equipamentos/',
      '/guia/como-fazer-checklist-de-inspecao/',
    ],
  },
];
