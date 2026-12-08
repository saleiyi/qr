import { section as s, type MarketingPage } from './types';
export const guides: MarketingPage[] = [
  {
    path: '/guia/defeito-funcional/',
    kind: 'guide',
    title: 'Defeito funcional: definição, exemplos e registro',
    description:
      'Entenda o que é defeito funcional, como diferenciá-lo de uma falha e quais informações registrar para acompanhar uma ocorrência em equipamentos.',
    h1: 'Defeito funcional',
    lead: 'Uma condição observada ganha utilidade quando a equipe consegue entender seu efeito sobre a função do equipamento.',
    image: 'workbench',
    diagram: 'comparison',
    sections: [
      s('O que é defeito funcional', [
        'Um defeito funcional é uma condição inadequada relacionada ao desempenho de uma função do equipamento. O ativo pode continuar operando, mas apresentar uma alteração que exige avaliação: ruído diferente, vazamento observável ou resultado fora de um critério definido.',
        'Na prática, a terminologia varia entre operações. O importante é declarar qual função está sendo avaliada, qual é o desempenho esperado e o que foi observado. Uma classificação sem esse contexto pode esconder situações muito diferentes sob a mesma palavra.',
      ]),
      s('Defeito e falha não descrevem necessariamente o mesmo estado', [
        'Uma falha funcional ocorre quando o ativo deixa de atender uma função requerida nas condições estabelecidas. Uma condição de degradação pode ser identificada antes dessa perda, mas nem todo defeito observado permite prever quando ou se uma falha acontecerá.',
        'Evite concluir que “ainda funciona” significa “pode continuar em qualquer condição”. A decisão operacional depende dos critérios e do procedimento de avaliação adotados pela empresa.',
      ]),
      {
        heading: 'Exemplos para discutir com a equipe',
        paragraphs: [
          'Considere a função requerida antes de classificar. Os exemplos ajudam a organizar a conversa e não substituem uma avaliação técnica do equipamento.',
        ],
        table: {
          headers: ['Observação', 'Contexto necessário', 'Registro útil'],
          rows: [
            [
              'Vazamento visível',
              'Local, intensidade observada e critério do processo',
              'Foto do ponto e descrição da condição',
            ],
            [
              'Temperatura acima da faixa',
              'Ponto de medição, unidade e limite definido',
              'Valor, horário e referência utilizada',
            ],
            [
              'Equipamento não inicia',
              'Condições da tentativa e função requerida',
              'Ocorrência e encaminhamento registrado',
            ],
          ],
        },
      },
      s(
        'Como registrar uma ocorrência que outra pessoa consiga tratar',
        [
          'Identifique o equipamento e a função afetada. Escreva o que foi encontrado sem substituir observação por diagnóstico não confirmado. “Ruído intermitente na região do acoplamento durante a condição X” é mais informativo que “motor ruim”.',
          'Acrescente evidências e o encaminhamento definido. No Tagronda, o checklist e a ocorrência podem manter essa informação associada à ficha do ativo. O histórico ajuda a acompanhar a evolução sem misturar identificação, tratamento e revisão.',
        ],
        [
          'Código e local do equipamento.',
          'Condição observada e contexto da inspeção.',
          'Critério de aceitação ou referência utilizada.',
          'Foto, responsável e encaminhamento.',
        ],
      ),
      s('Como acompanhar depois do registro', [
        'A ocorrência precisa de responsável e próximo passo. Registre a ação realizada e a evidência do resultado, preservando a observação original para que a sequência possa ser compreendida.',
        'Ao revisar casos recorrentes, compare descrições, condições de operação e intervenções. Um histórico consistente pode apoiar uma investigação, mas uma lista de apontamentos isolados não demonstra por si só a causa do problema.',
      ]),
    ],
    faqs: [
      [
        'Todo defeito exige parada imediata?',
        'A decisão depende da condição, do risco e dos critérios técnicos da operação. O registro deve apoiar esse processo, não substituir a avaliação.',
      ],
      [
        'Uma foto basta para registrar o defeito?',
        'A foto ajuda, mas precisa de identificação e descrição do que está sendo mostrado.',
      ],
      [
        'Posso registrar sem ter um diagnóstico?',
        'Sim. Descreva a observação e seu contexto, diferenciando fatos observados de hipóteses.',
      ],
    ],
    related: [
      '/sistema-de-inspecao-de-equipamentos/',
      '/checklist-de-inspecao/',
      '/guia/manutencao-preventiva-e-corretiva/',
    ],
  },
  {
    path: '/guia/qr-code-na-manutencao/',
    kind: 'guide',
    title: 'QR Code na manutenção: da etiqueta ao histórico',
    description:
      'Veja como usar QR Code na manutenção para identificar equipamentos, abrir checklists e conectar evidências de campo ao histórico da empresa.',
    h1: 'QR Code na manutenção',
    lead: 'A etiqueta encurta o caminho até a informação. O processo define o que será feito com ela.',
    image: 'inspection',
    diagram: 'workflow',
    sections: [
      s('O que o QR Code faz nesse processo', [
        'Um QR Code pode guardar o endereço da ficha de um equipamento. Quando a pessoa faz a leitura com um aparelho compatível, abre esse endereço e encontra o caminho para consultar informações ou registrar uma atividade.',
        'O código, sozinho, não realiza a inspeção e não garante que o cadastro esteja correto. Seu valor está na ligação entre o ativo físico, os dados atualizados e uma rotina que a equipe consegue executar.',
      ]),
      s(
        'Desenhe o fluxo antes de imprimir',
        [
          'Defina o que a pessoa deve encontrar ao abrir a etiqueta: identificação, local, histórico e ações disponíveis. Em um ambiente com dados privados, também é necessário definir quem pode consultar e quem pode registrar.',
          'No Tagronda, a ficha real utiliza acesso autorizado. A demonstração é separada do ambiente de trabalho. Isso permite apresentar o produto sem transformar registros da empresa em uma página pública.',
        ],
        [
          'Leitura da etiqueta.',
          'Confirmação do equipamento.',
          'Acesso com a conta da equipe.',
          'Execução e confirmação do envio.',
        ],
      ),
      {
        heading: 'Exemplo de implantação em cinco equipamentos',
        paragraphs: [
          'Um lote pequeno ajuda a encontrar problemas de identificação e leitura antes de replicar a solução. Faça o teste no local de uso, com iluminação e aparelhos representativos da rotina.',
        ],
        table: {
          headers: ['Etapa', 'Verificação', 'Resultado esperado'],
          rows: [
            ['Cadastro', 'Código, nome e local', 'Um cadastro por equipamento'],
            ['Etiqueta', 'Margem, contraste e material', 'Leitura sem acesso a área de risco'],
            ['Acesso', 'Conta e permissões', 'Dados acessíveis apenas à equipe autorizada'],
            ['Execução', 'Resposta, foto e envio', 'Registro consultável na gestão'],
          ],
        },
      },
      s('Cuidados com localização e legibilidade', [
        'Não cubra placas técnicas, avisos ou identificações originais. Escolha uma posição acessível e avalie as condições de sujeira, calor, umidade e limpeza antes de definir o material.',
        'Inclua um código legível ao lado do QR. Se a impressão sofrer desgaste, a equipe ainda poderá identificar o ativo e solicitar a reposição correta. Teste uma nova etiqueta preservando o vínculo com o histórico existente.',
      ]),
      s('O que acompanhar após colocar em uso', [
        'Observe se as pessoas encontram a ficha, entendem o checklist e conseguem confirmar o envio. Corrija etiquetas trocadas e perguntas ambíguas rapidamente, mantendo o cadastro como referência.',
        'Avalie o processo pelo trabalho concluído e pelo histórico utilizável. Contar leituras de QR não é o mesmo que contar inspeções realizadas, e um rascunho no celular ainda não é um registro recebido pelo sistema.',
      ]),
    ],
    faqs: [
      [
        'Preciso de um QR diferente para cada ativo?',
        'Para abrir diretamente a ficha de cada equipamento, use o código associado ao respectivo cadastro.',
      ],
      [
        'É preciso estar conectado?',
        'O acesso ao serviço e a confirmação do envio de registros exigem conexão.',
      ],
      [
        'Onde testar o fluxo antes de implantar?',
        'A demonstração do Tagronda permite conhecer o caminho da ficha ao checklist com exemplos.',
      ],
    ],
    related: [
      '/etiquetas-qr-para-equipamentos/',
      '/controle-de-ativos/',
      '/checklist-de-inspecao/',
    ],
  },
  {
    path: '/guia/como-fazer-checklist-de-inspecao/',
    kind: 'guide',
    title: 'Como fazer checklist de inspeção de equipamentos',
    description:
      'Aprenda a estruturar um checklist com identificação, perguntas observáveis, critérios de resposta e evidências. Inclui modelo para baixar.',
    h1: 'Como fazer checklist de inspeção',
    lead: 'Transforme uma rotina conhecida em perguntas que pessoas diferentes consigam interpretar da mesma forma.',
    image: 'inspection',
    diagram: 'workflow',
    tool: 'checklist',
    sections: [
      s('Comece pelo objetivo e pelo equipamento', [
        'Antes de escrever perguntas, defina qual atividade será registrada e em quais equipamentos ela se aplica. Uma inspeção visual de início de turno tem um objetivo diferente de uma intervenção de manutenção programada.',
        'Converse com as pessoas que executam e com quem responde pelo procedimento. Liste as condições que precisam ser verificadas e as referências utilizadas para interpretar cada resposta.',
      ]),
      s(
        'Escreva perguntas observáveis',
        [
          'Troque expressões vagas por critérios que orientem a observação. Em vez de “equipamento bom”, descreva a condição que será conferida e, quando houver medição, informe ponto, unidade e faixa esperada.',
          'Evite reunir verificações independentes em uma única pergunta. Se uma parte estiver conforme e outra não, o operador precisa conseguir registrar essa diferença sem inventar uma interpretação para o item.',
        ],
        [
          'Um objetivo por pergunta.',
          'Critério compreensível para a equipe.',
          'Tipo de resposta adequado à verificação.',
          'Orientação sobre observações e evidências.',
        ],
      ),
      s('Organize o preenchimento na ordem de execução', [
        'Agrupe os itens por etapa ou região do equipamento, respeitando o procedimento da operação. Coloque a identificação antes das verificações e deixe claro como relatar uma condição inadequada.',
        'Use perguntas condicionais apenas quando elas evitarem trabalho sem ocultar informação necessária. Se um item não se aplicar, a resposta deve deixar essa decisão explícita.',
      ]),
      s('Faça um teste com quem vai usar', [
        'Peça para uma pessoa executar o checklist em uma situação representativa. Observe dúvidas, tempo de preenchimento e pontos em que faltou uma alternativa de resposta. Um teste acompanhado costuma revelar problemas que não aparecem ao revisar o texto na mesa.',
        'Confira também o resultado recebido pela gestão: é possível identificar o ativo, entender a observação e localizar a evidência? Se a resposta for não, ajuste a estrutura antes de ampliar o uso.',
      ]),
      s('Publique uma versão e preserve o histórico', [
        'Quando a lista mudar, diferencie o novo modelo das execuções anteriores. Uma pergunta revisada não deve alterar retroativamente o sentido de uma resposta já enviada.',
        'No Tagronda, a equipe pode trabalhar com modelos e versões de checklist, registrar evidências e consultar o histórico por equipamento. Use o modelo para discussão inicial e depois organize a rotina compartilhada no ambiente da empresa.',
      ]),
    ],
    faqs: [
      [
        'Quantas perguntas devo incluir?',
        'Inclua as verificações necessárias ao objetivo. Uma lista mais longa não é automaticamente uma inspeção melhor.',
      ],
      [
        'Toda pergunta precisa de foto?',
        'Defina a necessidade de evidência pelo procedimento e pela utilidade da imagem para interpretar o resultado.',
      ],
      [
        'Como saber se o checklist ficou claro?',
        'Teste com quem executa e confira se outra pessoa consegue interpretar o registro sem explicações adicionais.',
      ],
    ],
    related: [
      '/checklist-de-inspecao/',
      '/sistema-de-inspecao-de-equipamentos/',
      '/guia/defeito-funcional/',
    ],
  },
  {
    path: '/guia/manutencao-preventiva-e-corretiva/',
    kind: 'guide',
    title: 'Manutenção preventiva e corretiva: diferenças e exemplos',
    description:
      'Entenda a diferença entre manutenção preventiva e corretiva, veja exemplos e organize o registro das duas rotinas nos equipamentos.',
    h1: 'Manutenção preventiva e corretiva',
    lead: 'Uma organiza ações antes de uma falha; a outra responde à necessidade de restaurar uma função. O histórico conecta as duas.',
    image: 'workbench',
    diagram: 'comparison',
    sections: [
      s('Qual é a diferença', [
        'A manutenção preventiva reúne ações programadas com a intenção de acompanhar e conservar um equipamento antes de uma falha. A manutenção corretiva busca corrigir uma condição e restaurar uma função após a identificação de um problema que demande intervenção.',
        'O tipo de ação não é definido apenas pela urgência. Uma corretiva pode ser planejada quando a condição e os critérios da operação permitirem; uma atividade preventiva também pode exigir programação detalhada de recursos e acesso.',
      ]),
      {
        heading: 'Comparação das rotinas',
        paragraphs: [
          'A classificação ajuda a organizar o trabalho, desde que a equipe registre o motivo e o contexto de cada atividade.',
        ],
        table: {
          headers: ['Aspecto', 'Preventiva', 'Corretiva'],
          rows: [
            [
              'Gatilho',
              'Plano e critérios previamente definidos',
              'Condição ou falha que exige correção',
            ],
            [
              'Organização',
              'Ativo, atividade e periodicidade',
              'Ocorrência, avaliação e intervenção',
            ],
            ['Evidência', 'Execução e condição observada', 'Problema, ação realizada e resultado'],
            [
              'Acompanhamento',
              'Pendências e revisão do plano',
              'Tratamento e verificação do resultado',
            ],
          ],
        },
      },
      s('Exemplos no histórico de um equipamento', [
        'Uma verificação periódica pode identificar uma condição fora do critério. A inspeção pertence à rotina programada; o tratamento posterior dessa ocorrência precisa registrar a avaliação e a ação realizada.',
        'Preservar os dois registros permite compreender a sequência. Marcar uma pendência como resolvida sem explicar a intervenção deixa o histórico incompleto, mesmo quando o equipamento volta a operar.',
      ]),
      s('Como as duas estratégias se complementam', [
        'Ocorrências recorrentes podem indicar que vale revisar o plano, o procedimento ou a condição de uso. Essa revisão depende da qualidade dos registros e de uma análise do contexto; a simples contagem de defeitos não demonstra a causa.',
        'Da mesma forma, executar muitas atividades preventivas não garante eficiência. Avalie se as verificações geram informação útil e se as ações estão coerentes com o comportamento do equipamento.',
      ]),
      s('Como organizar os registros', [
        'Separe planejamento, inspeção, ocorrência, tratamento e revisão. Relacione cada etapa ao equipamento correto, com responsáveis e datas compreensíveis para a equipe.',
        'O Tagronda organiza cadastros, checklists e histórico por QR Code. Essa estrutura ajuda a acompanhar o caminho entre uma condição observada em campo e o registro do seu tratamento.',
      ]),
    ],
    faqs: [
      [
        'Corretiva é sempre uma emergência?',
        'Não. O grau de urgência depende da condição e dos critérios da operação.',
      ],
      [
        'Preventiva elimina todas as falhas?',
        'Nenhuma rotina permite prometer eliminação de todas as falhas. O plano precisa ser acompanhado e ajustado.',
      ],
      [
        'Preciso registrar as duas separadamente?',
        'Distinguir a verificação da intervenção ajuda a preservar o motivo, a ação e o resultado de cada etapa.',
      ],
    ],
    related: ['/manutencao-preventiva/', '/guia/defeito-funcional/', '/gestao-de-equipamentos/'],
  },
  {
    path: '/guia/overhaul/',
    kind: 'guide',
    title: 'Overhaul: o que é e como organizar o histórico',
    description:
      'Entenda o significado de overhaul em equipamentos, as etapas de organização de uma grande revisão e quais registros preservar.',
    h1: 'Overhaul',
    lead: 'Uma revisão de maior abrangência exige escopo, rastreabilidade e critérios de aceitação claros.',
    image: 'workbench',
    diagram: 'workflow',
    sections: [
      s('O que significa overhaul', [
        'No contexto de manutenção de equipamentos, overhaul costuma designar uma revisão de grande abrangência. Conforme o escopo definido, ela pode envolver desmontagem, avaliação de componentes, recuperação ou substituição de partes e verificações antes do retorno à operação.',
        'A palavra, sozinha, não especifica um procedimento nem garante que o equipamento esteja equivalente a um novo. O contrato, a documentação técnica e os critérios de aceitação precisam explicar o que está incluído e como o resultado será verificado.',
      ]),
      s(
        'Defina o escopo antes da execução',
        [
          'Identifique o ativo, a função requerida e o motivo da revisão. Reúna o histórico disponível e as referências necessárias para planejar recursos, acesso e responsabilidade por cada etapa.',
          'Diferencie o que será inspecionado do que terá recuperação ou substituição prevista. Registre também como alterações de escopo serão avaliadas durante o trabalho.',
        ],
        [
          'Identificação e condição inicial.',
          'Escopo e referências técnicas.',
          'Responsáveis e etapas previstas.',
          'Critérios de verificação e aceitação.',
        ],
      ),
      {
        heading: 'Registros que ajudam a reconstruir a revisão',
        paragraphs: [
          'Preservar o caminho da decisão é tão importante quanto guardar uma foto do resultado final.',
        ],
        table: {
          headers: ['Momento', 'O que registrar', 'Para que serve'],
          rows: [
            ['Antes', 'Sintomas, histórico e escopo aprovado', 'Compreender a decisão de revisão'],
            [
              'Durante',
              'Constatações, componentes e alterações autorizadas',
              'Rastrear o trabalho executado',
            ],
            [
              'Depois',
              'Verificações, resultados e liberação responsável',
              'Documentar a condição de retorno',
            ],
          ],
        },
      },
      s('Separe observação, decisão e execução', [
        'Uma constatação durante a desmontagem pode levar a uma mudança no trabalho. Registre o que foi observado, a avaliação feita pela pessoa responsável e a ação autorizada. Evite um relato final que agrupe todas essas etapas sem distinção.',
        'Relacione fotos e documentos ao equipamento e ao momento correto. A sequência de evidências ajuda a interpretar decisões e a preparar consultas futuras.',
      ]),
      s('Conecte o overhaul à rotina que vem depois', [
        'Após a revisão, atualize as informações relevantes do equipamento e revise o plano conforme os critérios técnicos adotados. Preserve o histórico anterior para que a intervenção faça parte da trajetória do ativo.',
        'Uma ficha por QR Code pode facilitar o acesso aos registros da rotina e às ocorrências. O Tagronda organiza esse histórico operacional; o escopo técnico e a aceitação de uma revisão continuam sendo definidos pelos responsáveis pela atividade.',
      ]),
    ],
    faqs: [
      [
        'Overhaul é o mesmo que manutenção preventiva?',
        'Ele descreve uma revisão abrangente. Sua classificação e seu momento dependem do motivo e do escopo definidos.',
      ],
      [
        'O equipamento fica como novo?',
        'Isso não deve ser presumido. O resultado depende do trabalho contratado e dos critérios de aceitação estabelecidos.',
      ],
      [
        'Qual informação consultar antes de planejar?',
        'Histórico de ocorrências, intervenções anteriores, condição observada e documentação técnica pertinente ao ativo.',
      ],
    ],
    related: ['/gestao-de-equipamentos/', '/manutencao-preventiva/', '/guia/defeito-funcional/'],
  },
  {
    path: '/guia/mttr/',
    kind: 'guide',
    title: 'MTTR: significado, fórmula e calculadora | Tagronda',
    description:
      'Aprenda a calcular o MTTR, defina quais tempos entram no indicador e experimente uma calculadora com um exemplo de manutenção.',
    h1: 'MTTR: tempo médio de reparo',
    lead: 'Um indicador só permite comparação quando os registros usam o mesmo começo, o mesmo fim e a mesma unidade.',
    image: 'workbench',
    diagram: 'formula',
    tool: 'mttr',
    sections: [
      s('O que é MTTR', [
        'MTTR é uma sigla usada para representar um tempo médio associado à restauração ou ao reparo. Neste guia, adotamos o sentido de tempo médio de reparo: a soma dos tempos de reparo dividida pela quantidade de reparos considerados.',
        'Como diferentes operações usam definições distintas para a sigla, registre a sua convenção. É essencial declarar se o intervalo inclui espera, deslocamento, diagnóstico, reparo e testes, ou apenas parte dessas etapas.',
      ]),
      s('Como calcular', [
        'Escolha um período, um conjunto de equipamentos comparável e o critério de início e fim. Some os tempos das intervenções que atendem ao recorte e divida pela quantidade correspondente.',
        'Por exemplo: três reparos com durações de 2, 3 e 4 horas totalizam 9 horas. Nesse recorte, o MTTR é de 3 horas. A média não revela, sozinha, a dispersão entre os casos nem o motivo de cada duração.',
      ]),
      {
        heading: 'Um exemplo com três registros',
        paragraphs: [
          'Use uma unidade consistente e evite misturar o tempo total de indisponibilidade com tempo de trabalho sem declarar a diferença.',
        ],
        table: {
          headers: ['Reparo', 'Duração considerada', 'Critério'],
          rows: [
            ['A', '2 horas', 'Início do reparo até verificação final'],
            ['B', '3 horas', 'Mesmo critério do reparo A'],
            ['C', '4 horas', 'Mesmo critério do reparo A'],
            ['Total / média', '9 horas / 3 horas', '3 reparos no mesmo recorte'],
          ],
        },
      },
      s('Como interpretar sem tirar conclusões apressadas', [
        'Compare períodos e ativos com condições semelhantes. Uma alteração de escopo, equipe, disponibilidade de peças ou forma de registrar os tempos pode mudar o indicador sem representar uma melhora ou piora direta da execução.',
        'Observe também os casos individuais. Uma média baixa pode conviver com uma ocorrência muito longa; uma média alta pode refletir uma intervenção especialmente abrangente. O histórico explica o que o número agregado esconde.',
      ]),
      s('Como preparar os dados', [
        'Mantenha identificação do equipamento, ocorrência, marcos de tempo e descrição da intervenção. Registre os critérios usados no cálculo e trate campos ausentes antes de consolidar o indicador.',
        'Os registros operacionais do Tagronda ajudam a organizar o histórico de equipamentos e ocorrências. A calculadora desta página é um exemplo de cálculo e não representa uma medição automática dos tempos da sua empresa.',
      ]),
    ],
    faqs: [
      [
        'MTTR menor é sempre melhor?',
        'O indicador precisa ser interpretado junto ao escopo e à qualidade do resultado. Reduzir tempo sem preservar a qualidade não demonstra melhoria.',
      ],
      [
        'Posso usar minutos?',
        'Sim. Use a mesma unidade para todos os tempos e apresente a unidade do resultado.',
      ],
      [
        'Como tratar reparos ainda abertos?',
        'Defina a regra do indicador antes do cálculo. Não misture tempos incompletos com intervenções concluídas sem explicitar essa escolha.',
      ],
    ],
    related: ['/gestao-de-equipamentos/', '/guia/glossario/disponibilidade/', '/guia/homem-hora/'],
  },
  {
    path: '/guia/homem-hora/',
    kind: 'guide',
    title: 'Homem-hora: como calcular o esforço da equipe',
    description:
      'Entenda homem-hora, calcule horas-pessoa e diferencie esforço total, duração da atividade e custo da mão de obra.',
    h1: 'Homem-hora: cálculo de horas-pessoa',
    lead: 'Duas pessoas trabalhando por três horas representam seis horas-pessoa de esforço.',
    image: 'workbench',
    diagram: 'formula',
    tool: 'hours',
    sections: [
      s('O que significa homem-hora', [
        'Homem-hora, também chamado de hora-pessoa, é uma unidade de esforço de trabalho. Uma hora de participação de uma pessoa corresponde a uma hora-pessoa. A soma das participações permite estimar ou registrar o esforço total de uma atividade.',
        'Essa medida não é a duração no relógio. Uma tarefa de três horas com duas pessoas pode representar seis horas-pessoa, desde que ambas participem durante todo esse período.',
      ]),
      s('Como calcular o esforço', [
        'Quando todas as pessoas participam pelo mesmo tempo, multiplique a quantidade de pessoas pela duração. Quando as participações são diferentes, some as horas de cada pessoa.',
        'Por exemplo: uma pessoa trabalha por 2 horas e outra por 3 horas. O esforço é de 5 horas-pessoa. A duração da tarefa depende de como essas participações se distribuíram e não pode ser deduzida apenas da soma.',
      ]),
      {
        heading: 'Esforço, duração e custo são informações diferentes',
        paragraphs: [
          'Separar essas medidas evita comparar atividades que tiveram organizações de equipe muito distintas.',
        ],
        table: {
          headers: ['Medida', 'Exemplo', 'O que responde'],
          rows: [
            ['Duração', '3 horas decorridas', 'Quanto tempo a atividade levou?'],
            [
              'Esforço',
              '2 pessoas × 3 horas = 6 horas-pessoa',
              'Quanto trabalho da equipe foi utilizado?',
            ],
            [
              'Custo',
              'Horas de cada pessoa × sua taxa aplicável',
              'Qual o custo considerado no recorte?',
            ],
          ],
        },
      },
      s('Use a medida para planejar e comparar', [
        'Ao planejar uma manutenção, declare as premissas: quantidade de pessoas, competências necessárias, atividades simultâneas e momentos de espera. Nem todo aumento de equipe reduz proporcionalmente a duração.',
        'Depois da execução, compare o esforço previsto com o registrado e investigue as diferenças. Mudanças de escopo e condições de acesso precisam aparecer no histórico para que a comparação faça sentido.',
      ]),
      s('Como manter um registro útil', [
        'Relacione as participações à atividade e ao equipamento. Registre o período considerado, os responsáveis e o que efetivamente foi realizado, distinguindo estimativa de apontamento real.',
        'Use os registros de inspeção e de tratamento para preservar o contexto da manutenção. A calculadora desta página mostra o cálculo básico para participações de mesma duração; ela não substitui um processo de apontamento de horas.',
      ]),
    ],
    faqs: [
      [
        'Homem-hora e hora-pessoa são a mesma unidade?',
        'Neste contexto, os termos descrevem uma hora de esforço de uma pessoa.',
      ],
      [
        'Três pessoas sempre fazem o trabalho três vezes mais rápido?',
        'Não. A duração depende da organização, das etapas e de quais atividades podem ocorrer ao mesmo tempo.',
      ],
      [
        'O resultado já representa um custo?',
        'Não. Para calcular custo, é necessário definir taxas e quais parcelas entram na conta.',
      ],
    ],
    related: ['/guia/mttr/', '/manutencao-preventiva/', '/gestao-de-equipamentos/'],
  },
  {
    path: '/guia/afericao-e-calibracao/',
    kind: 'guide',
    title: 'Aferição e calibração: entenda os conceitos e registros',
    description:
      'Entenda o uso do termo aferição, a diferença entre calibração e ajuste e quais referências preservar no histórico de instrumentos.',
    h1: 'Aferição e calibração',
    lead: 'Comparar uma indicação, ajustar um instrumento e decidir sua adequação são atividades diferentes.',
    image: 'workbench',
    diagram: 'measurement',
    sections: [
      s('Por que os termos precisam ser definidos', [
        'A palavra aferição aparece no uso cotidiano para descrever diferentes conferências de um instrumento. Por ser utilizada de forma ampla, ela pode deixar dúvida sobre o que foi realmente realizado.',
        'Ao registrar um serviço, prefira descrever a atividade e sua referência: calibração, ajuste, verificação ou comparação em uma condição definida. O nome usado na conversa não substitui a informação do procedimento executado.',
      ]),
      s('O que uma calibração procura estabelecer', [
        'Em termos gerais, a calibração relaciona indicações de um instrumento com valores de referência em condições especificadas, considerando as incertezas pertinentes. Ela produz informação sobre o comportamento de medição naquele contexto.',
        'Um ajuste modifica o instrumento para alterar seu comportamento. É uma atividade distinta, que não deve ser presumida apenas porque houve calibração. A adequação ao uso também depende dos requisitos e critérios definidos para o processo.',
        'Uma curva de calibração pode representar graficamente a relação entre indicações e valores de referência no intervalo estudado. Sua interpretação depende dos dados, das condições e do modelo utilizado; desenhar uma curva não equivale a ajustar o instrumento.',
      ]),
      {
        heading: 'Diferencie as atividades no registro',
        paragraphs: [
          'A descrição exata deve acompanhar a documentação fornecida pela pessoa ou organização responsável pelo serviço.',
        ],
        table: {
          headers: ['Atividade', 'Pergunta principal', 'Informação a preservar'],
          rows: [
            [
              'Calibração',
              'Como a indicação se relaciona com a referência?',
              'Resultados, condições e referências do documento',
            ],
            [
              'Ajuste',
              'O comportamento do instrumento foi modificado?',
              'Intervenção realizada e verificações associadas',
            ],
            [
              'Avaliação de adequação',
              'O resultado atende ao uso pretendido?',
              'Requisito, critério e decisão responsável',
            ],
          ],
        },
      },
      s(
        'O que registrar no histórico de um instrumento',
        [
          'Identifique claramente o instrumento, evitando associar documentos a outro equipamento semelhante. Preserve código, fabricante, modelo e número de série quando disponíveis, além da referência do serviço e sua data.',
          'Registre onde está o documento completo, o responsável pela análise e a próxima ação definida pela operação. Uma fotografia ou anotação resumida não substitui o conteúdo do documento original.',
        ],
        [
          'Identificação inequívoca do instrumento.',
          'Referência e data do serviço.',
          'Local do documento completo.',
          'Critério de uso e encaminhamento definido.',
        ],
      ),
      s('Como conectar o instrumento à rotina de inspeção', [
        'Uma etiqueta QR pode facilitar a localização da ficha e das referências operacionais. A equipe também pode registrar condições visuais e observações do uso, sem confundir essas verificações com a realização de uma calibração.',
        'O Tagronda organiza cadastros e registros de inspeção. A ferramenta não calibra instrumentos, não calcula incerteza de medição e não emite certificados metrológicos.',
      ]),
    ],
    faqs: [
      [
        'Calibrar e ajustar são a mesma coisa?',
        'Não. Estabelecer a relação de medição e modificar o comportamento do instrumento são atividades distintas.',
      ],
      [
        'Uma inspeção visual vale como calibração?',
        'Não. São atividades com objetivos e referências diferentes.',
      ],
      [
        'Como tratar uma dúvida sobre o documento?',
        'Consulte o responsável pelo serviço e pela análise de adequação do instrumento ao uso.',
      ],
    ],
    related: [
      '/guia/glossario/exatidao/',
      '/guia/glossario/valor-nominal/',
      '/gestao-de-equipamentos/',
    ],
  },
];
