const CATEGORIES = [
  {
    id: "fisioterapia",
    name: "Fisioterapia",
    color: "#00A88F",
    isTeam: true
  },
  {
    id: "terapia-ocupacional",
    name: "Terapia Ocupacional",
    color: "#F59E0B",
    isTeam: true
  },
  {
    id: "enfermagem",
    name: "Enfermagem",
    color: "#00B4D8",
    isTeam: true
  },
  {
    id: "farmacia",
    name: "Farmácia",
    color: "#8B5CF6",
    isTeam: true
  },
  {
    id: "saude-coletiva",
    name: "Saúde Coletiva",
    color: "#16A34A",
    isTeam: true
  },
  {
    id: "diversos",
    name: "Diversos",
    color: "#EC4899",
    isTeam: false
  },
  {
    id: "fonoaudiologia",
    name: "Fonoaudiologia",
    color: "#3B82F6",
    isTeam: true
  }
];

const CASES = [
  {
    "id": "FIS-01",
    "category": "Fisioterapia",
    "prompt": "Durante o atendimento ambulatorial pós-operatório de ligamento cruzado anterior, um painel automatizado sugere progressão de carga na bicicleta ergométrica apenas pelo tempo de cirurgia, desconsiderando a derrame articular importante e a dor aguda relatada pelo paciente ao apoiar o pé.",
    "verdict": "Bug",
    "risk": "O sistema aplica regra cronológica genérica sem ler sinais inflamatórios agudos ou limitação funcional do exame físico, podendo agravar o processo inflamatório e a dor.",
    "ethics": "Reavaliar edema, dor e amplitude de movimento antes de evoluir a carga, adaptar a conduta ao quadro clínico atual e registrar a falha do painel para ajuste."
  },
  {
    "id": "FIS-02",
    "category": "Fisioterapia",
    "prompt": "No cotidiano da UTI adulta, ao conduzir desmame ventilatório e mobilização precoce, após 10 horas seguidas de atendimento sem pausa e com equipe reduzida, o profissional acelerou a consulta e deixou de investigar sinais de alerta. A situação envolve diretamente instabilidade hemodinâmica e assincronia paciente-ventilador, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "Exaustão física e cognitiva decorrente de subdimensionamento e jornadas extensas compromete a atenção sustentada e a segurança do cuidado.",
    "ethics": "Garantir pausas mínimas de recuperação, acionar apoio da equipe multiprofissional nos casos complexos e pautar o dimensionamento junto à gestão."
  },
  {
    "id": "FIS-03",
    "category": "Fisioterapia",
    "prompt": "Em serviço do SUS voltado à atenção domiciliar (Melhor em Casa), durante reabilitação neuromotora pós-AVC, um assistente de IA gerou resumo automático incompleto da consulta e o profissional, sobrecarregado por atrasos na agenda, validou o texto sem revisá-lo. A situação envolve diretamente risco de queda e barreiras arquitetônicas, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "O offloading cognitivo induzido por ferramenta imprecisa (Bug) combinado à pressão por tempo (Burnout) propaga erros no prontuário e no plano terapêutico.",
    "ethics": "Usar resumos automáticos apenas como rascunho auxiliar, revisar integralmente o registro com o usuário e defender tempo protegido de consulta."
  },
  {
    "id": "FIS-04",
    "category": "Fisioterapia",
    "prompt": "Na rotina assistencial da policlínica regional, no momento de triagem de dor lombar crônica, uma atualização no prontuário eletrônico ocultou alertas de alergia e duplicidade entre unidades da rede. A situação envolve diretamente bandeiras vermelhas neurológicas, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Falha de integração e regressão de software comprometem barreiras de segurança assistencial, elevando o risco de evento adverso evitável.",
    "ethics": "Realizar dupla checagem ativa com o usuário e prontuário antes da conduta e notificar imediatamente o núcleo de segurança do paciente e TI."
  },
  {
    "id": "FIS-05",
    "category": "Fisioterapia",
    "prompt": "Em plantão/turno de centro especializado em reabilitação (CER), ao realizar adaptação de órteses e treino de marcha, pressionado por metas numéricas de produção por turno, o trabalhador preencheu evoluções de forma mecânica sem tempo para escuta qualificada. A situação envolve diretamente lesão por pressão e fadiga muscular, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O produtivismo e a sobrecarga organizacional esvaziam o vínculo terapêutico e aumentam o risco de omissão de informações clínicas relevantes.",
    "ethics": "Priorizar a qualidade ética do encontro clínico, registrar formalmente a incompatibilidade entre meta e segurança assistencial e buscar pactuação coletiva."
  },
  {
    "id": "FIS-06",
    "category": "Fisioterapia",
    "prompt": "Durante atuação em enfermaria pediátrica, na etapa de fisioterapia respiratória em bronquiolite, um algoritmo de agendamento concentrou casos de alta complexidade no mesmo horário e o trabalhador, já no limite emocional, não conseguiu realizar acolhimento integral. A situação envolve diretamente esforço respiratório e dessaturação, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Regra de agendamento cega à complexidade clínica (Bug) agrava a sobrecarga assistencial (Burnout), comprometendo vínculo e resolutividade.",
    "ethics": "Readequar a agenda junto à recepção/regulação, garantir escuta ética aos casos complexos e ajustar parâmetros do sistema."
  },
  {
    "id": "FIS-07",
    "category": "Fisioterapia",
    "prompt": "No cotidiano de unidade básica de saúde (NASF/eMulti), ao conduzir grupos de coluna e prevenção de quedas, um painel de indicadores territoriais apresentou dados defasados por falha de sincronização entre e-SUS e base municipal. A situação envolve diretamente vulnerabilidade social e abandono terapêutico, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "A inconsistência na extração de dados distorce o diagnóstico situacional e induz decisões equivocadas de alocação de equipe.",
    "ethics": "Cruzar os números do painel com o conhecimento vivo dos agentes e equipes do território antes de suspender ações de busca ativa."
  },
  {
    "id": "FIS-08",
    "category": "Fisioterapia",
    "prompt": "Em serviço do SUS voltado ao ambulatório de saúde do trabalhador, durante avaliação ergonômica e LER/DORT, acumulando demandas de dois setores simultaneamente por falta de cobertura de férias, o profissional teve lapso de conferência na etapa final do cuidado. A situação envolve diretamente sobrecarga biomecânica repetitiva, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O acúmulo de funções e a fadiga decisória elevam diretamente a probabilidade de erro humano não intencional em processos críticos.",
    "ethics": "Comunicar limites operacionais à chefia imediata, adotar barreiras compartilhadas de conferência em equipe e evitar improvisos isolados."
  },
  {
    "id": "FIS-09",
    "category": "Fisioterapia",
    "prompt": "Na rotina assistencial de reabilitação cardiorrespiratória, no momento de progressão de carga aeróbica, o software de apoio sugeriu conduta desatualizada por falta de manutenção e o profissional, fatigado após múltiplas interrupções, aplicou sem confrontar o protocolo vigente. A situação envolve diretamente dispneia aos mínimos esforços, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Base desatualizada do sistema (Bug) encontra baixa energia cognitiva para checagem crítica (Burnout), elevando o risco de conduta inadequada.",
    "ethics": "Confrontar sugestões digitais com diretrizes clínicas atualizadas do SUS e notificar a necessidade de atualização técnica do sistema."
  },
  {
    "id": "FIS-10",
    "category": "Fisioterapia",
    "prompt": "Em plantão/turno de urgência ortopédica, ao realizar conduta inicial em entorse e imobilização, um sistema de triagem automática rebaixou a prioridade clínica por não reconhecer sintomas atípicos descritos fora do formulário fechado. A situação envolve diretamente déficit sensitivo-motor distal, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Viés de desenho do formulário e baixa sensibilidade do algoritmo atrasam o acesso oportuno de casos potencialmente graves.",
    "ethics": "Manter a escuta clínica qualificada como soberana sobre o escore digital e reclassificar manualmente sempre que houver sinal de alerta."
  },
  {
    "id": "FIS-11",
    "category": "Fisioterapia",
    "prompt": "Durante a atuação em ambulatório de reabilitação ortopédica, na etapa de prescrição de cinesioterapia pós-operatória, diante de filas extensas e cobranças constantes no balcão/recepção, a equipe reduziu orientações educativas essenciais ao usuário. A situação envolve diretamente dor aguda e edema articular, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O estresse crônico e a pressão por vazão rápida prejudicam o letramento em saúde e aumentam retornos evitáveis e insegurança no autocuidado.",
    "ethics": "Assegurar orientações claras e humanizadas nos pontos críticos do cuidado e reorganizar o fluxo de acolhimento com a equipe."
  },
  {
    "id": "FIS-12",
    "category": "Fisioterapia",
    "prompt": "No cotidiano da UTI adulta, ao conduzir desmame ventilatório e mobilização precoce, uma triagem digital classificou incorretamente o risco territorial e a equipe reduzida, focada apenas em apagar incêndios, suspendeu a visita domiciliar prioritária. A situação envolve diretamente instabilidade hemodinâmica e assincronia paciente-ventilador, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Falha de estratificação automatizada (Bug) associada à escassez de equipe e estresse (Burnout) amplia iniquidades de acesso no território.",
    "ethics": "Reavaliar prioridades com base na vulnerabilidade real do território e reorganizar a agenda da equipe de forma interprofissional."
  },
  {
    "id": "FIS-13",
    "category": "Fisioterapia",
    "prompt": "Em serviço do SUS voltado à atenção domiciliar (Melhor em Casa), durante reabilitação neuromotora pós-AVC, uma planilha automatizada de agenda e encaminhamentos trocou códigos de prioridade após erro de fórmula. A situação envolve diretamente risco de queda e barreiras arquitetônicas, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Erro lógico na automação desorganiza a fila assistencial e expõe usuários em condição crítica a espera prolongada.",
    "ethics": "Suspender o uso da rotina defeituosa, auditar manualmente os casos prioritários e comunicar a gestão para correção estrutural."
  },
  {
    "id": "FIS-14",
    "category": "Fisioterapia",
    "prompt": "Na rotina assistencial da policlínica regional, no momento de triagem de dor lombar crônica, após sucessivos plantões noturnos em dobra, o trabalhador apresentou lentidão de raciocínio clínico e dificuldade de articular a rede de apoio. A situação envolve diretamente bandeiras vermelhas neurológicas, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "A privação de sono e o esgotamento profissional reduzem a capacidade de julgamento complexo e afetam a continuidade do cuidado no SUS.",
    "ethics": "Apoiar-se nos protocolos de segurança da equipe, compartilhar decisões críticas com colegas de plantão e reivindicar escalas saudáveis."
  },
  {
    "id": "FIS-15",
    "category": "Fisioterapia",
    "prompt": "Em plantão/turno de centro especializado em reabilitação (CER), ao realizar adaptação de órteses e treino de marcha, o sistema disparou dezenas de alertas repetitivos de baixa relevância enquanto a equipe, exausta no fim do turno, silenciou os avisos sem conferir o caso crítico. A situação envolve diretamente lesão por pressão e fadiga muscular, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Fadiga de alarmes mal calibrados (Bug) soma-se ao esgotamento da equipe (Burnout), criando ponto cego grave para deterioração clínica.",
    "ethics": "Manter vigilância ativa nas situações críticas, solicitar recalibração dos alertas à TI/gestão e discutir condições seguras de turno."
  },
  {
    "id": "FIS-16",
    "category": "Fisioterapia",
    "prompt": "Durante atuação em enfermaria pediátrica, na etapa de fisioterapia respiratória em bronquiolite, um algoritmo de apoio à decisão sugeriu conduta padronizada baseada apenas no código CID, ignorando comorbidades registradas em texto livre. A situação envolve diretamente esforço respiratório e dessaturação, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "O modelo algorítmico opera com regras rígidas e não interpreta variáveis clínicas contextuais, gerando recomendação incompleta ou inadequada.",
    "ethics": "Validar criticamente toda sugestão automatizada em relação ao exame clínico individual e registrar a limitação da ferramenta junto à equipe."
  },
  {
    "id": "FIS-17",
    "category": "Fisioterapia",
    "prompt": "No cotidiano de unidade básica de saúde (NASF/eMulti), ao conduzir grupos de coluna e prevenção de quedas, após 10 horas seguidas de atendimento sem pausa e com equipe reduzida, o profissional acelerou a consulta e deixou de investigar sinais de alerta. A situação envolve diretamente vulnerabilidade social e abandono terapêutico, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "Exaustão física e cognitiva decorrente de subdimensionamento e jornadas extensas compromete a atenção sustentada e a segurança do cuidado.",
    "ethics": "Garantir pausas mínimas de recuperação, acionar apoio da equipe multiprofissional nos casos complexos e pautar o dimensionamento junto à gestão."
  },
  {
    "id": "FIS-18",
    "category": "Fisioterapia",
    "prompt": "Em serviço do SUS voltado ao ambulatório de saúde do trabalhador, durante avaliação ergonômica e LER/DORT, um assistente de IA gerou resumo automático incompleto da consulta e o profissional, sobrecarregado por atrasos na agenda, validou o texto sem revisá-lo. A situação envolve diretamente sobrecarga biomecânica repetitiva, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "O offloading cognitivo induzido por ferramenta imprecisa (Bug) combinado à pressão por tempo (Burnout) propaga erros no prontuário e no plano terapêutico.",
    "ethics": "Usar resumos automáticos apenas como rascunho auxiliar, revisar integralmente o registro com o usuário e defender tempo protegido de consulta."
  },
  {
    "id": "FIS-19",
    "category": "Fisioterapia",
    "prompt": "Na rotina assistencial de reabilitação cardiorrespiratória, no momento de progressão de carga aeróbica, uma atualização no prontuário eletrônico ocultou alertas de alergia e duplicidade entre unidades da rede. A situação envolve diretamente dispneia aos mínimos esforços, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Falha de integração e regressão de software comprometem barreiras de segurança assistencial, elevando o risco de evento adverso evitável.",
    "ethics": "Realizar dupla checagem ativa com o usuário e prontuário antes da conduta e notificar imediatamente o núcleo de segurança do paciente e TI."
  },
  {
    "id": "FIS-20",
    "category": "Fisioterapia",
    "prompt": "Em plantão/turno de urgência ortopédica, ao realizar conduta inicial em entorse e imobilização, pressionado por metas numéricas de produção por turno, o trabalhador preencheu evoluções de forma mecânica sem tempo para escuta qualificada. A situação envolve diretamente déficit sensitivo-motor distal, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O produtivismo e a sobrecarga organizacional esvaziam o vínculo terapêutico e aumentam o risco de omissão de informações clínicas relevantes.",
    "ethics": "Priorizar a qualidade ética do encontro clínico, registrar formalmente a incompatibilidade entre meta e segurança assistencial e buscar pactuação coletiva."
  },
  {
    "id": "FIS-21",
    "category": "Fisioterapia",
    "prompt": "Durante a atuação em ambulatório de reabilitação ortopédica, na etapa de prescrição de cinesioterapia pós-operatória, um algoritmo de agendamento concentrou casos de alta complexidade no mesmo horário e o trabalhador, já no limite emocional, não conseguiu realizar acolhimento integral. A situação envolve diretamente dor aguda e edema articular, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Regra de agendamento cega à complexidade clínica (Bug) agrava a sobrecarga assistencial (Burnout), comprometendo vínculo e resolutividade.",
    "ethics": "Readequar a agenda junto à recepção/regulação, garantir escuta ética aos casos complexos e ajustar parâmetros do sistema."
  },
  {
    "id": "FIS-22",
    "category": "Fisioterapia",
    "prompt": "No cotidiano da UTI adulta, ao conduzir desmame ventilatório e mobilização precoce, um painel de indicadores territoriais apresentou dados defasados por falha de sincronização entre e-SUS e base municipal. A situação envolve diretamente instabilidade hemodinâmica e assincronia paciente-ventilador, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "A inconsistência na extração de dados distorce o diagnóstico situacional e induz decisões equivocadas de alocação de equipe.",
    "ethics": "Cruzar os números do painel com o conhecimento vivo dos agentes e equipes do território antes de suspender ações de busca ativa."
  },
  {
    "id": "FIS-23",
    "category": "Fisioterapia",
    "prompt": "Em serviço do SUS voltado à atenção domiciliar (Melhor em Casa), durante reabilitação neuromotora pós-AVC, acumulando demandas de dois setores simultaneamente por falta de cobertura de férias, o profissional teve lapso de conferência na etapa final do cuidado. A situação envolve diretamente risco de queda e barreiras arquitetônicas, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O acúmulo de funções e a fadiga decisória elevam diretamente a probabilidade de erro humano não intencional em processos críticos.",
    "ethics": "Comunicar limites operacionais à chefia imediata, adotar barreiras compartilhadas de conferência em equipe e evitar improvisos isolados."
  },
  {
    "id": "FIS-24",
    "category": "Fisioterapia",
    "prompt": "Na rotina assistencial da policlínica regional, no momento de triagem de dor lombar crônica, o software de apoio sugeriu conduta desatualizada por falta de manutenção e o profissional, fatigado após múltiplas interrupções, aplicou sem confrontar o protocolo vigente. A situação envolve diretamente bandeiras vermelhas neurológicas, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Base desatualizada do sistema (Bug) encontra baixa energia cognitiva para checagem crítica (Burnout), elevando o risco de conduta inadequada.",
    "ethics": "Confrontar sugestões digitais com diretrizes clínicas atualizadas do SUS e notificar a necessidade de atualização técnica do sistema."
  },
  {
    "id": "FIS-25",
    "category": "Fisioterapia",
    "prompt": "Em plantão/turno de centro especializado em reabilitação (CER), ao realizar adaptação de órteses e treino de marcha, um sistema de triagem automática rebaixou a prioridade clínica por não reconhecer sintomas atípicos descritos fora do formulário fechado. A situação envolve diretamente lesão por pressão e fadiga muscular, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Viés de desenho do formulário e baixa sensibilidade do algoritmo atrasam o acesso oportuno de casos potencialmente graves.",
    "ethics": "Manter a escuta clínica qualificada como soberana sobre o escore digital e reclassificar manualmente sempre que houver sinal de alerta."
  },
  {
    "id": "FIS-26",
    "category": "Fisioterapia",
    "prompt": "Durante atuação em enfermaria pediátrica, na etapa de fisioterapia respiratória em bronquiolite, diante de filas extensas e cobranças constantes no balcão/recepção, a equipe reduziu orientações educativas essenciais ao usuário. A situação envolve diretamente esforço respiratório e dessaturação, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O estresse crônico e a pressão por vazão rápida prejudicam o letramento em saúde e aumentam retornos evitáveis e insegurança no autocuidado.",
    "ethics": "Assegurar orientações claras e humanizadas nos pontos críticos do cuidado e reorganizar o fluxo de acolhimento com a equipe."
  },
  {
    "id": "FIS-27",
    "category": "Fisioterapia",
    "prompt": "No cotidiano de unidade básica de saúde (NASF/eMulti), ao conduzir grupos de coluna e prevenção de quedas, uma triagem digital classificou incorretamente o risco territorial e a equipe reduzida, focada apenas em apagar incêndios, suspendeu a visita domiciliar prioritária. A situação envolve diretamente vulnerabilidade social e abandono terapêutico, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Falha de estratificação automatizada (Bug) associada à escassez de equipe e estresse (Burnout) amplia iniquidades de acesso no território.",
    "ethics": "Reavaliar prioridades com base na vulnerabilidade real do território e reorganizar a agenda da equipe de forma interprofissional."
  },
  {
    "id": "FIS-28",
    "category": "Fisioterapia",
    "prompt": "Em serviço do SUS voltado ao ambulatório de saúde do trabalhador, durante avaliação ergonômica e LER/DORT, uma planilha automatizada de agenda e encaminhamentos trocou códigos de prioridade após erro de fórmula. A situação envolve diretamente sobrecarga biomecânica repetitiva, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Erro lógico na automação desorganiza a fila assistencial e expõe usuários em condição crítica a espera prolongada.",
    "ethics": "Suspender o uso da rotina defeituosa, auditar manualmente os casos prioritários e comunicar a gestão para correção estrutural."
  },
  {
    "id": "FIS-29",
    "category": "Fisioterapia",
    "prompt": "Na rotina assistencial de reabilitação cardiorrespiratória, no momento de progressão de carga aeróbica, após sucessivos plantões noturnos em dobra, o trabalhador apresentou lentidão de raciocínio clínico e dificuldade de articular a rede de apoio. A situação envolve diretamente dispneia aos mínimos esforços, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "A privação de sono e o esgotamento profissional reduzem a capacidade de julgamento complexo e afetam a continuidade do cuidado no SUS.",
    "ethics": "Apoiar-se nos protocolos de segurança da equipe, compartilhar decisões críticas com colegas de plantão e reivindicar escalas saudáveis."
  },
  {
    "id": "FIS-30",
    "category": "Fisioterapia",
    "prompt": "Em plantão/turno de urgência ortopédica, ao realizar conduta inicial em entorse e imobilização, o sistema disparou dezenas de alertas repetitivos de baixa relevância enquanto a equipe, exausta no fim do turno, silenciou os avisos sem conferir o caso crítico. A situação envolve diretamente déficit sensitivo-motor distal, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Fadiga de alarmes mal calibrados (Bug) soma-se ao esgotamento da equipe (Burnout), criando ponto cego grave para deterioração clínica.",
    "ethics": "Manter vigilância ativa nas situações críticas, solicitar recalibração dos alertas à TI/gestão e discutir condições seguras de turno."
  },
  {
    "id": "FIS-31",
    "category": "Fisioterapia",
    "prompt": "Durante a atuação em ambulatório de reabilitação ortopédica, na etapa de prescrição de cinesioterapia pós-operatória, um algoritmo de apoio à decisão sugeriu conduta padronizada baseada apenas no código CID, ignorando comorbidades registradas em texto livre. A situação envolve diretamente dor aguda e edema articular, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "O modelo algorítmico opera com regras rígidas e não interpreta variáveis clínicas contextuais, gerando recomendação incompleta ou inadequada.",
    "ethics": "Validar criticamente toda sugestão automatizada em relação ao exame clínico individual e registrar a limitação da ferramenta junto à equipe."
  },
  {
    "id": "FIS-32",
    "category": "Fisioterapia",
    "prompt": "No cotidiano da UTI adulta, ao conduzir desmame ventilatório e mobilização precoce, após 10 horas seguidas de atendimento sem pausa e com equipe reduzida, o profissional acelerou a consulta e deixou de investigar sinais de alerta. A situação envolve diretamente instabilidade hemodinâmica e assincronia paciente-ventilador, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "Exaustão física e cognitiva decorrente de subdimensionamento e jornadas extensas compromete a atenção sustentada e a segurança do cuidado.",
    "ethics": "Garantir pausas mínimas de recuperação, acionar apoio da equipe multiprofissional nos casos complexos e pautar o dimensionamento junto à gestão."
  },
  {
    "id": "FIS-33",
    "category": "Fisioterapia",
    "prompt": "Em serviço do SUS voltado à atenção domiciliar (Melhor em Casa), durante reabilitação neuromotora pós-AVC, um assistente de IA gerou resumo automático incompleto da consulta e o profissional, sobrecarregado por atrasos na agenda, validou o texto sem revisá-lo. A situação envolve diretamente risco de queda e barreiras arquitetônicas, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "O offloading cognitivo induzido por ferramenta imprecisa (Bug) combinado à pressão por tempo (Burnout) propaga erros no prontuário e no plano terapêutico.",
    "ethics": "Usar resumos automáticos apenas como rascunho auxiliar, revisar integralmente o registro com o usuário e defender tempo protegido de consulta."
  },
  {
    "id": "FIS-34",
    "category": "Fisioterapia",
    "prompt": "Na rotina assistencial da policlínica regional, no momento de triagem de dor lombar crônica, uma atualização no prontuário eletrônico ocultou alertas de alergia e duplicidade entre unidades da rede. A situação envolve diretamente bandeiras vermelhas neurológicas, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Falha de integração e regressão de software comprometem barreiras de segurança assistencial, elevando o risco de evento adverso evitável.",
    "ethics": "Realizar dupla checagem ativa com o usuário e prontuário antes da conduta e notificar imediatamente o núcleo de segurança do paciente e TI."
  },
  {
    "id": "FIS-35",
    "category": "Fisioterapia",
    "prompt": "Em plantão/turno de centro especializado em reabilitação (CER), ao realizar adaptação de órteses e treino de marcha, pressionado por metas numéricas de produção por turno, o trabalhador preencheu evoluções de forma mecânica sem tempo para escuta qualificada. A situação envolve diretamente lesão por pressão e fadiga muscular, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O produtivismo e a sobrecarga organizacional esvaziam o vínculo terapêutico e aumentam o risco de omissão de informações clínicas relevantes.",
    "ethics": "Priorizar a qualidade ética do encontro clínico, registrar formalmente a incompatibilidade entre meta e segurança assistencial e buscar pactuação coletiva."
  },
  {
    "id": "FIS-36",
    "category": "Fisioterapia",
    "prompt": "Durante atuação em enfermaria pediátrica, na etapa de fisioterapia respiratória em bronquiolite, um algoritmo de agendamento concentrou casos de alta complexidade no mesmo horário e o trabalhador, já no limite emocional, não conseguiu realizar acolhimento integral. A situação envolve diretamente esforço respiratório e dessaturação, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Regra de agendamento cega à complexidade clínica (Bug) agrava a sobrecarga assistencial (Burnout), comprometendo vínculo e resolutividade.",
    "ethics": "Readequar a agenda junto à recepção/regulação, garantir escuta ética aos casos complexos e ajustar parâmetros do sistema."
  },
  {
    "id": "FIS-37",
    "category": "Fisioterapia",
    "prompt": "No cotidiano de unidade básica de saúde (NASF/eMulti), ao conduzir grupos de coluna e prevenção de quedas, um painel de indicadores territoriais apresentou dados defasados por falha de sincronização entre e-SUS e base municipal. A situação envolve diretamente vulnerabilidade social e abandono terapêutico, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "A inconsistência na extração de dados distorce o diagnóstico situacional e induz decisões equivocadas de alocação de equipe.",
    "ethics": "Cruzar os números do painel com o conhecimento vivo dos agentes e equipes do território antes de suspender ações de busca ativa."
  },
  {
    "id": "FIS-38",
    "category": "Fisioterapia",
    "prompt": "Em serviço do SUS voltado ao ambulatório de saúde do trabalhador, durante avaliação ergonômica e LER/DORT, acumulando demandas de dois setores simultaneamente por falta de cobertura de férias, o profissional teve lapso de conferência na etapa final do cuidado. A situação envolve diretamente sobrecarga biomecânica repetitiva, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O acúmulo de funções e a fadiga decisória elevam diretamente a probabilidade de erro humano não intencional em processos críticos.",
    "ethics": "Comunicar limites operacionais à chefia imediata, adotar barreiras compartilhadas de conferência em equipe e evitar improvisos isolados."
  },
  {
    "id": "FIS-39",
    "category": "Fisioterapia",
    "prompt": "Na rotina assistencial de reabilitação cardiorrespiratória, no momento de progressão de carga aeróbica, o software de apoio sugeriu conduta desatualizada por falta de manutenção e o profissional, fatigado após múltiplas interrupções, aplicou sem confrontar o protocolo vigente. A situação envolve diretamente dispneia aos mínimos esforços, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Base desatualizada do sistema (Bug) encontra baixa energia cognitiva para checagem crítica (Burnout), elevando o risco de conduta inadequada.",
    "ethics": "Confrontar sugestões digitais com diretrizes clínicas atualizadas do SUS e notificar a necessidade de atualização técnica do sistema."
  },
  {
    "id": "FIS-40",
    "category": "Fisioterapia",
    "prompt": "Em plantão/turno de urgência ortopédica, ao realizar conduta inicial em entorse e imobilização, um sistema de triagem automática rebaixou a prioridade clínica por não reconhecer sintomas atípicos descritos fora do formulário fechado. A situação envolve diretamente déficit sensitivo-motor distal, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Viés de desenho do formulário e baixa sensibilidade do algoritmo atrasam o acesso oportuno de casos potencialmente graves.",
    "ethics": "Manter a escuta clínica qualificada como soberana sobre o escore digital e reclassificar manualmente sempre que houver sinal de alerta."
  },
  {
    "id": "FIS-41",
    "category": "Fisioterapia",
    "prompt": "Durante a atuação em ambulatório de reabilitação ortopédica, na etapa de prescrição de cinesioterapia pós-operatória, diante de filas extensas e cobranças constantes no balcão/recepção, a equipe reduziu orientações educativas essenciais ao usuário. A situação envolve diretamente dor aguda e edema articular, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O estresse crônico e a pressão por vazão rápida prejudicam o letramento em saúde e aumentam retornos evitáveis e insegurança no autocuidado.",
    "ethics": "Assegurar orientações claras e humanizadas nos pontos críticos do cuidado e reorganizar o fluxo de acolhimento com a equipe."
  },
  {
    "id": "FIS-42",
    "category": "Fisioterapia",
    "prompt": "No cotidiano da UTI adulta, ao conduzir desmame ventilatório e mobilização precoce, uma triagem digital classificou incorretamente o risco territorial e a equipe reduzida, focada apenas em apagar incêndios, suspendeu a visita domiciliar prioritária. A situação envolve diretamente instabilidade hemodinâmica e assincronia paciente-ventilador, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Falha de estratificação automatizada (Bug) associada à escassez de equipe e estresse (Burnout) amplia iniquidades de acesso no território.",
    "ethics": "Reavaliar prioridades com base na vulnerabilidade real do território e reorganizar a agenda da equipe de forma interprofissional."
  },
  {
    "id": "FIS-43",
    "category": "Fisioterapia",
    "prompt": "Em serviço do SUS voltado à atenção domiciliar (Melhor em Casa), durante reabilitação neuromotora pós-AVC, uma planilha automatizada de agenda e encaminhamentos trocou códigos de prioridade após erro de fórmula. A situação envolve diretamente risco de queda e barreiras arquitetônicas, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Erro lógico na automação desorganiza a fila assistencial e expõe usuários em condição crítica a espera prolongada.",
    "ethics": "Suspender o uso da rotina defeituosa, auditar manualmente os casos prioritários e comunicar a gestão para correção estrutural."
  },
  {
    "id": "FIS-44",
    "category": "Fisioterapia",
    "prompt": "Na rotina assistencial da policlínica regional, no momento de triagem de dor lombar crônica, após sucessivos plantões noturnos em dobra, o trabalhador apresentou lentidão de raciocínio clínico e dificuldade de articular a rede de apoio. A situação envolve diretamente bandeiras vermelhas neurológicas, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "A privação de sono e o esgotamento profissional reduzem a capacidade de julgamento complexo e afetam a continuidade do cuidado no SUS.",
    "ethics": "Apoiar-se nos protocolos de segurança da equipe, compartilhar decisões críticas com colegas de plantão e reivindicar escalas saudáveis."
  },
  {
    "id": "FIS-45",
    "category": "Fisioterapia",
    "prompt": "Em plantão/turno de centro especializado em reabilitação (CER), ao realizar adaptação de órteses e treino de marcha, o sistema disparou dezenas de alertas repetitivos de baixa relevância enquanto a equipe, exausta no fim do turno, silenciou os avisos sem conferir o caso crítico. A situação envolve diretamente lesão por pressão e fadiga muscular, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Fadiga de alarmes mal calibrados (Bug) soma-se ao esgotamento da equipe (Burnout), criando ponto cego grave para deterioração clínica.",
    "ethics": "Manter vigilância ativa nas situações críticas, solicitar recalibração dos alertas à TI/gestão e discutir condições seguras de turno."
  },
  {
    "id": "FIS-46",
    "category": "Fisioterapia",
    "prompt": "Durante atuação em enfermaria pediátrica, na etapa de fisioterapia respiratória em bronquiolite, um algoritmo de apoio à decisão sugeriu conduta padronizada baseada apenas no código CID, ignorando comorbidades registradas em texto livre. A situação envolve diretamente esforço respiratório e dessaturação, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "O modelo algorítmico opera com regras rígidas e não interpreta variáveis clínicas contextuais, gerando recomendação incompleta ou inadequada.",
    "ethics": "Validar criticamente toda sugestão automatizada em relação ao exame clínico individual e registrar a limitação da ferramenta junto à equipe."
  },
  {
    "id": "FIS-47",
    "category": "Fisioterapia",
    "prompt": "No cotidiano de unidade básica de saúde (NASF/eMulti), ao conduzir grupos de coluna e prevenção de quedas, após 10 horas seguidas de atendimento sem pausa e com equipe reduzida, o profissional acelerou a consulta e deixou de investigar sinais de alerta. A situação envolve diretamente vulnerabilidade social e abandono terapêutico, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "Exaustão física e cognitiva decorrente de subdimensionamento e jornadas extensas compromete a atenção sustentada e a segurança do cuidado.",
    "ethics": "Garantir pausas mínimas de recuperação, acionar apoio da equipe multiprofissional nos casos complexos e pautar o dimensionamento junto à gestão."
  },
  {
    "id": "FIS-48",
    "category": "Fisioterapia",
    "prompt": "Em serviço do SUS voltado ao ambulatório de saúde do trabalhador, durante avaliação ergonômica e LER/DORT, um assistente de IA gerou resumo automático incompleto da consulta e o profissional, sobrecarregado por atrasos na agenda, validou o texto sem revisá-lo. A situação envolve diretamente sobrecarga biomecânica repetitiva, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "O offloading cognitivo induzido por ferramenta imprecisa (Bug) combinado à pressão por tempo (Burnout) propaga erros no prontuário e no plano terapêutico.",
    "ethics": "Usar resumos automáticos apenas como rascunho auxiliar, revisar integralmente o registro com o usuário e defender tempo protegido de consulta."
  },
  {
    "id": "FIS-49",
    "category": "Fisioterapia",
    "prompt": "Na rotina assistencial de reabilitação cardiorrespiratória, no momento de progressão de carga aeróbica, uma atualização no prontuário eletrônico ocultou alertas de alergia e duplicidade entre unidades da rede. A situação envolve diretamente dispneia aos mínimos esforços, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Falha de integração e regressão de software comprometem barreiras de segurança assistencial, elevando o risco de evento adverso evitável.",
    "ethics": "Realizar dupla checagem ativa com o usuário e prontuário antes da conduta e notificar imediatamente o núcleo de segurança do paciente e TI."
  },
  {
    "id": "FIS-50",
    "category": "Fisioterapia",
    "prompt": "Em plantão/turno de urgência ortopédica, ao realizar conduta inicial em entorse e imobilização, pressionado por metas numéricas de produção por turno, o trabalhador preencheu evoluções de forma mecânica sem tempo para escuta qualificada. A situação envolve diretamente déficit sensitivo-motor distal, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O produtivismo e a sobrecarga organizacional esvaziam o vínculo terapêutico e aumentam o risco de omissão de informações clínicas relevantes.",
    "ethics": "Priorizar a qualidade ética do encontro clínico, registrar formalmente a incompatibilidade entre meta e segurança assistencial e buscar pactuação coletiva."
  },
  {
    "id": "SC-01",
    "category": "Saúde Coletiva",
    "prompt": "Em uma investigação de surto de diarreia aguda em assentamento periférico, um painel de vigilância agrupa notificações apenas por bairro formal do cadastro, ocultando casos concentrados em uma área de ocupação recente com água de poço raso sem cloração.",
    "verdict": "Bug",
    "risk": "A geocodificação baseada em logradouro formal ignora territórios não oficializados e atrasa a identificação da fonte comum de contaminação hídrica.",
    "ethics": "Cruzar as notificações com mapeamento territorial participativo e agentes comunitários, priorizar a investigação ambiental na área omitida e corrigir o fluxo de registro."
  },
  {
    "id": "SC-02",
    "category": "Saúde Coletiva",
    "prompt": "No cotidiano do planejamento e da gestão do SUS, ao conduzir alocação de cotas de exames especializados, após 10 horas seguidas de atendimento sem pausa e com equipe reduzida, o profissional acelerou a consulta e deixou de investigar sinais de alerta. A situação envolve diretamente filas reprimidas e iniquidade territorial, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "Exaustão física e cognitiva decorrente de subdimensionamento e jornadas extensas compromete a atenção sustentada e a segurança do cuidado.",
    "ethics": "Garantir pausas mínimas de recuperação, acionar apoio da equipe multiprofissional nos casos complexos e pautar o dimensionamento junto à gestão."
  },
  {
    "id": "SC-03",
    "category": "Saúde Coletiva",
    "prompt": "Em serviço do SUS voltado à atenção primária à saúde, durante territorialização e cadastro familiar no e-SUS, um assistente de IA gerou resumo automático incompleto da consulta e o profissional, sobrecarregado por atrasos na agenda, validou o texto sem revisá-lo. A situação envolve diretamente famílias descobertas em microáreas vulneráveis, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "O offloading cognitivo induzido por ferramenta imprecisa (Bug) combinado à pressão por tempo (Burnout) propaga erros no prontuário e no plano terapêutico.",
    "ethics": "Usar resumos automáticos apenas como rascunho auxiliar, revisar integralmente o registro com o usuário e defender tempo protegido de consulta."
  },
  {
    "id": "SC-04",
    "category": "Saúde Coletiva",
    "prompt": "Na rotina assistencial da vigilância sanitária local, no momento de inspeção de serviços de alimentação e água, uma atualização no prontuário eletrônico ocultou alertas de alergia e duplicidade entre unidades da rede. A situação envolve diretamente surtos de doenças de transmissão hídrica, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Falha de integração e regressão de software comprometem barreiras de segurança assistencial, elevando o risco de evento adverso evitável.",
    "ethics": "Realizar dupla checagem ativa com o usuário e prontuário antes da conduta e notificar imediatamente o núcleo de segurança do paciente e TI."
  },
  {
    "id": "SC-05",
    "category": "Saúde Coletiva",
    "prompt": "Em plantão/turno de sala de situação em saúde, ao realizar análise de cobertura vacinal infantil, pressionado por metas numéricas de produção por turno, o trabalhador preencheu evoluções de forma mecânica sem tempo para escuta qualificada. A situação envolve diretamente duplicidade de registros e evasão vacinal, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O produtivismo e a sobrecarga organizacional esvaziam o vínculo terapêutico e aumentam o risco de omissão de informações clínicas relevantes.",
    "ethics": "Priorizar a qualidade ética do encontro clínico, registrar formalmente a incompatibilidade entre meta e segurança assistencial e buscar pactuação coletiva."
  },
  {
    "id": "SC-06",
    "category": "Saúde Coletiva",
    "prompt": "Durante atuação em ouvidoria e controle social, na etapa de consolidação de demandas do Conselho de Saúde, um algoritmo de agendamento concentrou casos de alta complexidade no mesmo horário e o trabalhador, já no limite emocional, não conseguiu realizar acolhimento integral. A situação envolve diretamente barreiras de acesso de populações periféricas, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Regra de agendamento cega à complexidade clínica (Bug) agrava a sobrecarga assistencial (Burnout), comprometendo vínculo e resolutividade.",
    "ethics": "Readequar a agenda junto à recepção/regulação, garantir escuta ética aos casos complexos e ajustar parâmetros do sistema."
  },
  {
    "id": "SC-07",
    "category": "Saúde Coletiva",
    "prompt": "No cotidiano de vigilância em saúde do trabalhador, ao conduzir investigação de acidentes de trabalho graves, um painel de indicadores territoriais apresentou dados defasados por falha de sincronização entre e-SUS e base municipal. A situação envolve diretamente omissão de CAT e exposição química, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "A inconsistência na extração de dados distorce o diagnóstico situacional e induz decisões equivocadas de alocação de equipe.",
    "ethics": "Cruzar os números do painel com o conhecimento vivo dos agentes e equipes do território antes de suspender ações de busca ativa."
  },
  {
    "id": "SC-08",
    "category": "Saúde Coletiva",
    "prompt": "Em serviço do SUS voltado à regulação assistencial, durante priorização de consultas oncológicas, acumulando demandas de dois setores simultaneamente por falta de cobertura de férias, o profissional teve lapso de conferência na etapa final do cuidado. A situação envolve diretamente atraso diagnóstico por falha de classificação, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O acúmulo de funções e a fadiga decisória elevam diretamente a probabilidade de erro humano não intencional em processos críticos.",
    "ethics": "Comunicar limites operacionais à chefia imediata, adotar barreiras compartilhadas de conferência em equipe e evitar improvisos isolados."
  },
  {
    "id": "SC-09",
    "category": "Saúde Coletiva",
    "prompt": "Na rotina assistencial de educação permanente em saúde, no momento de diagnóstico situacional das equipes, o software de apoio sugeriu conduta desatualizada por falta de manutenção e o profissional, fatigado após múltiplas interrupções, aplicou sem confrontar o protocolo vigente. A situação envolve diretamente rotatividade elevada e adoecimento laboral, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Base desatualizada do sistema (Bug) encontra baixa energia cognitiva para checagem crítica (Burnout), elevando o risco de conduta inadequada.",
    "ethics": "Confrontar sugestões digitais com diretrizes clínicas atualizadas do SUS e notificar a necessidade de atualização técnica do sistema."
  },
  {
    "id": "SC-10",
    "category": "Saúde Coletiva",
    "prompt": "Em plantão/turno de vigilância de óbitos, ao realizar investigação de mortalidade materna e infantil, um sistema de triagem automática rebaixou a prioridade clínica por não reconhecer sintomas atípicos descritos fora do formulário fechado. A situação envolve diretamente inconsistência entre SIM e prontuário, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Viés de desenho do formulário e baixa sensibilidade do algoritmo atrasam o acesso oportuno de casos potencialmente graves.",
    "ethics": "Manter a escuta clínica qualificada como soberana sobre o escore digital e reclassificar manualmente sempre que houver sinal de alerta."
  },
  {
    "id": "SC-11",
    "category": "Saúde Coletiva",
    "prompt": "Durante atuação em vigilância epidemiológica municipal, na etapa de monitoramento de arboviroses e bloqueio vetorial, diante de filas extensas e cobranças constantes no balcão/recepção, a equipe reduziu orientações educativas essenciais ao usuário. A situação envolve diretamente subnotificação em áreas de ocupação recente, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O estresse crônico e a pressão por vazão rápida prejudicam o letramento em saúde e aumentam retornos evitáveis e insegurança no autocuidado.",
    "ethics": "Assegurar orientações claras e humanizadas nos pontos críticos do cuidado e reorganizar o fluxo de acolhimento com a equipe."
  },
  {
    "id": "SC-12",
    "category": "Saúde Coletiva",
    "prompt": "No cotidiano do planejamento e da gestão do SUS, ao conduzir alocação de cotas de exames especializados, uma triagem digital classificou incorretamente o risco territorial e a equipe reduzida, focada apenas em apagar incêndios, suspendeu a visita domiciliar prioritária. A situação envolve diretamente filas reprimidas e iniquidade territorial, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Falha de estratificação automatizada (Bug) associada à escassez de equipe e estresse (Burnout) amplia iniquidades de acesso no território.",
    "ethics": "Reavaliar prioridades com base na vulnerabilidade real do território e reorganizar a agenda da equipe de forma interprofissional."
  },
  {
    "id": "SC-13",
    "category": "Saúde Coletiva",
    "prompt": "Em serviço do SUS voltado à atenção primária à saúde, durante territorialização e cadastro familiar no e-SUS, uma planilha automatizada de agenda e encaminhamentos trocou códigos de prioridade após erro de fórmula. A situação envolve diretamente famílias descobertas em microáreas vulneráveis, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Erro lógico na automação desorganiza a fila assistencial e expõe usuários em condição crítica a espera prolongada.",
    "ethics": "Suspender o uso da rotina defeituosa, auditar manualmente os casos prioritários e comunicar a gestão para correção estrutural."
  },
  {
    "id": "SC-14",
    "category": "Saúde Coletiva",
    "prompt": "Na rotina assistencial da vigilância sanitária local, no momento de inspeção de serviços de alimentação e água, após sucessivos plantões noturnos em dobra, o trabalhador apresentou lentidão de raciocínio clínico e dificuldade de articular a rede de apoio. A situação envolve diretamente surtos de doenças de transmissão hídrica, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "A privação de sono e o esgotamento profissional reduzem a capacidade de julgamento complexo e afetam a continuidade do cuidado no SUS.",
    "ethics": "Apoiar-se nos protocolos de segurança da equipe, compartilhar decisões críticas com colegas de plantão e reivindicar escalas saudáveis."
  },
  {
    "id": "SC-15",
    "category": "Saúde Coletiva",
    "prompt": "Em plantão/turno de sala de situação em saúde, ao realizar análise de cobertura vacinal infantil, o sistema disparou dezenas de alertas repetitivos de baixa relevância enquanto a equipe, exausta no fim do turno, silenciou os avisos sem conferir o caso crítico. A situação envolve diretamente duplicidade de registros e evasão vacinal, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Fadiga de alarmes mal calibrados (Bug) soma-se ao esgotamento da equipe (Burnout), criando ponto cego grave para deterioração clínica.",
    "ethics": "Manter vigilância ativa nas situações críticas, solicitar recalibração dos alertas à TI/gestão e discutir condições seguras de turno."
  },
  {
    "id": "SC-16",
    "category": "Saúde Coletiva",
    "prompt": "Durante atuação em ouvidoria e controle social, na etapa de consolidação de demandas do Conselho de Saúde, um algoritmo de apoio à decisão sugeriu conduta padronizada baseada apenas no código CID, ignorando comorbidades registradas em texto livre. A situação envolve diretamente barreiras de acesso de populações periféricas, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "O modelo algorítmico opera com regras rígidas e não interpreta variáveis clínicas contextuais, gerando recomendação incompleta ou inadequada.",
    "ethics": "Validar criticamente toda sugestão automatizada em relação ao exame clínico individual e registrar a limitação da ferramenta junto à equipe."
  },
  {
    "id": "SC-17",
    "category": "Saúde Coletiva",
    "prompt": "No cotidiano de vigilância em saúde do trabalhador, ao conduzir investigação de acidentes de trabalho graves, após 10 horas seguidas de atendimento sem pausa e com equipe reduzida, o profissional acelerou a consulta e deixou de investigar sinais de alerta. A situação envolve diretamente omissão de CAT e exposição química, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "Exaustão física e cognitiva decorrente de subdimensionamento e jornadas extensas compromete a atenção sustentada e a segurança do cuidado.",
    "ethics": "Garantir pausas mínimas de recuperação, acionar apoio da equipe multiprofissional nos casos complexos e pautar o dimensionamento junto à gestão."
  },
  {
    "id": "SC-18",
    "category": "Saúde Coletiva",
    "prompt": "Em serviço do SUS voltado à regulação assistencial, durante priorização de consultas oncológicas, um assistente de IA gerou resumo automático incompleto da consulta e o profissional, sobrecarregado por atrasos na agenda, validou o texto sem revisá-lo. A situação envolve diretamente atraso diagnóstico por falha de classificação, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "O offloading cognitivo induzido por ferramenta imprecisa (Bug) combinado à pressão por tempo (Burnout) propaga erros no prontuário e no plano terapêutico.",
    "ethics": "Usar resumos automáticos apenas como rascunho auxiliar, revisar integralmente o registro com o usuário e defender tempo protegido de consulta."
  },
  {
    "id": "SC-19",
    "category": "Saúde Coletiva",
    "prompt": "Na rotina assistencial de educação permanente em saúde, no momento de diagnóstico situacional das equipes, uma atualização no prontuário eletrônico ocultou alertas de alergia e duplicidade entre unidades da rede. A situação envolve diretamente rotatividade elevada e adoecimento laboral, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Falha de integração e regressão de software comprometem barreiras de segurança assistencial, elevando o risco de evento adverso evitável.",
    "ethics": "Realizar dupla checagem ativa com o usuário e prontuário antes da conduta e notificar imediatamente o núcleo de segurança do paciente e TI."
  },
  {
    "id": "SC-20",
    "category": "Saúde Coletiva",
    "prompt": "Em plantão/turno de vigilância de óbitos, ao realizar investigação de mortalidade materna e infantil, pressionado por metas numéricas de produção por turno, o trabalhador preencheu evoluções de forma mecânica sem tempo para escuta qualificada. A situação envolve diretamente inconsistência entre SIM e prontuário, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O produtivismo e a sobrecarga organizacional esvaziam o vínculo terapêutico e aumentam o risco de omissão de informações clínicas relevantes.",
    "ethics": "Priorizar a qualidade ética do encontro clínico, registrar formalmente a incompatibilidade entre meta e segurança assistencial e buscar pactuação coletiva."
  },
  {
    "id": "SC-21",
    "category": "Saúde Coletiva",
    "prompt": "Durante atuação em vigilância epidemiológica municipal, na etapa de monitoramento de arboviroses e bloqueio vetorial, um algoritmo de agendamento concentrou casos de alta complexidade no mesmo horário e o trabalhador, já no limite emocional, não conseguiu realizar acolhimento integral. A situação envolve diretamente subnotificação em áreas de ocupação recente, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Regra de agendamento cega à complexidade clínica (Bug) agrava a sobrecarga assistencial (Burnout), comprometendo vínculo e resolutividade.",
    "ethics": "Readequar a agenda junto à recepção/regulação, garantir escuta ética aos casos complexos e ajustar parâmetros do sistema."
  },
  {
    "id": "SC-22",
    "category": "Saúde Coletiva",
    "prompt": "No cotidiano do planejamento e da gestão do SUS, ao conduzir alocação de cotas de exames especializados, um painel de indicadores territoriais apresentou dados defasados por falha de sincronização entre e-SUS e base municipal. A situação envolve diretamente filas reprimidas e iniquidade territorial, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "A inconsistência na extração de dados distorce o diagnóstico situacional e induz decisões equivocadas de alocação de equipe.",
    "ethics": "Cruzar os números do painel com o conhecimento vivo dos agentes e equipes do território antes de suspender ações de busca ativa."
  },
  {
    "id": "SC-23",
    "category": "Saúde Coletiva",
    "prompt": "Em serviço do SUS voltado à atenção primária à saúde, durante territorialização e cadastro familiar no e-SUS, acumulando demandas de dois setores simultaneamente por falta de cobertura de férias, o profissional teve lapso de conferência na etapa final do cuidado. A situação envolve diretamente famílias descobertas em microáreas vulneráveis, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O acúmulo de funções e a fadiga decisória elevam diretamente a probabilidade de erro humano não intencional em processos críticos.",
    "ethics": "Comunicar limites operacionais à chefia imediata, adotar barreiras compartilhadas de conferência em equipe e evitar improvisos isolados."
  },
  {
    "id": "SC-24",
    "category": "Saúde Coletiva",
    "prompt": "Na rotina assistencial da vigilância sanitária local, no momento de inspeção de serviços de alimentação e água, o software de apoio sugeriu conduta desatualizada por falta de manutenção e o profissional, fatigado após múltiplas interrupções, aplicou sem confrontar o protocolo vigente. A situação envolve diretamente surtos de doenças de transmissão hídrica, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Base desatualizada do sistema (Bug) encontra baixa energia cognitiva para checagem crítica (Burnout), elevando o risco de conduta inadequada.",
    "ethics": "Confrontar sugestões digitais com diretrizes clínicas atualizadas do SUS e notificar a necessidade de atualização técnica do sistema."
  },
  {
    "id": "SC-25",
    "category": "Saúde Coletiva",
    "prompt": "Em plantão/turno de sala de situação em saúde, ao realizar análise de cobertura vacinal infantil, um sistema de triagem automática rebaixou a prioridade clínica por não reconhecer sintomas atípicos descritos fora do formulário fechado. A situação envolve diretamente duplicidade de registros e evasão vacinal, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Viés de desenho do formulário e baixa sensibilidade do algoritmo atrasam o acesso oportuno de casos potencialmente graves.",
    "ethics": "Manter a escuta clínica qualificada como soberana sobre o escore digital e reclassificar manualmente sempre que houver sinal de alerta."
  },
  {
    "id": "SC-26",
    "category": "Saúde Coletiva",
    "prompt": "Durante atuação em ouvidoria e controle social, na etapa de consolidação de demandas do Conselho de Saúde, diante de filas extensas e cobranças constantes no balcão/recepção, a equipe reduziu orientações educativas essenciais ao usuário. A situação envolve diretamente barreiras de acesso de populações periféricas, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O estresse crônico e a pressão por vazão rápida prejudicam o letramento em saúde e aumentam retornos evitáveis e insegurança no autocuidado.",
    "ethics": "Assegurar orientações claras e humanizadas nos pontos críticos do cuidado e reorganizar o fluxo de acolhimento com a equipe."
  },
  {
    "id": "SC-27",
    "category": "Saúde Coletiva",
    "prompt": "No cotidiano de vigilância em saúde do trabalhador, ao conduzir investigação de acidentes de trabalho graves, uma triagem digital classificou incorretamente o risco territorial e a equipe reduzida, focada apenas em apagar incêndios, suspendeu a visita domiciliar prioritária. A situação envolve diretamente omissão de CAT e exposição química, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Falha de estratificação automatizada (Bug) associada à escassez de equipe e estresse (Burnout) amplia iniquidades de acesso no território.",
    "ethics": "Reavaliar prioridades com base na vulnerabilidade real do território e reorganizar a agenda da equipe de forma interprofissional."
  },
  {
    "id": "SC-28",
    "category": "Saúde Coletiva",
    "prompt": "Em serviço do SUS voltado à regulação assistencial, durante priorização de consultas oncológicas, uma planilha automatizada de agenda e encaminhamentos trocou códigos de prioridade após erro de fórmula. A situação envolve diretamente atraso diagnóstico por falha de classificação, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Erro lógico na automação desorganiza a fila assistencial e expõe usuários em condição crítica a espera prolongada.",
    "ethics": "Suspender o uso da rotina defeituosa, auditar manualmente os casos prioritários e comunicar a gestão para correção estrutural."
  },
  {
    "id": "SC-29",
    "category": "Saúde Coletiva",
    "prompt": "Na rotina assistencial de educação permanente em saúde, no momento de diagnóstico situacional das equipes, após sucessivos plantões noturnos em dobra, o trabalhador apresentou lentidão de raciocínio clínico e dificuldade de articular a rede de apoio. A situação envolve diretamente rotatividade elevada e adoecimento laboral, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "A privação de sono e o esgotamento profissional reduzem a capacidade de julgamento complexo e afetam a continuidade do cuidado no SUS.",
    "ethics": "Apoiar-se nos protocolos de segurança da equipe, compartilhar decisões críticas com colegas de plantão e reivindicar escalas saudáveis."
  },
  {
    "id": "SC-30",
    "category": "Saúde Coletiva",
    "prompt": "Em plantão/turno de vigilância de óbitos, ao realizar investigação de mortalidade materna e infantil, o sistema disparou dezenas de alertas repetitivos de baixa relevância enquanto a equipe, exausta no fim do turno, silenciou os avisos sem conferir o caso crítico. A situação envolve diretamente inconsistência entre SIM e prontuário, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Fadiga de alarmes mal calibrados (Bug) soma-se ao esgotamento da equipe (Burnout), criando ponto cego grave para deterioração clínica.",
    "ethics": "Manter vigilância ativa nas situações críticas, solicitar recalibração dos alertas à TI/gestão e discutir condições seguras de turno."
  },
  {
    "id": "SC-31",
    "category": "Saúde Coletiva",
    "prompt": "Durante atuação em vigilância epidemiológica municipal, na etapa de monitoramento de arboviroses e bloqueio vetorial, um algoritmo de apoio à decisão sugeriu conduta padronizada baseada apenas no código CID, ignorando comorbidades registradas em texto livre. A situação envolve diretamente subnotificação em áreas de ocupação recente, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "O modelo algorítmico opera com regras rígidas e não interpreta variáveis clínicas contextuais, gerando recomendação incompleta ou inadequada.",
    "ethics": "Validar criticamente toda sugestão automatizada em relação ao exame clínico individual e registrar a limitação da ferramenta junto à equipe."
  },
  {
    "id": "SC-32",
    "category": "Saúde Coletiva",
    "prompt": "No cotidiano do planejamento e da gestão do SUS, ao conduzir alocação de cotas de exames especializados, após 10 horas seguidas de atendimento sem pausa e com equipe reduzida, o profissional acelerou a consulta e deixou de investigar sinais de alerta. A situação envolve diretamente filas reprimidas e iniquidade territorial, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "Exaustão física e cognitiva decorrente de subdimensionamento e jornadas extensas compromete a atenção sustentada e a segurança do cuidado.",
    "ethics": "Garantir pausas mínimas de recuperação, acionar apoio da equipe multiprofissional nos casos complexos e pautar o dimensionamento junto à gestão."
  },
  {
    "id": "SC-33",
    "category": "Saúde Coletiva",
    "prompt": "Em serviço do SUS voltado à atenção primária à saúde, durante territorialização e cadastro familiar no e-SUS, um assistente de IA gerou resumo automático incompleto da consulta e o profissional, sobrecarregado por atrasos na agenda, validou o texto sem revisá-lo. A situação envolve diretamente famílias descobertas em microáreas vulneráveis, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "O offloading cognitivo induzido por ferramenta imprecisa (Bug) combinado à pressão por tempo (Burnout) propaga erros no prontuário e no plano terapêutico.",
    "ethics": "Usar resumos automáticos apenas como rascunho auxiliar, revisar integralmente o registro com o usuário e defender tempo protegido de consulta."
  },
  {
    "id": "SC-34",
    "category": "Saúde Coletiva",
    "prompt": "Na rotina assistencial da vigilância sanitária local, no momento de inspeção de serviços de alimentação e água, uma atualização no prontuário eletrônico ocultou alertas de alergia e duplicidade entre unidades da rede. A situação envolve diretamente surtos de doenças de transmissão hídrica, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Falha de integração e regressão de software comprometem barreiras de segurança assistencial, elevando o risco de evento adverso evitável.",
    "ethics": "Realizar dupla checagem ativa com o usuário e prontuário antes da conduta e notificar imediatamente o núcleo de segurança do paciente e TI."
  },
  {
    "id": "SC-35",
    "category": "Saúde Coletiva",
    "prompt": "Em plantão/turno de sala de situação em saúde, ao realizar análise de cobertura vacinal infantil, pressionado por metas numéricas de produção por turno, o trabalhador preencheu evoluções de forma mecânica sem tempo para escuta qualificada. A situação envolve diretamente duplicidade de registros e evasão vacinal, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O produtivismo e a sobrecarga organizacional esvaziam o vínculo terapêutico e aumentam o risco de omissão de informações clínicas relevantes.",
    "ethics": "Priorizar a qualidade ética do encontro clínico, registrar formalmente a incompatibilidade entre meta e segurança assistencial e buscar pactuação coletiva."
  },
  {
    "id": "SC-36",
    "category": "Saúde Coletiva",
    "prompt": "Durante atuação em ouvidoria e controle social, na etapa de consolidação de demandas do Conselho de Saúde, um algoritmo de agendamento concentrou casos de alta complexidade no mesmo horário e o trabalhador, já no limite emocional, não conseguiu realizar acolhimento integral. A situação envolve diretamente barreiras de acesso de populações periféricas, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Regra de agendamento cega à complexidade clínica (Bug) agrava a sobrecarga assistencial (Burnout), comprometendo vínculo e resolutividade.",
    "ethics": "Readequar a agenda junto à recepção/regulação, garantir escuta ética aos casos complexos e ajustar parâmetros do sistema."
  },
  {
    "id": "SC-37",
    "category": "Saúde Coletiva",
    "prompt": "No cotidiano de vigilância em saúde do trabalhador, ao conduzir investigação de acidentes de trabalho graves, um painel de indicadores territoriais apresentou dados defasados por falha de sincronização entre e-SUS e base municipal. A situação envolve diretamente omissão de CAT e exposição química, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "A inconsistência na extração de dados distorce o diagnóstico situacional e induz decisões equivocadas de alocação de equipe.",
    "ethics": "Cruzar os números do painel com o conhecimento vivo dos agentes e equipes do território antes de suspender ações de busca ativa."
  },
  {
    "id": "SC-38",
    "category": "Saúde Coletiva",
    "prompt": "Em serviço do SUS voltado à regulação assistencial, durante priorização de consultas oncológicas, acumulando demandas de dois setores simultaneamente por falta de cobertura de férias, o profissional teve lapso de conferência na etapa final do cuidado. A situação envolve diretamente atraso diagnóstico por falha de classificação, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O acúmulo de funções e a fadiga decisória elevam diretamente a probabilidade de erro humano não intencional em processos críticos.",
    "ethics": "Comunicar limites operacionais à chefia imediata, adotar barreiras compartilhadas de conferência em equipe e evitar improvisos isolados."
  },
  {
    "id": "SC-39",
    "category": "Saúde Coletiva",
    "prompt": "Na rotina assistencial de educação permanente em saúde, no momento de diagnóstico situacional das equipes, o software de apoio sugeriu conduta desatualizada por falta de manutenção e o profissional, fatigado após múltiplas interrupções, aplicou sem confrontar o protocolo vigente. A situação envolve diretamente rotatividade elevada e adoecimento laboral, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Base desatualizada do sistema (Bug) encontra baixa energia cognitiva para checagem crítica (Burnout), elevando o risco de conduta inadequada.",
    "ethics": "Confrontar sugestões digitais com diretrizes clínicas atualizadas do SUS e notificar a necessidade de atualização técnica do sistema."
  },
  {
    "id": "SC-40",
    "category": "Saúde Coletiva",
    "prompt": "Em plantão/turno de vigilância de óbitos, ao realizar investigação de mortalidade materna e infantil, um sistema de triagem automática rebaixou a prioridade clínica por não reconhecer sintomas atípicos descritos fora do formulário fechado. A situação envolve diretamente inconsistência entre SIM e prontuário, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Viés de desenho do formulário e baixa sensibilidade do algoritmo atrasam o acesso oportuno de casos potencialmente graves.",
    "ethics": "Manter a escuta clínica qualificada como soberana sobre o escore digital e reclassificar manualmente sempre que houver sinal de alerta."
  },
  {
    "id": "SC-41",
    "category": "Saúde Coletiva",
    "prompt": "Durante atuação em vigilância epidemiológica municipal, na etapa de monitoramento de arboviroses e bloqueio vetorial, diante de filas extensas e cobranças constantes no balcão/recepção, a equipe reduziu orientações educativas essenciais ao usuário. A situação envolve diretamente subnotificação em áreas de ocupação recente, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O estresse crônico e a pressão por vazão rápida prejudicam o letramento em saúde e aumentam retornos evitáveis e insegurança no autocuidado.",
    "ethics": "Assegurar orientações claras e humanizadas nos pontos críticos do cuidado e reorganizar o fluxo de acolhimento com a equipe."
  },
  {
    "id": "SC-42",
    "category": "Saúde Coletiva",
    "prompt": "No cotidiano do planejamento e da gestão do SUS, ao conduzir alocação de cotas de exames especializados, uma triagem digital classificou incorretamente o risco territorial e a equipe reduzida, focada apenas em apagar incêndios, suspendeu a visita domiciliar prioritária. A situação envolve diretamente filas reprimidas e iniquidade territorial, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Falha de estratificação automatizada (Bug) associada à escassez de equipe e estresse (Burnout) amplia iniquidades de acesso no território.",
    "ethics": "Reavaliar prioridades com base na vulnerabilidade real do território e reorganizar a agenda da equipe de forma interprofissional."
  },
  {
    "id": "SC-43",
    "category": "Saúde Coletiva",
    "prompt": "Em serviço do SUS voltado à atenção primária à saúde, durante territorialização e cadastro familiar no e-SUS, uma planilha automatizada de agenda e encaminhamentos trocou códigos de prioridade após erro de fórmula. A situação envolve diretamente famílias descobertas em microáreas vulneráveis, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Erro lógico na automação desorganiza a fila assistencial e expõe usuários em condição crítica a espera prolongada.",
    "ethics": "Suspender o uso da rotina defeituosa, auditar manualmente os casos prioritários e comunicar a gestão para correção estrutural."
  },
  {
    "id": "SC-44",
    "category": "Saúde Coletiva",
    "prompt": "Na rotina assistencial da vigilância sanitária local, no momento de inspeção de serviços de alimentação e água, após sucessivos plantões noturnos em dobra, o trabalhador apresentou lentidão de raciocínio clínico e dificuldade de articular a rede de apoio. A situação envolve diretamente surtos de doenças de transmissão hídrica, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "A privação de sono e o esgotamento profissional reduzem a capacidade de julgamento complexo e afetam a continuidade do cuidado no SUS.",
    "ethics": "Apoiar-se nos protocolos de segurança da equipe, compartilhar decisões críticas com colegas de plantão e reivindicar escalas saudáveis."
  },
  {
    "id": "SC-45",
    "category": "Saúde Coletiva",
    "prompt": "Em plantão/turno de sala de situação em saúde, ao realizar análise de cobertura vacinal infantil, o sistema disparou dezenas de alertas repetitivos de baixa relevância enquanto a equipe, exausta no fim do turno, silenciou os avisos sem conferir o caso crítico. A situação envolve diretamente duplicidade de registros e evasão vacinal, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Fadiga de alarmes mal calibrados (Bug) soma-se ao esgotamento da equipe (Burnout), criando ponto cego grave para deterioração clínica.",
    "ethics": "Manter vigilância ativa nas situações críticas, solicitar recalibração dos alertas à TI/gestão e discutir condições seguras de turno."
  },
  {
    "id": "SC-46",
    "category": "Saúde Coletiva",
    "prompt": "Durante atuação em ouvidoria e controle social, na etapa de consolidação de demandas do Conselho de Saúde, um algoritmo de apoio à decisão sugeriu conduta padronizada baseada apenas no código CID, ignorando comorbidades registradas em texto livre. A situação envolve diretamente barreiras de acesso de populações periféricas, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "O modelo algorítmico opera com regras rígidas e não interpreta variáveis clínicas contextuais, gerando recomendação incompleta ou inadequada.",
    "ethics": "Validar criticamente toda sugestão automatizada em relação ao exame clínico individual e registrar a limitação da ferramenta junto à equipe."
  },
  {
    "id": "SC-47",
    "category": "Saúde Coletiva",
    "prompt": "No cotidiano de vigilância em saúde do trabalhador, ao conduzir investigação de acidentes de trabalho graves, após 10 horas seguidas de atendimento sem pausa e com equipe reduzida, o profissional acelerou a consulta e deixou de investigar sinais de alerta. A situação envolve diretamente omissão de CAT e exposição química, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "Exaustão física e cognitiva decorrente de subdimensionamento e jornadas extensas compromete a atenção sustentada e a segurança do cuidado.",
    "ethics": "Garantir pausas mínimas de recuperação, acionar apoio da equipe multiprofissional nos casos complexos e pautar o dimensionamento junto à gestão."
  },
  {
    "id": "SC-48",
    "category": "Saúde Coletiva",
    "prompt": "Em serviço do SUS voltado à regulação assistencial, durante priorização de consultas oncológicas, um assistente de IA gerou resumo automático incompleto da consulta e o profissional, sobrecarregado por atrasos na agenda, validou o texto sem revisá-lo. A situação envolve diretamente atraso diagnóstico por falha de classificação, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "O offloading cognitivo induzido por ferramenta imprecisa (Bug) combinado à pressão por tempo (Burnout) propaga erros no prontuário e no plano terapêutico.",
    "ethics": "Usar resumos automáticos apenas como rascunho auxiliar, revisar integralmente o registro com o usuário e defender tempo protegido de consulta."
  },
  {
    "id": "SC-49",
    "category": "Saúde Coletiva",
    "prompt": "Na rotina assistencial de educação permanente em saúde, no momento de diagnóstico situacional das equipes, uma atualização no prontuário eletrônico ocultou alertas de alergia e duplicidade entre unidades da rede. A situação envolve diretamente rotatividade elevada e adoecimento laboral, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Falha de integração e regressão de software comprometem barreiras de segurança assistencial, elevando o risco de evento adverso evitável.",
    "ethics": "Realizar dupla checagem ativa com o usuário e prontuário antes da conduta e notificar imediatamente o núcleo de segurança do paciente e TI."
  },
  {
    "id": "SC-50",
    "category": "Saúde Coletiva",
    "prompt": "Em plantão/turno de vigilância de óbitos, ao realizar investigação de mortalidade materna e infantil, pressionado por metas numéricas de produção por turno, o trabalhador preencheu evoluções de forma mecânica sem tempo para escuta qualificada. A situação envolve diretamente inconsistência entre SIM e prontuário, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O produtivismo e a sobrecarga organizacional esvaziam o vínculo terapêutico e aumentam o risco de omissão de informações clínicas relevantes.",
    "ethics": "Priorizar a qualidade ética do encontro clínico, registrar formalmente a incompatibilidade entre meta e segurança assistencial e buscar pactuação coletiva."
  },
  {
    "id": "ENF-01",
    "category": "Enfermagem",
    "prompt": "No acolhimento de uma UPA, uma paciente de 68 anos com diabetes chega com fraqueza intensa, confusão mental discreta e temperatura de 37,6 °C; o sistema de triagem sugere pulseira verde por não haver febre alta nem dor torácica típica.",
    "verdict": "Bug",
    "risk": "O algoritmo prioriza limiares rígidos de febre e queixa clássica, subestimando quadro infeccioso grave em idosa com risco de evolução rápida para sepse.",
    "ethics": "Conduzir avaliação clínica completa de sinais vitais e estado mental, reclassificar a prioridade conforme risco real e comunicar imediatamente a equipe médica."
  },
  {
    "id": "ENF-02",
    "category": "Enfermagem",
    "prompt": "No cotidiano da clínica médica hospitalar, ao conduzir administração de medicamentos potencialmente perigosos, após 10 horas seguidas de atendimento sem pausa e com equipe reduzida, o profissional acelerou a consulta e deixou de investigar sinais de alerta. A situação envolve diretamente interrupções constantes e alertas repetitivos, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "Exaustão física e cognitiva decorrente de subdimensionamento e jornadas extensas compromete a atenção sustentada e a segurança do cuidado.",
    "ethics": "Garantir pausas mínimas de recuperação, acionar apoio da equipe multiprofissional nos casos complexos e pautar o dimensionamento junto à gestão."
  },
  {
    "id": "ENF-03",
    "category": "Enfermagem",
    "prompt": "Em serviço do SUS voltado à sala de vacina na UBS, durante checagem de calendário e rede de frio, um assistente de IA gerou resumo automático incompleto da consulta e o profissional, sobrecarregado por atrasos na agenda, validou o texto sem revisá-lo. A situação envolve diretamente oscilação térmica e aprazamento incorreto, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "O offloading cognitivo induzido por ferramenta imprecisa (Bug) combinado à pressão por tempo (Burnout) propaga erros no prontuário e no plano terapêutico.",
    "ethics": "Usar resumos automáticos apenas como rascunho auxiliar, revisar integralmente o registro com o usuário e defender tempo protegido de consulta."
  },
  {
    "id": "ENF-04",
    "category": "Enfermagem",
    "prompt": "Na rotina assistencial do pré-natal de risco habitual, no momento de estratificação de risco gestacional, uma atualização no prontuário eletrônico ocultou alertas de alergia e duplicidade entre unidades da rede. A situação envolve diretamente hipertensão gestacional silenciosa, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Falha de integração e regressão de software comprometem barreiras de segurança assistencial, elevando o risco de evento adverso evitável.",
    "ethics": "Realizar dupla checagem ativa com o usuário e prontuário antes da conduta e notificar imediatamente o núcleo de segurança do paciente e TI."
  },
  {
    "id": "ENF-05",
    "category": "Enfermagem",
    "prompt": "Em plantão/turno de centro cirúrgico, ao realizar checklist de cirurgia segura, pressionado por metas numéricas de produção por turno, o trabalhador preencheu evoluções de forma mecânica sem tempo para escuta qualificada. A situação envolve diretamente troca de lateralidade e pressa entre procedimentos, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O produtivismo e a sobrecarga organizacional esvaziam o vínculo terapêutico e aumentam o risco de omissão de informações clínicas relevantes.",
    "ethics": "Priorizar a qualidade ética do encontro clínico, registrar formalmente a incompatibilidade entre meta e segurança assistencial e buscar pactuação coletiva."
  },
  {
    "id": "ENF-06",
    "category": "Enfermagem",
    "prompt": "Durante atuação em atenção domiciliar, na etapa de manejo de feridas complexas e curativos, um algoritmo de agendamento concentrou casos de alta complexidade no mesmo horário e o trabalhador, já no limite emocional, não conseguiu realizar acolhimento integral. A situação envolve diretamente sinais iniciais de infecção local, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Regra de agendamento cega à complexidade clínica (Bug) agrava a sobrecarga assistencial (Burnout), comprometendo vínculo e resolutividade.",
    "ethics": "Readequar a agenda junto à recepção/regulação, garantir escuta ética aos casos complexos e ajustar parâmetros do sistema."
  },
  {
    "id": "ENF-07",
    "category": "Enfermagem",
    "prompt": "No cotidiano de pronto-socorro pediátrico, ao conduzir cálculo de diluição e gotejamento, um painel de indicadores territoriais apresentou dados defasados por falha de sincronização entre e-SUS e base municipal. A situação envolve diretamente sobrecarga de plantão e fadiga de alarmes, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "A inconsistência na extração de dados distorce o diagnóstico situacional e induz decisões equivocadas de alocação de equipe.",
    "ethics": "Cruzar os números do painel com o conhecimento vivo dos agentes e equipes do território antes de suspender ações de busca ativa."
  },
  {
    "id": "ENF-08",
    "category": "Enfermagem",
    "prompt": "Em serviço do SUS voltado à saúde mental (CAPS), durante acolhimento em crise e plano terapêutico, acumulando demandas de dois setores simultaneamente por falta de cobertura de férias, o profissional teve lapso de conferência na etapa final do cuidado. A situação envolve diretamente risco autoagressivo não sinalizado em resumo, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O acúmulo de funções e a fadiga decisória elevam diretamente a probabilidade de erro humano não intencional em processos críticos.",
    "ethics": "Comunicar limites operacionais à chefia imediata, adotar barreiras compartilhadas de conferência em equipe e evitar improvisos isolados."
  },
  {
    "id": "ENF-09",
    "category": "Enfermagem",
    "prompt": "Na rotina assistencial de central de material e esterilização, no momento de rastreabilidade de lotes esterilizados, o software de apoio sugeriu conduta desatualizada por falta de manutenção e o profissional, fatigado após múltiplas interrupções, aplicou sem confrontar o protocolo vigente. A situação envolve diretamente falha de leitura de código e cobrança de giro rápido, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Base desatualizada do sistema (Bug) encontra baixa energia cognitiva para checagem crítica (Burnout), elevando o risco de conduta inadequada.",
    "ethics": "Confrontar sugestões digitais com diretrizes clínicas atualizadas do SUS e notificar a necessidade de atualização técnica do sistema."
  },
  {
    "id": "ENF-10",
    "category": "Enfermagem",
    "prompt": "Em plantão/turno de triagem obstétrica, ao realizar avaliação de vitalidade fetal e queixas álgicas, um sistema de triagem automática rebaixou a prioridade clínica por não reconhecer sintomas atípicos descritos fora do formulário fechado. A situação envolve diretamente descolamento prematuro e demora no atendimento, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Viés de desenho do formulário e baixa sensibilidade do algoritmo atrasam o acesso oportuno de casos potencialmente graves.",
    "ethics": "Manter a escuta clínica qualificada como soberana sobre o escore digital e reclassificar manualmente sempre que houver sinal de alerta."
  },
  {
    "id": "ENF-11",
    "category": "Enfermagem",
    "prompt": "Durante atuação em classificação de risco em UPA 24h, na etapa de acolhimento com Protocolo de Manchester, diante de filas extensas e cobranças constantes no balcão/recepção, a equipe reduziu orientações educativas essenciais ao usuário. A situação envolve diretamente dor torácica atípica e sinais precoces de sepse, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O estresse crônico e a pressão por vazão rápida prejudicam o letramento em saúde e aumentam retornos evitáveis e insegurança no autocuidado.",
    "ethics": "Assegurar orientações claras e humanizadas nos pontos críticos do cuidado e reorganizar o fluxo de acolhimento com a equipe."
  },
  {
    "id": "ENF-12",
    "category": "Enfermagem",
    "prompt": "No cotidiano da clínica médica hospitalar, ao conduzir administração de medicamentos potencialmente perigosos, uma triagem digital classificou incorretamente o risco territorial e a equipe reduzida, focada apenas em apagar incêndios, suspendeu a visita domiciliar prioritária. A situação envolve diretamente interrupções constantes e alertas repetitivos, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Falha de estratificação automatizada (Bug) associada à escassez de equipe e estresse (Burnout) amplia iniquidades de acesso no território.",
    "ethics": "Reavaliar prioridades com base na vulnerabilidade real do território e reorganizar a agenda da equipe de forma interprofissional."
  },
  {
    "id": "ENF-13",
    "category": "Enfermagem",
    "prompt": "Em serviço do SUS voltado à sala de vacina na UBS, durante checagem de calendário e rede de frio, uma planilha automatizada de agenda e encaminhamentos trocou códigos de prioridade após erro de fórmula. A situação envolve diretamente oscilação térmica e aprazamento incorreto, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Erro lógico na automação desorganiza a fila assistencial e expõe usuários em condição crítica a espera prolongada.",
    "ethics": "Suspender o uso da rotina defeituosa, auditar manualmente os casos prioritários e comunicar a gestão para correção estrutural."
  },
  {
    "id": "ENF-14",
    "category": "Enfermagem",
    "prompt": "Na rotina assistencial do pré-natal de risco habitual, no momento de estratificação de risco gestacional, após sucessivos plantões noturnos em dobra, o trabalhador apresentou lentidão de raciocínio clínico e dificuldade de articular a rede de apoio. A situação envolve diretamente hipertensão gestacional silenciosa, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "A privação de sono e o esgotamento profissional reduzem a capacidade de julgamento complexo e afetam a continuidade do cuidado no SUS.",
    "ethics": "Apoiar-se nos protocolos de segurança da equipe, compartilhar decisões críticas com colegas de plantão e reivindicar escalas saudáveis."
  },
  {
    "id": "ENF-15",
    "category": "Enfermagem",
    "prompt": "Em plantão/turno de centro cirúrgico, ao realizar checklist de cirurgia segura, o sistema disparou dezenas de alertas repetitivos de baixa relevância enquanto a equipe, exausta no fim do turno, silenciou os avisos sem conferir o caso crítico. A situação envolve diretamente troca de lateralidade e pressa entre procedimentos, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Fadiga de alarmes mal calibrados (Bug) soma-se ao esgotamento da equipe (Burnout), criando ponto cego grave para deterioração clínica.",
    "ethics": "Manter vigilância ativa nas situações críticas, solicitar recalibração dos alertas à TI/gestão e discutir condições seguras de turno."
  },
  {
    "id": "ENF-16",
    "category": "Enfermagem",
    "prompt": "Durante atuação em atenção domiciliar, na etapa de manejo de feridas complexas e curativos, um algoritmo de apoio à decisão sugeriu conduta padronizada baseada apenas no código CID, ignorando comorbidades registradas em texto livre. A situação envolve diretamente sinais iniciais de infecção local, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "O modelo algorítmico opera com regras rígidas e não interpreta variáveis clínicas contextuais, gerando recomendação incompleta ou inadequada.",
    "ethics": "Validar criticamente toda sugestão automatizada em relação ao exame clínico individual e registrar a limitação da ferramenta junto à equipe."
  },
  {
    "id": "ENF-17",
    "category": "Enfermagem",
    "prompt": "No cotidiano de pronto-socorro pediátrico, ao conduzir cálculo de diluição e gotejamento, após 10 horas seguidas de atendimento sem pausa e com equipe reduzida, o profissional acelerou a consulta e deixou de investigar sinais de alerta. A situação envolve diretamente sobrecarga de plantão e fadiga de alarmes, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "Exaustão física e cognitiva decorrente de subdimensionamento e jornadas extensas compromete a atenção sustentada e a segurança do cuidado.",
    "ethics": "Garantir pausas mínimas de recuperação, acionar apoio da equipe multiprofissional nos casos complexos e pautar o dimensionamento junto à gestão."
  },
  {
    "id": "ENF-18",
    "category": "Enfermagem",
    "prompt": "Em serviço do SUS voltado à saúde mental (CAPS), durante acolhimento em crise e plano terapêutico, um assistente de IA gerou resumo automático incompleto da consulta e o profissional, sobrecarregado por atrasos na agenda, validou o texto sem revisá-lo. A situação envolve diretamente risco autoagressivo não sinalizado em resumo, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "O offloading cognitivo induzido por ferramenta imprecisa (Bug) combinado à pressão por tempo (Burnout) propaga erros no prontuário e no plano terapêutico.",
    "ethics": "Usar resumos automáticos apenas como rascunho auxiliar, revisar integralmente o registro com o usuário e defender tempo protegido de consulta."
  },
  {
    "id": "ENF-19",
    "category": "Enfermagem",
    "prompt": "Na rotina assistencial de central de material e esterilização, no momento de rastreabilidade de lotes esterilizados, uma atualização no prontuário eletrônico ocultou alertas de alergia e duplicidade entre unidades da rede. A situação envolve diretamente falha de leitura de código e cobrança de giro rápido, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Falha de integração e regressão de software comprometem barreiras de segurança assistencial, elevando o risco de evento adverso evitável.",
    "ethics": "Realizar dupla checagem ativa com o usuário e prontuário antes da conduta e notificar imediatamente o núcleo de segurança do paciente e TI."
  },
  {
    "id": "ENF-20",
    "category": "Enfermagem",
    "prompt": "Em plantão/turno de triagem obstétrica, ao realizar avaliação de vitalidade fetal e queixas álgicas, pressionado por metas numéricas de produção por turno, o trabalhador preencheu evoluções de forma mecânica sem tempo para escuta qualificada. A situação envolve diretamente descolamento prematuro e demora no atendimento, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O produtivismo e a sobrecarga organizacional esvaziam o vínculo terapêutico e aumentam o risco de omissão de informações clínicas relevantes.",
    "ethics": "Priorizar a qualidade ética do encontro clínico, registrar formalmente a incompatibilidade entre meta e segurança assistencial e buscar pactuação coletiva."
  },
  {
    "id": "ENF-21",
    "category": "Enfermagem",
    "prompt": "Durante atuação em classificação de risco em UPA 24h, na etapa de acolhimento com Protocolo de Manchester, um algoritmo de agendamento concentrou casos de alta complexidade no mesmo horário e o trabalhador, já no limite emocional, não conseguiu realizar acolhimento integral. A situação envolve diretamente dor torácica atípica e sinais precoces de sepse, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Regra de agendamento cega à complexidade clínica (Bug) agrava a sobrecarga assistencial (Burnout), comprometendo vínculo e resolutividade.",
    "ethics": "Readequar a agenda junto à recepção/regulação, garantir escuta ética aos casos complexos e ajustar parâmetros do sistema."
  },
  {
    "id": "ENF-22",
    "category": "Enfermagem",
    "prompt": "No cotidiano da clínica médica hospitalar, ao conduzir administração de medicamentos potencialmente perigosos, um painel de indicadores territoriais apresentou dados defasados por falha de sincronização entre e-SUS e base municipal. A situação envolve diretamente interrupções constantes e alertas repetitivos, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "A inconsistência na extração de dados distorce o diagnóstico situacional e induz decisões equivocadas de alocação de equipe.",
    "ethics": "Cruzar os números do painel com o conhecimento vivo dos agentes e equipes do território antes de suspender ações de busca ativa."
  },
  {
    "id": "ENF-23",
    "category": "Enfermagem",
    "prompt": "Em serviço do SUS voltado à sala de vacina na UBS, durante checagem de calendário e rede de frio, acumulando demandas de dois setores simultaneamente por falta de cobertura de férias, o profissional teve lapso de conferência na etapa final do cuidado. A situação envolve diretamente oscilação térmica e aprazamento incorreto, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O acúmulo de funções e a fadiga decisória elevam diretamente a probabilidade de erro humano não intencional em processos críticos.",
    "ethics": "Comunicar limites operacionais à chefia imediata, adotar barreiras compartilhadas de conferência em equipe e evitar improvisos isolados."
  },
  {
    "id": "ENF-24",
    "category": "Enfermagem",
    "prompt": "Na rotina assistencial do pré-natal de risco habitual, no momento de estratificação de risco gestacional, o software de apoio sugeriu conduta desatualizada por falta de manutenção e o profissional, fatigado após múltiplas interrupções, aplicou sem confrontar o protocolo vigente. A situação envolve diretamente hipertensão gestacional silenciosa, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Base desatualizada do sistema (Bug) encontra baixa energia cognitiva para checagem crítica (Burnout), elevando o risco de conduta inadequada.",
    "ethics": "Confrontar sugestões digitais com diretrizes clínicas atualizadas do SUS e notificar a necessidade de atualização técnica do sistema."
  },
  {
    "id": "ENF-25",
    "category": "Enfermagem",
    "prompt": "Em plantão/turno de centro cirúrgico, ao realizar checklist de cirurgia segura, um sistema de triagem automática rebaixou a prioridade clínica por não reconhecer sintomas atípicos descritos fora do formulário fechado. A situação envolve diretamente troca de lateralidade e pressa entre procedimentos, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Viés de desenho do formulário e baixa sensibilidade do algoritmo atrasam o acesso oportuno de casos potencialmente graves.",
    "ethics": "Manter a escuta clínica qualificada como soberana sobre o escore digital e reclassificar manualmente sempre que houver sinal de alerta."
  },
  {
    "id": "ENF-26",
    "category": "Enfermagem",
    "prompt": "Durante atuação em atenção domiciliar, na etapa de manejo de feridas complexas e curativos, diante de filas extensas e cobranças constantes no balcão/recepção, a equipe reduziu orientações educativas essenciais ao usuário. A situação envolve diretamente sinais iniciais de infecção local, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O estresse crônico e a pressão por vazão rápida prejudicam o letramento em saúde e aumentam retornos evitáveis e insegurança no autocuidado.",
    "ethics": "Assegurar orientações claras e humanizadas nos pontos críticos do cuidado e reorganizar o fluxo de acolhimento com a equipe."
  },
  {
    "id": "ENF-27",
    "category": "Enfermagem",
    "prompt": "No cotidiano de pronto-socorro pediátrico, ao conduzir cálculo de diluição e gotejamento, uma triagem digital classificou incorretamente o risco territorial e a equipe reduzida, focada apenas em apagar incêndios, suspendeu a visita domiciliar prioritária. A situação envolve diretamente sobrecarga de plantão e fadiga de alarmes, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Falha de estratificação automatizada (Bug) associada à escassez de equipe e estresse (Burnout) amplia iniquidades de acesso no território.",
    "ethics": "Reavaliar prioridades com base na vulnerabilidade real do território e reorganizar a agenda da equipe de forma interprofissional."
  },
  {
    "id": "ENF-28",
    "category": "Enfermagem",
    "prompt": "Em serviço do SUS voltado à saúde mental (CAPS), durante acolhimento em crise e plano terapêutico, uma planilha automatizada de agenda e encaminhamentos trocou códigos de prioridade após erro de fórmula. A situação envolve diretamente risco autoagressivo não sinalizado em resumo, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Erro lógico na automação desorganiza a fila assistencial e expõe usuários em condição crítica a espera prolongada.",
    "ethics": "Suspender o uso da rotina defeituosa, auditar manualmente os casos prioritários e comunicar a gestão para correção estrutural."
  },
  {
    "id": "ENF-29",
    "category": "Enfermagem",
    "prompt": "Na rotina assistencial de central de material e esterilização, no momento de rastreabilidade de lotes esterilizados, após sucessivos plantões noturnos em dobra, o trabalhador apresentou lentidão de raciocínio clínico e dificuldade de articular a rede de apoio. A situação envolve diretamente falha de leitura de código e cobrança de giro rápido, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "A privação de sono e o esgotamento profissional reduzem a capacidade de julgamento complexo e afetam a continuidade do cuidado no SUS.",
    "ethics": "Apoiar-se nos protocolos de segurança da equipe, compartilhar decisões críticas com colegas de plantão e reivindicar escalas saudáveis."
  },
  {
    "id": "ENF-30",
    "category": "Enfermagem",
    "prompt": "Em plantão/turno de triagem obstétrica, ao realizar avaliação de vitalidade fetal e queixas álgicas, o sistema disparou dezenas de alertas repetitivos de baixa relevância enquanto a equipe, exausta no fim do turno, silenciou os avisos sem conferir o caso crítico. A situação envolve diretamente descolamento prematuro e demora no atendimento, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Fadiga de alarmes mal calibrados (Bug) soma-se ao esgotamento da equipe (Burnout), criando ponto cego grave para deterioração clínica.",
    "ethics": "Manter vigilância ativa nas situações críticas, solicitar recalibração dos alertas à TI/gestão e discutir condições seguras de turno."
  },
  {
    "id": "ENF-31",
    "category": "Enfermagem",
    "prompt": "Durante atuação em classificação de risco em UPA 24h, na etapa de acolhimento com Protocolo de Manchester, um algoritmo de apoio à decisão sugeriu conduta padronizada baseada apenas no código CID, ignorando comorbidades registradas em texto livre. A situação envolve diretamente dor torácica atípica e sinais precoces de sepse, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "O modelo algorítmico opera com regras rígidas e não interpreta variáveis clínicas contextuais, gerando recomendação incompleta ou inadequada.",
    "ethics": "Validar criticamente toda sugestão automatizada em relação ao exame clínico individual e registrar a limitação da ferramenta junto à equipe."
  },
  {
    "id": "ENF-32",
    "category": "Enfermagem",
    "prompt": "No cotidiano da clínica médica hospitalar, ao conduzir administração de medicamentos potencialmente perigosos, após 10 horas seguidas de atendimento sem pausa e com equipe reduzida, o profissional acelerou a consulta e deixou de investigar sinais de alerta. A situação envolve diretamente interrupções constantes e alertas repetitivos, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "Exaustão física e cognitiva decorrente de subdimensionamento e jornadas extensas compromete a atenção sustentada e a segurança do cuidado.",
    "ethics": "Garantir pausas mínimas de recuperação, acionar apoio da equipe multiprofissional nos casos complexos e pautar o dimensionamento junto à gestão."
  },
  {
    "id": "ENF-33",
    "category": "Enfermagem",
    "prompt": "Em serviço do SUS voltado à sala de vacina na UBS, durante checagem de calendário e rede de frio, um assistente de IA gerou resumo automático incompleto da consulta e o profissional, sobrecarregado por atrasos na agenda, validou o texto sem revisá-lo. A situação envolve diretamente oscilação térmica e aprazamento incorreto, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "O offloading cognitivo induzido por ferramenta imprecisa (Bug) combinado à pressão por tempo (Burnout) propaga erros no prontuário e no plano terapêutico.",
    "ethics": "Usar resumos automáticos apenas como rascunho auxiliar, revisar integralmente o registro com o usuário e defender tempo protegido de consulta."
  },
  {
    "id": "ENF-34",
    "category": "Enfermagem",
    "prompt": "Na rotina assistencial do pré-natal de risco habitual, no momento de estratificação de risco gestacional, uma atualização no prontuário eletrônico ocultou alertas de alergia e duplicidade entre unidades da rede. A situação envolve diretamente hipertensão gestacional silenciosa, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Falha de integração e regressão de software comprometem barreiras de segurança assistencial, elevando o risco de evento adverso evitável.",
    "ethics": "Realizar dupla checagem ativa com o usuário e prontuário antes da conduta e notificar imediatamente o núcleo de segurança do paciente e TI."
  },
  {
    "id": "ENF-35",
    "category": "Enfermagem",
    "prompt": "Em plantão/turno de centro cirúrgico, ao realizar checklist de cirurgia segura, pressionado por metas numéricas de produção por turno, o trabalhador preencheu evoluções de forma mecânica sem tempo para escuta qualificada. A situação envolve diretamente troca de lateralidade e pressa entre procedimentos, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O produtivismo e a sobrecarga organizacional esvaziam o vínculo terapêutico e aumentam o risco de omissão de informações clínicas relevantes.",
    "ethics": "Priorizar a qualidade ética do encontro clínico, registrar formalmente a incompatibilidade entre meta e segurança assistencial e buscar pactuação coletiva."
  },
  {
    "id": "ENF-36",
    "category": "Enfermagem",
    "prompt": "Durante atuação em atenção domiciliar, na etapa de manejo de feridas complexas e curativos, um algoritmo de agendamento concentrou casos de alta complexidade no mesmo horário e o trabalhador, já no limite emocional, não conseguiu realizar acolhimento integral. A situação envolve diretamente sinais iniciais de infecção local, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Regra de agendamento cega à complexidade clínica (Bug) agrava a sobrecarga assistencial (Burnout), comprometendo vínculo e resolutividade.",
    "ethics": "Readequar a agenda junto à recepção/regulação, garantir escuta ética aos casos complexos e ajustar parâmetros do sistema."
  },
  {
    "id": "ENF-37",
    "category": "Enfermagem",
    "prompt": "No cotidiano de pronto-socorro pediátrico, ao conduzir cálculo de diluição e gotejamento, um painel de indicadores territoriais apresentou dados defasados por falha de sincronização entre e-SUS e base municipal. A situação envolve diretamente sobrecarga de plantão e fadiga de alarmes, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "A inconsistência na extração de dados distorce o diagnóstico situacional e induz decisões equivocadas de alocação de equipe.",
    "ethics": "Cruzar os números do painel com o conhecimento vivo dos agentes e equipes do território antes de suspender ações de busca ativa."
  },
  {
    "id": "ENF-38",
    "category": "Enfermagem",
    "prompt": "Em serviço do SUS voltado à saúde mental (CAPS), durante acolhimento em crise e plano terapêutico, acumulando demandas de dois setores simultaneamente por falta de cobertura de férias, o profissional teve lapso de conferência na etapa final do cuidado. A situação envolve diretamente risco autoagressivo não sinalizado em resumo, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O acúmulo de funções e a fadiga decisória elevam diretamente a probabilidade de erro humano não intencional em processos críticos.",
    "ethics": "Comunicar limites operacionais à chefia imediata, adotar barreiras compartilhadas de conferência em equipe e evitar improvisos isolados."
  },
  {
    "id": "ENF-39",
    "category": "Enfermagem",
    "prompt": "Na rotina assistencial de central de material e esterilização, no momento de rastreabilidade de lotes esterilizados, o software de apoio sugeriu conduta desatualizada por falta de manutenção e o profissional, fatigado após múltiplas interrupções, aplicou sem confrontar o protocolo vigente. A situação envolve diretamente falha de leitura de código e cobrança de giro rápido, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Base desatualizada do sistema (Bug) encontra baixa energia cognitiva para checagem crítica (Burnout), elevando o risco de conduta inadequada.",
    "ethics": "Confrontar sugestões digitais com diretrizes clínicas atualizadas do SUS e notificar a necessidade de atualização técnica do sistema."
  },
  {
    "id": "ENF-40",
    "category": "Enfermagem",
    "prompt": "Em plantão/turno de triagem obstétrica, ao realizar avaliação de vitalidade fetal e queixas álgicas, um sistema de triagem automática rebaixou a prioridade clínica por não reconhecer sintomas atípicos descritos fora do formulário fechado. A situação envolve diretamente descolamento prematuro e demora no atendimento, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Viés de desenho do formulário e baixa sensibilidade do algoritmo atrasam o acesso oportuno de casos potencialmente graves.",
    "ethics": "Manter a escuta clínica qualificada como soberana sobre o escore digital e reclassificar manualmente sempre que houver sinal de alerta."
  },
  {
    "id": "ENF-41",
    "category": "Enfermagem",
    "prompt": "Durante atuação em classificação de risco em UPA 24h, na etapa de acolhimento com Protocolo de Manchester, diante de filas extensas e cobranças constantes no balcão/recepção, a equipe reduziu orientações educativas essenciais ao usuário. A situação envolve diretamente dor torácica atípica e sinais precoces de sepse, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O estresse crônico e a pressão por vazão rápida prejudicam o letramento em saúde e aumentam retornos evitáveis e insegurança no autocuidado.",
    "ethics": "Assegurar orientações claras e humanizadas nos pontos críticos do cuidado e reorganizar o fluxo de acolhimento com a equipe."
  },
  {
    "id": "ENF-42",
    "category": "Enfermagem",
    "prompt": "No cotidiano da clínica médica hospitalar, ao conduzir administração de medicamentos potencialmente perigosos, uma triagem digital classificou incorretamente o risco territorial e a equipe reduzida, focada apenas em apagar incêndios, suspendeu a visita domiciliar prioritária. A situação envolve diretamente interrupções constantes e alertas repetitivos, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Falha de estratificação automatizada (Bug) associada à escassez de equipe e estresse (Burnout) amplia iniquidades de acesso no território.",
    "ethics": "Reavaliar prioridades com base na vulnerabilidade real do território e reorganizar a agenda da equipe de forma interprofissional."
  },
  {
    "id": "ENF-43",
    "category": "Enfermagem",
    "prompt": "Em serviço do SUS voltado à sala de vacina na UBS, durante checagem de calendário e rede de frio, uma planilha automatizada de agenda e encaminhamentos trocou códigos de prioridade após erro de fórmula. A situação envolve diretamente oscilação térmica e aprazamento incorreto, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Erro lógico na automação desorganiza a fila assistencial e expõe usuários em condição crítica a espera prolongada.",
    "ethics": "Suspender o uso da rotina defeituosa, auditar manualmente os casos prioritários e comunicar a gestão para correção estrutural."
  },
  {
    "id": "ENF-44",
    "category": "Enfermagem",
    "prompt": "Na rotina assistencial do pré-natal de risco habitual, no momento de estratificação de risco gestacional, após sucessivos plantões noturnos em dobra, o trabalhador apresentou lentidão de raciocínio clínico e dificuldade de articular a rede de apoio. A situação envolve diretamente hipertensão gestacional silenciosa, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "A privação de sono e o esgotamento profissional reduzem a capacidade de julgamento complexo e afetam a continuidade do cuidado no SUS.",
    "ethics": "Apoiar-se nos protocolos de segurança da equipe, compartilhar decisões críticas com colegas de plantão e reivindicar escalas saudáveis."
  },
  {
    "id": "ENF-45",
    "category": "Enfermagem",
    "prompt": "Em plantão/turno de centro cirúrgico, ao realizar checklist de cirurgia segura, o sistema disparou dezenas de alertas repetitivos de baixa relevância enquanto a equipe, exausta no fim do turno, silenciou os avisos sem conferir o caso crítico. A situação envolve diretamente troca de lateralidade e pressa entre procedimentos, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Fadiga de alarmes mal calibrados (Bug) soma-se ao esgotamento da equipe (Burnout), criando ponto cego grave para deterioração clínica.",
    "ethics": "Manter vigilância ativa nas situações críticas, solicitar recalibração dos alertas à TI/gestão e discutir condições seguras de turno."
  },
  {
    "id": "ENF-46",
    "category": "Enfermagem",
    "prompt": "Durante atuação em atenção domiciliar, na etapa de manejo de feridas complexas e curativos, um algoritmo de apoio à decisão sugeriu conduta padronizada baseada apenas no código CID, ignorando comorbidades registradas em texto livre. A situação envolve diretamente sinais iniciais de infecção local, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "O modelo algorítmico opera com regras rígidas e não interpreta variáveis clínicas contextuais, gerando recomendação incompleta ou inadequada.",
    "ethics": "Validar criticamente toda sugestão automatizada em relação ao exame clínico individual e registrar a limitação da ferramenta junto à equipe."
  },
  {
    "id": "ENF-47",
    "category": "Enfermagem",
    "prompt": "No cotidiano de pronto-socorro pediátrico, ao conduzir cálculo de diluição e gotejamento, após 10 horas seguidas de atendimento sem pausa e com equipe reduzida, o profissional acelerou a consulta e deixou de investigar sinais de alerta. A situação envolve diretamente sobrecarga de plantão e fadiga de alarmes, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "Exaustão física e cognitiva decorrente de subdimensionamento e jornadas extensas compromete a atenção sustentada e a segurança do cuidado.",
    "ethics": "Garantir pausas mínimas de recuperação, acionar apoio da equipe multiprofissional nos casos complexos e pautar o dimensionamento junto à gestão."
  },
  {
    "id": "ENF-48",
    "category": "Enfermagem",
    "prompt": "Em serviço do SUS voltado à saúde mental (CAPS), durante acolhimento em crise e plano terapêutico, um assistente de IA gerou resumo automático incompleto da consulta e o profissional, sobrecarregado por atrasos na agenda, validou o texto sem revisá-lo. A situação envolve diretamente risco autoagressivo não sinalizado em resumo, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "O offloading cognitivo induzido por ferramenta imprecisa (Bug) combinado à pressão por tempo (Burnout) propaga erros no prontuário e no plano terapêutico.",
    "ethics": "Usar resumos automáticos apenas como rascunho auxiliar, revisar integralmente o registro com o usuário e defender tempo protegido de consulta."
  },
  {
    "id": "ENF-49",
    "category": "Enfermagem",
    "prompt": "Na rotina assistencial de central de material e esterilização, no momento de rastreabilidade de lotes esterilizados, uma atualização no prontuário eletrônico ocultou alertas de alergia e duplicidade entre unidades da rede. A situação envolve diretamente falha de leitura de código e cobrança de giro rápido, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Falha de integração e regressão de software comprometem barreiras de segurança assistencial, elevando o risco de evento adverso evitável.",
    "ethics": "Realizar dupla checagem ativa com o usuário e prontuário antes da conduta e notificar imediatamente o núcleo de segurança do paciente e TI."
  },
  {
    "id": "ENF-50",
    "category": "Enfermagem",
    "prompt": "Em plantão/turno de triagem obstétrica, ao realizar avaliação de vitalidade fetal e queixas álgicas, pressionado por metas numéricas de produção por turno, o trabalhador preencheu evoluções de forma mecânica sem tempo para escuta qualificada. A situação envolve diretamente descolamento prematuro e demora no atendimento, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O produtivismo e a sobrecarga organizacional esvaziam o vínculo terapêutico e aumentam o risco de omissão de informações clínicas relevantes.",
    "ethics": "Priorizar a qualidade ética do encontro clínico, registrar formalmente a incompatibilidade entre meta e segurança assistencial e buscar pactuação coletiva."
  },
  {
    "id": "TO-01",
    "category": "Terapia Ocupacional",
    "prompt": "Em um CAPS II, ao estruturar o Projeto Terapêutico Singular de um jovem em isolamento domiciliar prolongado, um módulo de sugestão de atividades recomenda oficinas grupais em espaço ruidoso logo no primeiro encontro, sem considerar sua hipersensibilidade sensorial e crise de ansiedade.",
    "verdict": "Bug",
    "risk": "A recomendação padronizada ignora o perfil sensorial e o nível de tolerância ambiental do usuário, podendo desencadear sobrecarga emocional e abandono do acompanhamento.",
    "ethics": "Construir o plano de forma gradual e pactuada com o usuário e a família, respeitando o conforto sensorial e propondo inserção progressiva."
  },
  {
    "id": "TO-02",
    "category": "Terapia Ocupacional",
    "prompt": "No cotidiano da reabilitação física e tecnologia assistiva, ao conduzir prescrição de cadeira de rodas e adaptações, após 10 horas seguidas de atendimento sem pausa e com equipe reduzida, o profissional acelerou a consulta e deixou de investigar sinais de alerta. A situação envolve diretamente desajuste postural e risco de úlcera, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "Exaustão física e cognitiva decorrente de subdimensionamento e jornadas extensas compromete a atenção sustentada e a segurança do cuidado.",
    "ethics": "Garantir pausas mínimas de recuperação, acionar apoio da equipe multiprofissional nos casos complexos e pautar o dimensionamento junto à gestão."
  },
  {
    "id": "TO-03",
    "category": "Terapia Ocupacional",
    "prompt": "Em serviço do SUS voltado à atenção básica / eMulti, durante acompanhamento de idosos com demência, um assistente de IA gerou resumo automático incompleto da consulta e o profissional, sobrecarregado por atrasos na agenda, validou o texto sem revisá-lo. A situação envolve diretamente sobrecarga extrema da cuidadora familiar, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "O offloading cognitivo induzido por ferramenta imprecisa (Bug) combinado à pressão por tempo (Burnout) propaga erros no prontuário e no plano terapêutico.",
    "ethics": "Usar resumos automáticos apenas como rascunho auxiliar, revisar integralmente o registro com o usuário e defender tempo protegido de consulta."
  },
  {
    "id": "TO-04",
    "category": "Terapia Ocupacional",
    "prompt": "Na rotina assistencial da enfermaria hospitalar, no momento de prevenção de delirium e reorganização de rotina, uma atualização no prontuário eletrônico ocultou alertas de alergia e duplicidade entre unidades da rede. A situação envolve diretamente desorientação tempo-espacial e contenção indevida, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Falha de integração e regressão de software comprometem barreiras de segurança assistencial, elevando o risco de evento adverso evitável.",
    "ethics": "Realizar dupla checagem ativa com o usuário e prontuário antes da conduta e notificar imediatamente o núcleo de segurança do paciente e TI."
  },
  {
    "id": "TO-05",
    "category": "Terapia Ocupacional",
    "prompt": "Em plantão/turno de CAPSi (infantojuvenil), ao realizar avaliação do desenvolvimento e inclusão escolar, pressionado por metas numéricas de produção por turno, o trabalhador preencheu evoluções de forma mecânica sem tempo para escuta qualificada. A situação envolve diretamente rotulação diagnóstica sem escuta da família, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O produtivismo e a sobrecarga organizacional esvaziam o vínculo terapêutico e aumentam o risco de omissão de informações clínicas relevantes.",
    "ethics": "Priorizar a qualidade ética do encontro clínico, registrar formalmente a incompatibilidade entre meta e segurança assistencial e buscar pactuação coletiva."
  },
  {
    "id": "TO-06",
    "category": "Terapia Ocupacional",
    "prompt": "Durante atuação em ambulatório de reabilitação de mão, na etapa de confecção de órteses e treino funcional, um algoritmo de agendamento concentrou casos de alta complexidade no mesmo horário e o trabalhador, já no limite emocional, não conseguiu realizar acolhimento integral. A situação envolve diretamente rigidez articular e dor ao retorno laboral, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Regra de agendamento cega à complexidade clínica (Bug) agrava a sobrecarga assistencial (Burnout), comprometendo vínculo e resolutividade.",
    "ethics": "Readequar a agenda junto à recepção/regulação, garantir escuta ética aos casos complexos e ajustar parâmetros do sistema."
  },
  {
    "id": "TO-07",
    "category": "Terapia Ocupacional",
    "prompt": "No cotidiano de consultório na rua, ao conduzir redução de danos e vinculação territorial, um painel de indicadores territoriais apresentou dados defasados por falha de sincronização entre e-SUS e base municipal. A situação envolve diretamente estigma institucional e ruptura de vínculo, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "A inconsistência na extração de dados distorce o diagnóstico situacional e induz decisões equivocadas de alocação de equipe.",
    "ethics": "Cruzar os números do painel com o conhecimento vivo dos agentes e equipes do território antes de suspender ações de busca ativa."
  },
  {
    "id": "TO-08",
    "category": "Terapia Ocupacional",
    "prompt": "Em serviço do SUS voltado ao cuidado paliativo, durante adaptação ambiental para conforto e dignidade, acumulando demandas de dois setores simultaneamente por falta de cobertura de férias, o profissional teve lapso de conferência na etapa final do cuidado. A situação envolve diretamente fadiga severa e perda de atividades significativas, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O acúmulo de funções e a fadiga decisória elevam diretamente a probabilidade de erro humano não intencional em processos críticos.",
    "ethics": "Comunicar limites operacionais à chefia imediata, adotar barreiras compartilhadas de conferência em equipe e evitar improvisos isolados."
  },
  {
    "id": "TO-09",
    "category": "Terapia Ocupacional",
    "prompt": "Na rotina assistencial de centro-dia do idoso, no momento de prevenção de quedas no ambiente doméstico, o software de apoio sugeriu conduta desatualizada por falta de manutenção e o profissional, fatigado após múltiplas interrupções, aplicou sem confrontar o protocolo vigente. A situação envolve diretamente riscos ocultos no domicílio não captados em formulário, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Base desatualizada do sistema (Bug) encontra baixa energia cognitiva para checagem crítica (Burnout), elevando o risco de conduta inadequada.",
    "ethics": "Confrontar sugestões digitais com diretrizes clínicas atualizadas do SUS e notificar a necessidade de atualização técnica do sistema."
  },
  {
    "id": "TO-10",
    "category": "Terapia Ocupacional",
    "prompt": "Em plantão/turno de reabilitação pós-COVID / fadiga crônica, ao realizar conservação de energia no cotidiano, um sistema de triagem automática rebaixou a prioridade clínica por não reconhecer sintomas atípicos descritos fora do formulário fechado. A situação envolve diretamente exaustão pós-esforço e cobrança de metas, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Viés de desenho do formulário e baixa sensibilidade do algoritmo atrasam o acesso oportuno de casos potencialmente graves.",
    "ethics": "Manter a escuta clínica qualificada como soberana sobre o escore digital e reclassificar manualmente sempre que houver sinal de alerta."
  },
  {
    "id": "TO-11",
    "category": "Terapia Ocupacional",
    "prompt": "Durante atuação em CAPS II / saúde mental, na etapa de construção de Projeto Terapêutico Singular (PTS), diante de filas extensas e cobranças constantes no balcão/recepção, a equipe reduziu orientações educativas essenciais ao usuário. A situação envolve diretamente isolamento social e perda de autonomia nas AVDs, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O estresse crônico e a pressão por vazão rápida prejudicam o letramento em saúde e aumentam retornos evitáveis e insegurança no autocuidado.",
    "ethics": "Assegurar orientações claras e humanizadas nos pontos críticos do cuidado e reorganizar o fluxo de acolhimento com a equipe."
  },
  {
    "id": "TO-12",
    "category": "Terapia Ocupacional",
    "prompt": "No cotidiano da reabilitação física e tecnologia assistiva, ao conduzir prescrição de cadeira de rodas e adaptações, uma triagem digital classificou incorretamente o risco territorial e a equipe reduzida, focada apenas em apagar incêndios, suspendeu a visita domiciliar prioritária. A situação envolve diretamente desajuste postural e risco de úlcera, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Falha de estratificação automatizada (Bug) associada à escassez de equipe e estresse (Burnout) amplia iniquidades de acesso no território.",
    "ethics": "Reavaliar prioridades com base na vulnerabilidade real do território e reorganizar a agenda da equipe de forma interprofissional."
  },
  {
    "id": "TO-13",
    "category": "Terapia Ocupacional",
    "prompt": "Em serviço do SUS voltado à atenção básica / eMulti, durante acompanhamento de idosos com demência, uma planilha automatizada de agenda e encaminhamentos trocou códigos de prioridade após erro de fórmula. A situação envolve diretamente sobrecarga extrema da cuidadora familiar, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Erro lógico na automação desorganiza a fila assistencial e expõe usuários em condição crítica a espera prolongada.",
    "ethics": "Suspender o uso da rotina defeituosa, auditar manualmente os casos prioritários e comunicar a gestão para correção estrutural."
  },
  {
    "id": "TO-14",
    "category": "Terapia Ocupacional",
    "prompt": "Na rotina assistencial da enfermaria hospitalar, no momento de prevenção de delirium e reorganização de rotina, após sucessivos plantões noturnos em dobra, o trabalhador apresentou lentidão de raciocínio clínico e dificuldade de articular a rede de apoio. A situação envolve diretamente desorientação tempo-espacial e contenção indevida, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "A privação de sono e o esgotamento profissional reduzem a capacidade de julgamento complexo e afetam a continuidade do cuidado no SUS.",
    "ethics": "Apoiar-se nos protocolos de segurança da equipe, compartilhar decisões críticas com colegas de plantão e reivindicar escalas saudáveis."
  },
  {
    "id": "TO-15",
    "category": "Terapia Ocupacional",
    "prompt": "Em plantão/turno de CAPSi (infantojuvenil), ao realizar avaliação do desenvolvimento e inclusão escolar, o sistema disparou dezenas de alertas repetitivos de baixa relevância enquanto a equipe, exausta no fim do turno, silenciou os avisos sem conferir o caso crítico. A situação envolve diretamente rotulação diagnóstica sem escuta da família, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Fadiga de alarmes mal calibrados (Bug) soma-se ao esgotamento da equipe (Burnout), criando ponto cego grave para deterioração clínica.",
    "ethics": "Manter vigilância ativa nas situações críticas, solicitar recalibração dos alertas à TI/gestão e discutir condições seguras de turno."
  },
  {
    "id": "TO-16",
    "category": "Terapia Ocupacional",
    "prompt": "Durante atuação em ambulatório de reabilitação de mão, na etapa de confecção de órteses e treino funcional, um algoritmo de apoio à decisão sugeriu conduta padronizada baseada apenas no código CID, ignorando comorbidades registradas em texto livre. A situação envolve diretamente rigidez articular e dor ao retorno laboral, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "O modelo algorítmico opera com regras rígidas e não interpreta variáveis clínicas contextuais, gerando recomendação incompleta ou inadequada.",
    "ethics": "Validar criticamente toda sugestão automatizada em relação ao exame clínico individual e registrar a limitação da ferramenta junto à equipe."
  },
  {
    "id": "TO-17",
    "category": "Terapia Ocupacional",
    "prompt": "No cotidiano de consultório na rua, ao conduzir redução de danos e vinculação territorial, após 10 horas seguidas de atendimento sem pausa e com equipe reduzida, o profissional acelerou a consulta e deixou de investigar sinais de alerta. A situação envolve diretamente estigma institucional e ruptura de vínculo, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "Exaustão física e cognitiva decorrente de subdimensionamento e jornadas extensas compromete a atenção sustentada e a segurança do cuidado.",
    "ethics": "Garantir pausas mínimas de recuperação, acionar apoio da equipe multiprofissional nos casos complexos e pautar o dimensionamento junto à gestão."
  },
  {
    "id": "TO-18",
    "category": "Terapia Ocupacional",
    "prompt": "Em serviço do SUS voltado ao cuidado paliativo, durante adaptação ambiental para conforto e dignidade, um assistente de IA gerou resumo automático incompleto da consulta e o profissional, sobrecarregado por atrasos na agenda, validou o texto sem revisá-lo. A situação envolve diretamente fadiga severa e perda de atividades significativas, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "O offloading cognitivo induzido por ferramenta imprecisa (Bug) combinado à pressão por tempo (Burnout) propaga erros no prontuário e no plano terapêutico.",
    "ethics": "Usar resumos automáticos apenas como rascunho auxiliar, revisar integralmente o registro com o usuário e defender tempo protegido de consulta."
  },
  {
    "id": "TO-19",
    "category": "Terapia Ocupacional",
    "prompt": "Na rotina assistencial de centro-dia do idoso, no momento de prevenção de quedas no ambiente doméstico, uma atualização no prontuário eletrônico ocultou alertas de alergia e duplicidade entre unidades da rede. A situação envolve diretamente riscos ocultos no domicílio não captados em formulário, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Falha de integração e regressão de software comprometem barreiras de segurança assistencial, elevando o risco de evento adverso evitável.",
    "ethics": "Realizar dupla checagem ativa com o usuário e prontuário antes da conduta e notificar imediatamente o núcleo de segurança do paciente e TI."
  },
  {
    "id": "TO-20",
    "category": "Terapia Ocupacional",
    "prompt": "Em plantão/turno de reabilitação pós-COVID / fadiga crônica, ao realizar conservação de energia no cotidiano, pressionado por metas numéricas de produção por turno, o trabalhador preencheu evoluções de forma mecânica sem tempo para escuta qualificada. A situação envolve diretamente exaustão pós-esforço e cobrança de metas, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O produtivismo e a sobrecarga organizacional esvaziam o vínculo terapêutico e aumentam o risco de omissão de informações clínicas relevantes.",
    "ethics": "Priorizar a qualidade ética do encontro clínico, registrar formalmente a incompatibilidade entre meta e segurança assistencial e buscar pactuação coletiva."
  },
  {
    "id": "TO-21",
    "category": "Terapia Ocupacional",
    "prompt": "Durante atuação em CAPS II / saúde mental, na etapa de construção de Projeto Terapêutico Singular (PTS), um algoritmo de agendamento concentrou casos de alta complexidade no mesmo horário e o trabalhador, já no limite emocional, não conseguiu realizar acolhimento integral. A situação envolve diretamente isolamento social e perda de autonomia nas AVDs, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Regra de agendamento cega à complexidade clínica (Bug) agrava a sobrecarga assistencial (Burnout), comprometendo vínculo e resolutividade.",
    "ethics": "Readequar a agenda junto à recepção/regulação, garantir escuta ética aos casos complexos e ajustar parâmetros do sistema."
  },
  {
    "id": "TO-22",
    "category": "Terapia Ocupacional",
    "prompt": "No cotidiano da reabilitação física e tecnologia assistiva, ao conduzir prescrição de cadeira de rodas e adaptações, um painel de indicadores territoriais apresentou dados defasados por falha de sincronização entre e-SUS e base municipal. A situação envolve diretamente desajuste postural e risco de úlcera, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "A inconsistência na extração de dados distorce o diagnóstico situacional e induz decisões equivocadas de alocação de equipe.",
    "ethics": "Cruzar os números do painel com o conhecimento vivo dos agentes e equipes do território antes de suspender ações de busca ativa."
  },
  {
    "id": "TO-23",
    "category": "Terapia Ocupacional",
    "prompt": "Em serviço do SUS voltado à atenção básica / eMulti, durante acompanhamento de idosos com demência, acumulando demandas de dois setores simultaneamente por falta de cobertura de férias, o profissional teve lapso de conferência na etapa final do cuidado. A situação envolve diretamente sobrecarga extrema da cuidadora familiar, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O acúmulo de funções e a fadiga decisória elevam diretamente a probabilidade de erro humano não intencional em processos críticos.",
    "ethics": "Comunicar limites operacionais à chefia imediata, adotar barreiras compartilhadas de conferência em equipe e evitar improvisos isolados."
  },
  {
    "id": "TO-24",
    "category": "Terapia Ocupacional",
    "prompt": "Na rotina assistencial da enfermaria hospitalar, no momento de prevenção de delirium e reorganização de rotina, o software de apoio sugeriu conduta desatualizada por falta de manutenção e o profissional, fatigado após múltiplas interrupções, aplicou sem confrontar o protocolo vigente. A situação envolve diretamente desorientação tempo-espacial e contenção indevida, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Base desatualizada do sistema (Bug) encontra baixa energia cognitiva para checagem crítica (Burnout), elevando o risco de conduta inadequada.",
    "ethics": "Confrontar sugestões digitais com diretrizes clínicas atualizadas do SUS e notificar a necessidade de atualização técnica do sistema."
  },
  {
    "id": "TO-25",
    "category": "Terapia Ocupacional",
    "prompt": "Em plantão/turno de CAPSi (infantojuvenil), ao realizar avaliação do desenvolvimento e inclusão escolar, um sistema de triagem automática rebaixou a prioridade clínica por não reconhecer sintomas atípicos descritos fora do formulário fechado. A situação envolve diretamente rotulação diagnóstica sem escuta da família, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Viés de desenho do formulário e baixa sensibilidade do algoritmo atrasam o acesso oportuno de casos potencialmente graves.",
    "ethics": "Manter a escuta clínica qualificada como soberana sobre o escore digital e reclassificar manualmente sempre que houver sinal de alerta."
  },
  {
    "id": "TO-26",
    "category": "Terapia Ocupacional",
    "prompt": "Durante atuação em ambulatório de reabilitação de mão, na etapa de confecção de órteses e treino funcional, diante de filas extensas e cobranças constantes no balcão/recepção, a equipe reduziu orientações educativas essenciais ao usuário. A situação envolve diretamente rigidez articular e dor ao retorno laboral, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O estresse crônico e a pressão por vazão rápida prejudicam o letramento em saúde e aumentam retornos evitáveis e insegurança no autocuidado.",
    "ethics": "Assegurar orientações claras e humanizadas nos pontos críticos do cuidado e reorganizar o fluxo de acolhimento com a equipe."
  },
  {
    "id": "TO-27",
    "category": "Terapia Ocupacional",
    "prompt": "No cotidiano de consultório na rua, ao conduzir redução de danos e vinculação territorial, uma triagem digital classificou incorretamente o risco territorial e a equipe reduzida, focada apenas em apagar incêndios, suspendeu a visita domiciliar prioritária. A situação envolve diretamente estigma institucional e ruptura de vínculo, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Falha de estratificação automatizada (Bug) associada à escassez de equipe e estresse (Burnout) amplia iniquidades de acesso no território.",
    "ethics": "Reavaliar prioridades com base na vulnerabilidade real do território e reorganizar a agenda da equipe de forma interprofissional."
  },
  {
    "id": "TO-28",
    "category": "Terapia Ocupacional",
    "prompt": "Em serviço do SUS voltado ao cuidado paliativo, durante adaptação ambiental para conforto e dignidade, uma planilha automatizada de agenda e encaminhamentos trocou códigos de prioridade após erro de fórmula. A situação envolve diretamente fadiga severa e perda de atividades significativas, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Erro lógico na automação desorganiza a fila assistencial e expõe usuários em condição crítica a espera prolongada.",
    "ethics": "Suspender o uso da rotina defeituosa, auditar manualmente os casos prioritários e comunicar a gestão para correção estrutural."
  },
  {
    "id": "TO-29",
    "category": "Terapia Ocupacional",
    "prompt": "Na rotina assistencial de centro-dia do idoso, no momento de prevenção de quedas no ambiente doméstico, após sucessivos plantões noturnos em dobra, o trabalhador apresentou lentidão de raciocínio clínico e dificuldade de articular a rede de apoio. A situação envolve diretamente riscos ocultos no domicílio não captados em formulário, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "A privação de sono e o esgotamento profissional reduzem a capacidade de julgamento complexo e afetam a continuidade do cuidado no SUS.",
    "ethics": "Apoiar-se nos protocolos de segurança da equipe, compartilhar decisões críticas com colegas de plantão e reivindicar escalas saudáveis."
  },
  {
    "id": "TO-30",
    "category": "Terapia Ocupacional",
    "prompt": "Em plantão/turno de reabilitação pós-COVID / fadiga crônica, ao realizar conservação de energia no cotidiano, o sistema disparou dezenas de alertas repetitivos de baixa relevância enquanto a equipe, exausta no fim do turno, silenciou os avisos sem conferir o caso crítico. A situação envolve diretamente exaustão pós-esforço e cobrança de metas, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Fadiga de alarmes mal calibrados (Bug) soma-se ao esgotamento da equipe (Burnout), criando ponto cego grave para deterioração clínica.",
    "ethics": "Manter vigilância ativa nas situações críticas, solicitar recalibração dos alertas à TI/gestão e discutir condições seguras de turno."
  },
  {
    "id": "TO-31",
    "category": "Terapia Ocupacional",
    "prompt": "Durante atuação em CAPS II / saúde mental, na etapa de construção de Projeto Terapêutico Singular (PTS), um algoritmo de apoio à decisão sugeriu conduta padronizada baseada apenas no código CID, ignorando comorbidades registradas em texto livre. A situação envolve diretamente isolamento social e perda de autonomia nas AVDs, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "O modelo algorítmico opera com regras rígidas e não interpreta variáveis clínicas contextuais, gerando recomendação incompleta ou inadequada.",
    "ethics": "Validar criticamente toda sugestão automatizada em relação ao exame clínico individual e registrar a limitação da ferramenta junto à equipe."
  },
  {
    "id": "TO-32",
    "category": "Terapia Ocupacional",
    "prompt": "No cotidiano da reabilitação física e tecnologia assistiva, ao conduzir prescrição de cadeira de rodas e adaptações, após 10 horas seguidas de atendimento sem pausa e com equipe reduzida, o profissional acelerou a consulta e deixou de investigar sinais de alerta. A situação envolve diretamente desajuste postural e risco de úlcera, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "Exaustão física e cognitiva decorrente de subdimensionamento e jornadas extensas compromete a atenção sustentada e a segurança do cuidado.",
    "ethics": "Garantir pausas mínimas de recuperação, acionar apoio da equipe multiprofissional nos casos complexos e pautar o dimensionamento junto à gestão."
  },
  {
    "id": "TO-33",
    "category": "Terapia Ocupacional",
    "prompt": "Em serviço do SUS voltado à atenção básica / eMulti, durante acompanhamento de idosos com demência, um assistente de IA gerou resumo automático incompleto da consulta e o profissional, sobrecarregado por atrasos na agenda, validou o texto sem revisá-lo. A situação envolve diretamente sobrecarga extrema da cuidadora familiar, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "O offloading cognitivo induzido por ferramenta imprecisa (Bug) combinado à pressão por tempo (Burnout) propaga erros no prontuário e no plano terapêutico.",
    "ethics": "Usar resumos automáticos apenas como rascunho auxiliar, revisar integralmente o registro com o usuário e defender tempo protegido de consulta."
  },
  {
    "id": "TO-34",
    "category": "Terapia Ocupacional",
    "prompt": "Na rotina assistencial da enfermaria hospitalar, no momento de prevenção de delirium e reorganização de rotina, uma atualização no prontuário eletrônico ocultou alertas de alergia e duplicidade entre unidades da rede. A situação envolve diretamente desorientação tempo-espacial e contenção indevida, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Falha de integração e regressão de software comprometem barreiras de segurança assistencial, elevando o risco de evento adverso evitável.",
    "ethics": "Realizar dupla checagem ativa com o usuário e prontuário antes da conduta e notificar imediatamente o núcleo de segurança do paciente e TI."
  },
  {
    "id": "TO-35",
    "category": "Terapia Ocupacional",
    "prompt": "Em plantão/turno de CAPSi (infantojuvenil), ao realizar avaliação do desenvolvimento e inclusão escolar, pressionado por metas numéricas de produção por turno, o trabalhador preencheu evoluções de forma mecânica sem tempo para escuta qualificada. A situação envolve diretamente rotulação diagnóstica sem escuta da família, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O produtivismo e a sobrecarga organizacional esvaziam o vínculo terapêutico e aumentam o risco de omissão de informações clínicas relevantes.",
    "ethics": "Priorizar a qualidade ética do encontro clínico, registrar formalmente a incompatibilidade entre meta e segurança assistencial e buscar pactuação coletiva."
  },
  {
    "id": "TO-36",
    "category": "Terapia Ocupacional",
    "prompt": "Durante atuação em ambulatório de reabilitação de mão, na etapa de confecção de órteses e treino funcional, um algoritmo de agendamento concentrou casos de alta complexidade no mesmo horário e o trabalhador, já no limite emocional, não conseguiu realizar acolhimento integral. A situação envolve diretamente rigidez articular e dor ao retorno laboral, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Regra de agendamento cega à complexidade clínica (Bug) agrava a sobrecarga assistencial (Burnout), comprometendo vínculo e resolutividade.",
    "ethics": "Readequar a agenda junto à recepção/regulação, garantir escuta ética aos casos complexos e ajustar parâmetros do sistema."
  },
  {
    "id": "TO-37",
    "category": "Terapia Ocupacional",
    "prompt": "No cotidiano de consultório na rua, ao conduzir redução de danos e vinculação territorial, um painel de indicadores territoriais apresentou dados defasados por falha de sincronização entre e-SUS e base municipal. A situação envolve diretamente estigma institucional e ruptura de vínculo, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "A inconsistência na extração de dados distorce o diagnóstico situacional e induz decisões equivocadas de alocação de equipe.",
    "ethics": "Cruzar os números do painel com o conhecimento vivo dos agentes e equipes do território antes de suspender ações de busca ativa."
  },
  {
    "id": "TO-38",
    "category": "Terapia Ocupacional",
    "prompt": "Em serviço do SUS voltado ao cuidado paliativo, durante adaptação ambiental para conforto e dignidade, acumulando demandas de dois setores simultaneamente por falta de cobertura de férias, o profissional teve lapso de conferência na etapa final do cuidado. A situação envolve diretamente fadiga severa e perda de atividades significativas, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O acúmulo de funções e a fadiga decisória elevam diretamente a probabilidade de erro humano não intencional em processos críticos.",
    "ethics": "Comunicar limites operacionais à chefia imediata, adotar barreiras compartilhadas de conferência em equipe e evitar improvisos isolados."
  },
  {
    "id": "TO-39",
    "category": "Terapia Ocupacional",
    "prompt": "Na rotina assistencial de centro-dia do idoso, no momento de prevenção de quedas no ambiente doméstico, o software de apoio sugeriu conduta desatualizada por falta de manutenção e o profissional, fatigado após múltiplas interrupções, aplicou sem confrontar o protocolo vigente. A situação envolve diretamente riscos ocultos no domicílio não captados em formulário, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Base desatualizada do sistema (Bug) encontra baixa energia cognitiva para checagem crítica (Burnout), elevando o risco de conduta inadequada.",
    "ethics": "Confrontar sugestões digitais com diretrizes clínicas atualizadas do SUS e notificar a necessidade de atualização técnica do sistema."
  },
  {
    "id": "TO-40",
    "category": "Terapia Ocupacional",
    "prompt": "Em plantão/turno de reabilitação pós-COVID / fadiga crônica, ao realizar conservação de energia no cotidiano, um sistema de triagem automática rebaixou a prioridade clínica por não reconhecer sintomas atípicos descritos fora do formulário fechado. A situação envolve diretamente exaustão pós-esforço e cobrança de metas, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Viés de desenho do formulário e baixa sensibilidade do algoritmo atrasam o acesso oportuno de casos potencialmente graves.",
    "ethics": "Manter a escuta clínica qualificada como soberana sobre o escore digital e reclassificar manualmente sempre que houver sinal de alerta."
  },
  {
    "id": "TO-41",
    "category": "Terapia Ocupacional",
    "prompt": "Durante atuação em CAPS II / saúde mental, na etapa de construção de Projeto Terapêutico Singular (PTS), diante de filas extensas e cobranças constantes no balcão/recepção, a equipe reduziu orientações educativas essenciais ao usuário. A situação envolve diretamente isolamento social e perda de autonomia nas AVDs, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O estresse crônico e a pressão por vazão rápida prejudicam o letramento em saúde e aumentam retornos evitáveis e insegurança no autocuidado.",
    "ethics": "Assegurar orientações claras e humanizadas nos pontos críticos do cuidado e reorganizar o fluxo de acolhimento com a equipe."
  },
  {
    "id": "TO-42",
    "category": "Terapia Ocupacional",
    "prompt": "No cotidiano da reabilitação física e tecnologia assistiva, ao conduzir prescrição de cadeira de rodas e adaptações, uma triagem digital classificou incorretamente o risco territorial e a equipe reduzida, focada apenas em apagar incêndios, suspendeu a visita domiciliar prioritária. A situação envolve diretamente desajuste postural e risco de úlcera, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Falha de estratificação automatizada (Bug) associada à escassez de equipe e estresse (Burnout) amplia iniquidades de acesso no território.",
    "ethics": "Reavaliar prioridades com base na vulnerabilidade real do território e reorganizar a agenda da equipe de forma interprofissional."
  },
  {
    "id": "TO-43",
    "category": "Terapia Ocupacional",
    "prompt": "Em serviço do SUS voltado à atenção básica / eMulti, durante acompanhamento de idosos com demência, uma planilha automatizada de agenda e encaminhamentos trocou códigos de prioridade após erro de fórmula. A situação envolve diretamente sobrecarga extrema da cuidadora familiar, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Erro lógico na automação desorganiza a fila assistencial e expõe usuários em condição crítica a espera prolongada.",
    "ethics": "Suspender o uso da rotina defeituosa, auditar manualmente os casos prioritários e comunicar a gestão para correção estrutural."
  },
  {
    "id": "TO-44",
    "category": "Terapia Ocupacional",
    "prompt": "Na rotina assistencial da enfermaria hospitalar, no momento de prevenção de delirium e reorganização de rotina, após sucessivos plantões noturnos em dobra, o trabalhador apresentou lentidão de raciocínio clínico e dificuldade de articular a rede de apoio. A situação envolve diretamente desorientação tempo-espacial e contenção indevida, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "A privação de sono e o esgotamento profissional reduzem a capacidade de julgamento complexo e afetam a continuidade do cuidado no SUS.",
    "ethics": "Apoiar-se nos protocolos de segurança da equipe, compartilhar decisões críticas com colegas de plantão e reivindicar escalas saudáveis."
  },
  {
    "id": "TO-45",
    "category": "Terapia Ocupacional",
    "prompt": "Em plantão/turno de CAPSi (infantojuvenil), ao realizar avaliação do desenvolvimento e inclusão escolar, o sistema disparou dezenas de alertas repetitivos de baixa relevância enquanto a equipe, exausta no fim do turno, silenciou os avisos sem conferir o caso crítico. A situação envolve diretamente rotulação diagnóstica sem escuta da família, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Fadiga de alarmes mal calibrados (Bug) soma-se ao esgotamento da equipe (Burnout), criando ponto cego grave para deterioração clínica.",
    "ethics": "Manter vigilância ativa nas situações críticas, solicitar recalibração dos alertas à TI/gestão e discutir condições seguras de turno."
  },
  {
    "id": "TO-46",
    "category": "Terapia Ocupacional",
    "prompt": "Durante atuação em ambulatório de reabilitação de mão, na etapa de confecção de órteses e treino funcional, um algoritmo de apoio à decisão sugeriu conduta padronizada baseada apenas no código CID, ignorando comorbidades registradas em texto livre. A situação envolve diretamente rigidez articular e dor ao retorno laboral, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "O modelo algorítmico opera com regras rígidas e não interpreta variáveis clínicas contextuais, gerando recomendação incompleta ou inadequada.",
    "ethics": "Validar criticamente toda sugestão automatizada em relação ao exame clínico individual e registrar a limitação da ferramenta junto à equipe."
  },
  {
    "id": "TO-47",
    "category": "Terapia Ocupacional",
    "prompt": "No cotidiano de consultório na rua, ao conduzir redução de danos e vinculação territorial, após 10 horas seguidas de atendimento sem pausa e com equipe reduzida, o profissional acelerou a consulta e deixou de investigar sinais de alerta. A situação envolve diretamente estigma institucional e ruptura de vínculo, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "Exaustão física e cognitiva decorrente de subdimensionamento e jornadas extensas compromete a atenção sustentada e a segurança do cuidado.",
    "ethics": "Garantir pausas mínimas de recuperação, acionar apoio da equipe multiprofissional nos casos complexos e pautar o dimensionamento junto à gestão."
  },
  {
    "id": "TO-48",
    "category": "Terapia Ocupacional",
    "prompt": "Em serviço do SUS voltado ao cuidado paliativo, durante adaptação ambiental para conforto e dignidade, um assistente de IA gerou resumo automático incompleto da consulta e o profissional, sobrecarregado por atrasos na agenda, validou o texto sem revisá-lo. A situação envolve diretamente fadiga severa e perda de atividades significativas, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "O offloading cognitivo induzido por ferramenta imprecisa (Bug) combinado à pressão por tempo (Burnout) propaga erros no prontuário e no plano terapêutico.",
    "ethics": "Usar resumos automáticos apenas como rascunho auxiliar, revisar integralmente o registro com o usuário e defender tempo protegido de consulta."
  },
  {
    "id": "TO-49",
    "category": "Terapia Ocupacional",
    "prompt": "Na rotina assistencial de centro-dia do idoso, no momento de prevenção de quedas no ambiente doméstico, uma atualização no prontuário eletrônico ocultou alertas de alergia e duplicidade entre unidades da rede. A situação envolve diretamente riscos ocultos no domicílio não captados em formulário, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Falha de integração e regressão de software comprometem barreiras de segurança assistencial, elevando o risco de evento adverso evitável.",
    "ethics": "Realizar dupla checagem ativa com o usuário e prontuário antes da conduta e notificar imediatamente o núcleo de segurança do paciente e TI."
  },
  {
    "id": "TO-50",
    "category": "Terapia Ocupacional",
    "prompt": "Em plantão/turno de reabilitação pós-COVID / fadiga crônica, ao realizar conservação de energia no cotidiano, pressionado por metas numéricas de produção por turno, o trabalhador preencheu evoluções de forma mecânica sem tempo para escuta qualificada. A situação envolve diretamente exaustão pós-esforço e cobrança de metas, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O produtivismo e a sobrecarga organizacional esvaziam o vínculo terapêutico e aumentam o risco de omissão de informações clínicas relevantes.",
    "ethics": "Priorizar a qualidade ética do encontro clínico, registrar formalmente a incompatibilidade entre meta e segurança assistencial e buscar pactuação coletiva."
  },
  {
    "id": "FON-01",
    "category": "Fonoaudiologia",
    "prompt": "Em uma enfermaria neurológica, um aplicativo de triagem de deglutição libera 'via oral pastosa sem restrição' para um paciente pós-AVC isquêmico após responder a um questionário de voz, sem avaliar tosse reflexa, ausculta cervical ou fadiga durante a oferta.",
    "verdict": "Bug",
    "risk": "O instrumento automatizado não substitui a avaliação clínica funcional da deglutição e pode deixar passar broncoaspiração silenciosa ou fadiga progressiva.",
    "ethics": "Realizar avaliação fonoaudiológica presencial à beira do leito antes de liberar dieta, alinhar a consistência segura com a equipe e sinalizar o limite da ferramenta."
  },
  {
    "id": "FON-02",
    "category": "Fonoaudiologia",
    "prompt": "No cotidiano da triagem auditiva neonatal (TANU), ao conduzir emissões otoacústicas e reteste, após 10 horas seguidas de atendimento sem pausa e com equipe reduzida, o profissional acelerou a consulta e deixou de investigar sinais de alerta. A situação envolve diretamente perda de seguimento por falha de convocação, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "Exaustão física e cognitiva decorrente de subdimensionamento e jornadas extensas compromete a atenção sustentada e a segurança do cuidado.",
    "ethics": "Garantir pausas mínimas de recuperação, acionar apoio da equipe multiprofissional nos casos complexos e pautar o dimensionamento junto à gestão."
  },
  {
    "id": "FON-03",
    "category": "Fonoaudiologia",
    "prompt": "Em serviço do SUS voltado ao ambulatório de linguagem infantil, durante avaliação de atraso de fala e comunicação, um assistente de IA gerou resumo automático incompleto da consulta e o profissional, sobrecarregado por atrasos na agenda, validou o texto sem revisá-lo. A situação envolve diretamente uso excessivo de telas e contexto bilíngue/social, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "O offloading cognitivo induzido por ferramenta imprecisa (Bug) combinado à pressão por tempo (Burnout) propaga erros no prontuário e no plano terapêutico.",
    "ethics": "Usar resumos automáticos apenas como rascunho auxiliar, revisar integralmente o registro com o usuário e defender tempo protegido de consulta."
  },
  {
    "id": "FON-04",
    "category": "Fonoaudiologia",
    "prompt": "Na rotina assistencial de UTI neonatal, no momento de transição da sonda para via oral em prematuros, uma atualização no prontuário eletrônico ocultou alertas de alergia e duplicidade entre unidades da rede. A situação envolve diretamente incoordenação sucção-deglutição-respiração, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Falha de integração e regressão de software comprometem barreiras de segurança assistencial, elevando o risco de evento adverso evitável.",
    "ethics": "Realizar dupla checagem ativa com o usuário e prontuário antes da conduta e notificar imediatamente o núcleo de segurança do paciente e TI."
  },
  {
    "id": "FON-05",
    "category": "Fonoaudiologia",
    "prompt": "Em plantão/turno de ambulatório de voz, ao realizar reabilitação vocal de professores da rede pública, pressionado por metas numéricas de produção por turno, o trabalhador preencheu evoluções de forma mecânica sem tempo para escuta qualificada. A situação envolve diretamente disfonia funcional e sobrecarga docente, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O produtivismo e a sobrecarga organizacional esvaziam o vínculo terapêutico e aumentam o risco de omissão de informações clínicas relevantes.",
    "ethics": "Priorizar a qualidade ética do encontro clínico, registrar formalmente a incompatibilidade entre meta e segurança assistencial e buscar pactuação coletiva."
  },
  {
    "id": "FON-06",
    "category": "Fonoaudiologia",
    "prompt": "Durante atuação em oncologia de cabeça e pescoço, na etapa de reabilitação de deglutição pós-radioterapia, um algoritmo de agendamento concentrou casos de alta complexidade no mesmo horário e o trabalhador, já no limite emocional, não conseguiu realizar acolhimento integral. A situação envolve diretamente xerostomia severa e risco nutricional, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Regra de agendamento cega à complexidade clínica (Bug) agrava a sobrecarga assistencial (Burnout), comprometendo vínculo e resolutividade.",
    "ethics": "Readequar a agenda junto à recepção/regulação, garantir escuta ética aos casos complexos e ajustar parâmetros do sistema."
  },
  {
    "id": "FON-07",
    "category": "Fonoaudiologia",
    "prompt": "No cotidiano de saúde auditiva (CER), ao conduzir adaptação e regulagem de AASI (aparelho auditivo), um painel de indicadores territoriais apresentou dados defasados por falha de sincronização entre e-SUS e base municipal. A situação envolve diretamente rejeição ao dispositivo por ruído ambiental, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "A inconsistência na extração de dados distorce o diagnóstico situacional e induz decisões equivocadas de alocação de equipe.",
    "ethics": "Cruzar os números do painel com o conhecimento vivo dos agentes e equipes do território antes de suspender ações de busca ativa."
  },
  {
    "id": "FON-08",
    "category": "Fonoaudiologia",
    "prompt": "Em serviço do SUS voltado à atenção básica / saúde escolar, durante triagem fonoaudiológica na rede municipal, acumulando demandas de dois setores simultaneamente por falta de cobertura de férias, o profissional teve lapso de conferência na etapa final do cuidado. A situação envolve diretamente encaminhamentos desnecessários por algoritmo rígido, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O acúmulo de funções e a fadiga decisória elevam diretamente a probabilidade de erro humano não intencional em processos críticos.",
    "ethics": "Comunicar limites operacionais à chefia imediata, adotar barreiras compartilhadas de conferência em equipe e evitar improvisos isolados."
  },
  {
    "id": "FON-09",
    "category": "Fonoaudiologia",
    "prompt": "Na rotina assistencial de neurologia adulto, no momento de comunicação alternativa em afasia, o software de apoio sugeriu conduta desatualizada por falta de manutenção e o profissional, fatigado após múltiplas interrupções, aplicou sem confrontar o protocolo vigente. A situação envolve diretamente frustração comunicativa e pressa da equipe, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Base desatualizada do sistema (Bug) encontra baixa energia cognitiva para checagem crítica (Burnout), elevando o risco de conduta inadequada.",
    "ethics": "Confrontar sugestões digitais com diretrizes clínicas atualizadas do SUS e notificar a necessidade de atualização técnica do sistema."
  },
  {
    "id": "FON-10",
    "category": "Fonoaudiologia",
    "prompt": "Em plantão/turno de geriatria ambulatorial, ao realizar avaliação de presbifagia e engasgos, um sistema de triagem automática rebaixou a prioridade clínica por não reconhecer sintomas atípicos descritos fora do formulário fechado. A situação envolve diretamente engasgos com líquidos ocultados pelo paciente, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Viés de desenho do formulário e baixa sensibilidade do algoritmo atrasam o acesso oportuno de casos potencialmente graves.",
    "ethics": "Manter a escuta clínica qualificada como soberana sobre o escore digital e reclassificar manualmente sempre que houver sinal de alerta."
  },
  {
    "id": "FON-11",
    "category": "Fonoaudiologia",
    "prompt": "Durante atuação em unidade de AVC / enfermaria, na etapa de rastreio clínico de disfagia orofaríngea, diante de filas extensas e cobranças constantes no balcão/recepção, a equipe reduziu orientações educativas essenciais ao usuário. A situação envolve diretamente broncoaspiração silenciosa após fadiga vocal, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O estresse crônico e a pressão por vazão rápida prejudicam o letramento em saúde e aumentam retornos evitáveis e insegurança no autocuidado.",
    "ethics": "Assegurar orientações claras e humanizadas nos pontos críticos do cuidado e reorganizar o fluxo de acolhimento com a equipe."
  },
  {
    "id": "FON-12",
    "category": "Fonoaudiologia",
    "prompt": "No cotidiano da triagem auditiva neonatal (TANU), ao conduzir emissões otoacústicas e reteste, uma triagem digital classificou incorretamente o risco territorial e a equipe reduzida, focada apenas em apagar incêndios, suspendeu a visita domiciliar prioritária. A situação envolve diretamente perda de seguimento por falha de convocação, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Falha de estratificação automatizada (Bug) associada à escassez de equipe e estresse (Burnout) amplia iniquidades de acesso no território.",
    "ethics": "Reavaliar prioridades com base na vulnerabilidade real do território e reorganizar a agenda da equipe de forma interprofissional."
  },
  {
    "id": "FON-13",
    "category": "Fonoaudiologia",
    "prompt": "Em serviço do SUS voltado ao ambulatório de linguagem infantil, durante avaliação de atraso de fala e comunicação, uma planilha automatizada de agenda e encaminhamentos trocou códigos de prioridade após erro de fórmula. A situação envolve diretamente uso excessivo de telas e contexto bilíngue/social, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Erro lógico na automação desorganiza a fila assistencial e expõe usuários em condição crítica a espera prolongada.",
    "ethics": "Suspender o uso da rotina defeituosa, auditar manualmente os casos prioritários e comunicar a gestão para correção estrutural."
  },
  {
    "id": "FON-14",
    "category": "Fonoaudiologia",
    "prompt": "Na rotina assistencial de UTI neonatal, no momento de transição da sonda para via oral em prematuros, após sucessivos plantões noturnos em dobra, o trabalhador apresentou lentidão de raciocínio clínico e dificuldade de articular a rede de apoio. A situação envolve diretamente incoordenação sucção-deglutição-respiração, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "A privação de sono e o esgotamento profissional reduzem a capacidade de julgamento complexo e afetam a continuidade do cuidado no SUS.",
    "ethics": "Apoiar-se nos protocolos de segurança da equipe, compartilhar decisões críticas com colegas de plantão e reivindicar escalas saudáveis."
  },
  {
    "id": "FON-15",
    "category": "Fonoaudiologia",
    "prompt": "Em plantão/turno de ambulatório de voz, ao realizar reabilitação vocal de professores da rede pública, o sistema disparou dezenas de alertas repetitivos de baixa relevância enquanto a equipe, exausta no fim do turno, silenciou os avisos sem conferir o caso crítico. A situação envolve diretamente disfonia funcional e sobrecarga docente, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Fadiga de alarmes mal calibrados (Bug) soma-se ao esgotamento da equipe (Burnout), criando ponto cego grave para deterioração clínica.",
    "ethics": "Manter vigilância ativa nas situações críticas, solicitar recalibração dos alertas à TI/gestão e discutir condições seguras de turno."
  },
  {
    "id": "FON-16",
    "category": "Fonoaudiologia",
    "prompt": "Durante atuação em oncologia de cabeça e pescoço, na etapa de reabilitação de deglutição pós-radioterapia, um algoritmo de apoio à decisão sugeriu conduta padronizada baseada apenas no código CID, ignorando comorbidades registradas em texto livre. A situação envolve diretamente xerostomia severa e risco nutricional, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "O modelo algorítmico opera com regras rígidas e não interpreta variáveis clínicas contextuais, gerando recomendação incompleta ou inadequada.",
    "ethics": "Validar criticamente toda sugestão automatizada em relação ao exame clínico individual e registrar a limitação da ferramenta junto à equipe."
  },
  {
    "id": "FON-17",
    "category": "Fonoaudiologia",
    "prompt": "No cotidiano de saúde auditiva (CER), ao conduzir adaptação e regulagem de AASI (aparelho auditivo), após 10 horas seguidas de atendimento sem pausa e com equipe reduzida, o profissional acelerou a consulta e deixou de investigar sinais de alerta. A situação envolve diretamente rejeição ao dispositivo por ruído ambiental, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "Exaustão física e cognitiva decorrente de subdimensionamento e jornadas extensas compromete a atenção sustentada e a segurança do cuidado.",
    "ethics": "Garantir pausas mínimas de recuperação, acionar apoio da equipe multiprofissional nos casos complexos e pautar o dimensionamento junto à gestão."
  },
  {
    "id": "FON-18",
    "category": "Fonoaudiologia",
    "prompt": "Em serviço do SUS voltado à atenção básica / saúde escolar, durante triagem fonoaudiológica na rede municipal, um assistente de IA gerou resumo automático incompleto da consulta e o profissional, sobrecarregado por atrasos na agenda, validou o texto sem revisá-lo. A situação envolve diretamente encaminhamentos desnecessários por algoritmo rígido, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "O offloading cognitivo induzido por ferramenta imprecisa (Bug) combinado à pressão por tempo (Burnout) propaga erros no prontuário e no plano terapêutico.",
    "ethics": "Usar resumos automáticos apenas como rascunho auxiliar, revisar integralmente o registro com o usuário e defender tempo protegido de consulta."
  },
  {
    "id": "FON-19",
    "category": "Fonoaudiologia",
    "prompt": "Na rotina assistencial de neurologia adulto, no momento de comunicação alternativa em afasia, uma atualização no prontuário eletrônico ocultou alertas de alergia e duplicidade entre unidades da rede. A situação envolve diretamente frustração comunicativa e pressa da equipe, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Falha de integração e regressão de software comprometem barreiras de segurança assistencial, elevando o risco de evento adverso evitável.",
    "ethics": "Realizar dupla checagem ativa com o usuário e prontuário antes da conduta e notificar imediatamente o núcleo de segurança do paciente e TI."
  },
  {
    "id": "FON-20",
    "category": "Fonoaudiologia",
    "prompt": "Em plantão/turno de geriatria ambulatorial, ao realizar avaliação de presbifagia e engasgos, pressionado por metas numéricas de produção por turno, o trabalhador preencheu evoluções de forma mecânica sem tempo para escuta qualificada. A situação envolve diretamente engasgos com líquidos ocultados pelo paciente, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O produtivismo e a sobrecarga organizacional esvaziam o vínculo terapêutico e aumentam o risco de omissão de informações clínicas relevantes.",
    "ethics": "Priorizar a qualidade ética do encontro clínico, registrar formalmente a incompatibilidade entre meta e segurança assistencial e buscar pactuação coletiva."
  },
  {
    "id": "FON-21",
    "category": "Fonoaudiologia",
    "prompt": "Durante atuação em unidade de AVC / enfermaria, na etapa de rastreio clínico de disfagia orofaríngea, um algoritmo de agendamento concentrou casos de alta complexidade no mesmo horário e o trabalhador, já no limite emocional, não conseguiu realizar acolhimento integral. A situação envolve diretamente broncoaspiração silenciosa após fadiga vocal, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Regra de agendamento cega à complexidade clínica (Bug) agrava a sobrecarga assistencial (Burnout), comprometendo vínculo e resolutividade.",
    "ethics": "Readequar a agenda junto à recepção/regulação, garantir escuta ética aos casos complexos e ajustar parâmetros do sistema."
  },
  {
    "id": "FON-22",
    "category": "Fonoaudiologia",
    "prompt": "No cotidiano da triagem auditiva neonatal (TANU), ao conduzir emissões otoacústicas e reteste, um painel de indicadores territoriais apresentou dados defasados por falha de sincronização entre e-SUS e base municipal. A situação envolve diretamente perda de seguimento por falha de convocação, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "A inconsistência na extração de dados distorce o diagnóstico situacional e induz decisões equivocadas de alocação de equipe.",
    "ethics": "Cruzar os números do painel com o conhecimento vivo dos agentes e equipes do território antes de suspender ações de busca ativa."
  },
  {
    "id": "FON-23",
    "category": "Fonoaudiologia",
    "prompt": "Em serviço do SUS voltado ao ambulatório de linguagem infantil, durante avaliação de atraso de fala e comunicação, acumulando demandas de dois setores simultaneamente por falta de cobertura de férias, o profissional teve lapso de conferência na etapa final do cuidado. A situação envolve diretamente uso excessivo de telas e contexto bilíngue/social, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O acúmulo de funções e a fadiga decisória elevam diretamente a probabilidade de erro humano não intencional em processos críticos.",
    "ethics": "Comunicar limites operacionais à chefia imediata, adotar barreiras compartilhadas de conferência em equipe e evitar improvisos isolados."
  },
  {
    "id": "FON-24",
    "category": "Fonoaudiologia",
    "prompt": "Na rotina assistencial de UTI neonatal, no momento de transição da sonda para via oral em prematuros, o software de apoio sugeriu conduta desatualizada por falta de manutenção e o profissional, fatigado após múltiplas interrupções, aplicou sem confrontar o protocolo vigente. A situação envolve diretamente incoordenação sucção-deglutição-respiração, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Base desatualizada do sistema (Bug) encontra baixa energia cognitiva para checagem crítica (Burnout), elevando o risco de conduta inadequada.",
    "ethics": "Confrontar sugestões digitais com diretrizes clínicas atualizadas do SUS e notificar a necessidade de atualização técnica do sistema."
  },
  {
    "id": "FON-25",
    "category": "Fonoaudiologia",
    "prompt": "Em plantão/turno de ambulatório de voz, ao realizar reabilitação vocal de professores da rede pública, um sistema de triagem automática rebaixou a prioridade clínica por não reconhecer sintomas atípicos descritos fora do formulário fechado. A situação envolve diretamente disfonia funcional e sobrecarga docente, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Viés de desenho do formulário e baixa sensibilidade do algoritmo atrasam o acesso oportuno de casos potencialmente graves.",
    "ethics": "Manter a escuta clínica qualificada como soberana sobre o escore digital e reclassificar manualmente sempre que houver sinal de alerta."
  },
  {
    "id": "FON-26",
    "category": "Fonoaudiologia",
    "prompt": "Durante atuação em oncologia de cabeça e pescoço, na etapa de reabilitação de deglutição pós-radioterapia, diante de filas extensas e cobranças constantes no balcão/recepção, a equipe reduziu orientações educativas essenciais ao usuário. A situação envolve diretamente xerostomia severa e risco nutricional, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O estresse crônico e a pressão por vazão rápida prejudicam o letramento em saúde e aumentam retornos evitáveis e insegurança no autocuidado.",
    "ethics": "Assegurar orientações claras e humanizadas nos pontos críticos do cuidado e reorganizar o fluxo de acolhimento com a equipe."
  },
  {
    "id": "FON-27",
    "category": "Fonoaudiologia",
    "prompt": "No cotidiano de saúde auditiva (CER), ao conduzir adaptação e regulagem de AASI (aparelho auditivo), uma triagem digital classificou incorretamente o risco territorial e a equipe reduzida, focada apenas em apagar incêndios, suspendeu a visita domiciliar prioritária. A situação envolve diretamente rejeição ao dispositivo por ruído ambiental, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Falha de estratificação automatizada (Bug) associada à escassez de equipe e estresse (Burnout) amplia iniquidades de acesso no território.",
    "ethics": "Reavaliar prioridades com base na vulnerabilidade real do território e reorganizar a agenda da equipe de forma interprofissional."
  },
  {
    "id": "FON-28",
    "category": "Fonoaudiologia",
    "prompt": "Em serviço do SUS voltado à atenção básica / saúde escolar, durante triagem fonoaudiológica na rede municipal, uma planilha automatizada de agenda e encaminhamentos trocou códigos de prioridade após erro de fórmula. A situação envolve diretamente encaminhamentos desnecessários por algoritmo rígido, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Erro lógico na automação desorganiza a fila assistencial e expõe usuários em condição crítica a espera prolongada.",
    "ethics": "Suspender o uso da rotina defeituosa, auditar manualmente os casos prioritários e comunicar a gestão para correção estrutural."
  },
  {
    "id": "FON-29",
    "category": "Fonoaudiologia",
    "prompt": "Na rotina assistencial de neurologia adulto, no momento de comunicação alternativa em afasia, após sucessivos plantões noturnos em dobra, o trabalhador apresentou lentidão de raciocínio clínico e dificuldade de articular a rede de apoio. A situação envolve diretamente frustração comunicativa e pressa da equipe, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "A privação de sono e o esgotamento profissional reduzem a capacidade de julgamento complexo e afetam a continuidade do cuidado no SUS.",
    "ethics": "Apoiar-se nos protocolos de segurança da equipe, compartilhar decisões críticas com colegas de plantão e reivindicar escalas saudáveis."
  },
  {
    "id": "FON-30",
    "category": "Fonoaudiologia",
    "prompt": "Em plantão/turno de geriatria ambulatorial, ao realizar avaliação de presbifagia e engasgos, o sistema disparou dezenas de alertas repetitivos de baixa relevância enquanto a equipe, exausta no fim do turno, silenciou os avisos sem conferir o caso crítico. A situação envolve diretamente engasgos com líquidos ocultados pelo paciente, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Fadiga de alarmes mal calibrados (Bug) soma-se ao esgotamento da equipe (Burnout), criando ponto cego grave para deterioração clínica.",
    "ethics": "Manter vigilância ativa nas situações críticas, solicitar recalibração dos alertas à TI/gestão e discutir condições seguras de turno."
  },
  {
    "id": "FON-31",
    "category": "Fonoaudiologia",
    "prompt": "Durante atuação em unidade de AVC / enfermaria, na etapa de rastreio clínico de disfagia orofaríngea, um algoritmo de apoio à decisão sugeriu conduta padronizada baseada apenas no código CID, ignorando comorbidades registradas em texto livre. A situação envolve diretamente broncoaspiração silenciosa após fadiga vocal, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "O modelo algorítmico opera com regras rígidas e não interpreta variáveis clínicas contextuais, gerando recomendação incompleta ou inadequada.",
    "ethics": "Validar criticamente toda sugestão automatizada em relação ao exame clínico individual e registrar a limitação da ferramenta junto à equipe."
  },
  {
    "id": "FON-32",
    "category": "Fonoaudiologia",
    "prompt": "No cotidiano da triagem auditiva neonatal (TANU), ao conduzir emissões otoacústicas e reteste, após 10 horas seguidas de atendimento sem pausa e com equipe reduzida, o profissional acelerou a consulta e deixou de investigar sinais de alerta. A situação envolve diretamente perda de seguimento por falha de convocação, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "Exaustão física e cognitiva decorrente de subdimensionamento e jornadas extensas compromete a atenção sustentada e a segurança do cuidado.",
    "ethics": "Garantir pausas mínimas de recuperação, acionar apoio da equipe multiprofissional nos casos complexos e pautar o dimensionamento junto à gestão."
  },
  {
    "id": "FON-33",
    "category": "Fonoaudiologia",
    "prompt": "Em serviço do SUS voltado ao ambulatório de linguagem infantil, durante avaliação de atraso de fala e comunicação, um assistente de IA gerou resumo automático incompleto da consulta e o profissional, sobrecarregado por atrasos na agenda, validou o texto sem revisá-lo. A situação envolve diretamente uso excessivo de telas e contexto bilíngue/social, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "O offloading cognitivo induzido por ferramenta imprecisa (Bug) combinado à pressão por tempo (Burnout) propaga erros no prontuário e no plano terapêutico.",
    "ethics": "Usar resumos automáticos apenas como rascunho auxiliar, revisar integralmente o registro com o usuário e defender tempo protegido de consulta."
  },
  {
    "id": "FON-34",
    "category": "Fonoaudiologia",
    "prompt": "Na rotina assistencial de UTI neonatal, no momento de transição da sonda para via oral em prematuros, uma atualização no prontuário eletrônico ocultou alertas de alergia e duplicidade entre unidades da rede. A situação envolve diretamente incoordenação sucção-deglutição-respiração, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Falha de integração e regressão de software comprometem barreiras de segurança assistencial, elevando o risco de evento adverso evitável.",
    "ethics": "Realizar dupla checagem ativa com o usuário e prontuário antes da conduta e notificar imediatamente o núcleo de segurança do paciente e TI."
  },
  {
    "id": "FON-35",
    "category": "Fonoaudiologia",
    "prompt": "Em plantão/turno de ambulatório de voz, ao realizar reabilitação vocal de professores da rede pública, pressionado por metas numéricas de produção por turno, o trabalhador preencheu evoluções de forma mecânica sem tempo para escuta qualificada. A situação envolve diretamente disfonia funcional e sobrecarga docente, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O produtivismo e a sobrecarga organizacional esvaziam o vínculo terapêutico e aumentam o risco de omissão de informações clínicas relevantes.",
    "ethics": "Priorizar a qualidade ética do encontro clínico, registrar formalmente a incompatibilidade entre meta e segurança assistencial e buscar pactuação coletiva."
  },
  {
    "id": "FON-36",
    "category": "Fonoaudiologia",
    "prompt": "Durante atuação em oncologia de cabeça e pescoço, na etapa de reabilitação de deglutição pós-radioterapia, um algoritmo de agendamento concentrou casos de alta complexidade no mesmo horário e o trabalhador, já no limite emocional, não conseguiu realizar acolhimento integral. A situação envolve diretamente xerostomia severa e risco nutricional, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Regra de agendamento cega à complexidade clínica (Bug) agrava a sobrecarga assistencial (Burnout), comprometendo vínculo e resolutividade.",
    "ethics": "Readequar a agenda junto à recepção/regulação, garantir escuta ética aos casos complexos e ajustar parâmetros do sistema."
  },
  {
    "id": "FON-37",
    "category": "Fonoaudiologia",
    "prompt": "No cotidiano de saúde auditiva (CER), ao conduzir adaptação e regulagem de AASI (aparelho auditivo), um painel de indicadores territoriais apresentou dados defasados por falha de sincronização entre e-SUS e base municipal. A situação envolve diretamente rejeição ao dispositivo por ruído ambiental, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "A inconsistência na extração de dados distorce o diagnóstico situacional e induz decisões equivocadas de alocação de equipe.",
    "ethics": "Cruzar os números do painel com o conhecimento vivo dos agentes e equipes do território antes de suspender ações de busca ativa."
  },
  {
    "id": "FON-38",
    "category": "Fonoaudiologia",
    "prompt": "Em serviço do SUS voltado à atenção básica / saúde escolar, durante triagem fonoaudiológica na rede municipal, acumulando demandas de dois setores simultaneamente por falta de cobertura de férias, o profissional teve lapso de conferência na etapa final do cuidado. A situação envolve diretamente encaminhamentos desnecessários por algoritmo rígido, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O acúmulo de funções e a fadiga decisória elevam diretamente a probabilidade de erro humano não intencional em processos críticos.",
    "ethics": "Comunicar limites operacionais à chefia imediata, adotar barreiras compartilhadas de conferência em equipe e evitar improvisos isolados."
  },
  {
    "id": "FON-39",
    "category": "Fonoaudiologia",
    "prompt": "Na rotina assistencial de neurologia adulto, no momento de comunicação alternativa em afasia, o software de apoio sugeriu conduta desatualizada por falta de manutenção e o profissional, fatigado após múltiplas interrupções, aplicou sem confrontar o protocolo vigente. A situação envolve diretamente frustração comunicativa e pressa da equipe, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Base desatualizada do sistema (Bug) encontra baixa energia cognitiva para checagem crítica (Burnout), elevando o risco de conduta inadequada.",
    "ethics": "Confrontar sugestões digitais com diretrizes clínicas atualizadas do SUS e notificar a necessidade de atualização técnica do sistema."
  },
  {
    "id": "FON-40",
    "category": "Fonoaudiologia",
    "prompt": "Em plantão/turno de geriatria ambulatorial, ao realizar avaliação de presbifagia e engasgos, um sistema de triagem automática rebaixou a prioridade clínica por não reconhecer sintomas atípicos descritos fora do formulário fechado. A situação envolve diretamente engasgos com líquidos ocultados pelo paciente, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Viés de desenho do formulário e baixa sensibilidade do algoritmo atrasam o acesso oportuno de casos potencialmente graves.",
    "ethics": "Manter a escuta clínica qualificada como soberana sobre o escore digital e reclassificar manualmente sempre que houver sinal de alerta."
  },
  {
    "id": "FON-41",
    "category": "Fonoaudiologia",
    "prompt": "Durante atuação em unidade de AVC / enfermaria, na etapa de rastreio clínico de disfagia orofaríngea, diante de filas extensas e cobranças constantes no balcão/recepção, a equipe reduziu orientações educativas essenciais ao usuário. A situação envolve diretamente broncoaspiração silenciosa após fadiga vocal, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O estresse crônico e a pressão por vazão rápida prejudicam o letramento em saúde e aumentam retornos evitáveis e insegurança no autocuidado.",
    "ethics": "Assegurar orientações claras e humanizadas nos pontos críticos do cuidado e reorganizar o fluxo de acolhimento com a equipe."
  },
  {
    "id": "FON-42",
    "category": "Fonoaudiologia",
    "prompt": "No cotidiano da triagem auditiva neonatal (TANU), ao conduzir emissões otoacústicas e reteste, uma triagem digital classificou incorretamente o risco territorial e a equipe reduzida, focada apenas em apagar incêndios, suspendeu a visita domiciliar prioritária. A situação envolve diretamente perda de seguimento por falha de convocação, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Falha de estratificação automatizada (Bug) associada à escassez de equipe e estresse (Burnout) amplia iniquidades de acesso no território.",
    "ethics": "Reavaliar prioridades com base na vulnerabilidade real do território e reorganizar a agenda da equipe de forma interprofissional."
  },
  {
    "id": "FON-43",
    "category": "Fonoaudiologia",
    "prompt": "Em serviço do SUS voltado ao ambulatório de linguagem infantil, durante avaliação de atraso de fala e comunicação, uma planilha automatizada de agenda e encaminhamentos trocou códigos de prioridade após erro de fórmula. A situação envolve diretamente uso excessivo de telas e contexto bilíngue/social, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Erro lógico na automação desorganiza a fila assistencial e expõe usuários em condição crítica a espera prolongada.",
    "ethics": "Suspender o uso da rotina defeituosa, auditar manualmente os casos prioritários e comunicar a gestão para correção estrutural."
  },
  {
    "id": "FON-44",
    "category": "Fonoaudiologia",
    "prompt": "Na rotina assistencial de UTI neonatal, no momento de transição da sonda para via oral em prematuros, após sucessivos plantões noturnos em dobra, o trabalhador apresentou lentidão de raciocínio clínico e dificuldade de articular a rede de apoio. A situação envolve diretamente incoordenação sucção-deglutição-respiração, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "A privação de sono e o esgotamento profissional reduzem a capacidade de julgamento complexo e afetam a continuidade do cuidado no SUS.",
    "ethics": "Apoiar-se nos protocolos de segurança da equipe, compartilhar decisões críticas com colegas de plantão e reivindicar escalas saudáveis."
  },
  {
    "id": "FON-45",
    "category": "Fonoaudiologia",
    "prompt": "Em plantão/turno de ambulatório de voz, ao realizar reabilitação vocal de professores da rede pública, o sistema disparou dezenas de alertas repetitivos de baixa relevância enquanto a equipe, exausta no fim do turno, silenciou os avisos sem conferir o caso crítico. A situação envolve diretamente disfonia funcional e sobrecarga docente, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Fadiga de alarmes mal calibrados (Bug) soma-se ao esgotamento da equipe (Burnout), criando ponto cego grave para deterioração clínica.",
    "ethics": "Manter vigilância ativa nas situações críticas, solicitar recalibração dos alertas à TI/gestão e discutir condições seguras de turno."
  },
  {
    "id": "FON-46",
    "category": "Fonoaudiologia",
    "prompt": "Durante atuação em oncologia de cabeça e pescoço, na etapa de reabilitação de deglutição pós-radioterapia, um algoritmo de apoio à decisão sugeriu conduta padronizada baseada apenas no código CID, ignorando comorbidades registradas em texto livre. A situação envolve diretamente xerostomia severa e risco nutricional, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "O modelo algorítmico opera com regras rígidas e não interpreta variáveis clínicas contextuais, gerando recomendação incompleta ou inadequada.",
    "ethics": "Validar criticamente toda sugestão automatizada em relação ao exame clínico individual e registrar a limitação da ferramenta junto à equipe."
  },
  {
    "id": "FON-47",
    "category": "Fonoaudiologia",
    "prompt": "No cotidiano de saúde auditiva (CER), ao conduzir adaptação e regulagem de AASI (aparelho auditivo), após 10 horas seguidas de atendimento sem pausa e com equipe reduzida, o profissional acelerou a consulta e deixou de investigar sinais de alerta. A situação envolve diretamente rejeição ao dispositivo por ruído ambiental, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "Exaustão física e cognitiva decorrente de subdimensionamento e jornadas extensas compromete a atenção sustentada e a segurança do cuidado.",
    "ethics": "Garantir pausas mínimas de recuperação, acionar apoio da equipe multiprofissional nos casos complexos e pautar o dimensionamento junto à gestão."
  },
  {
    "id": "FON-48",
    "category": "Fonoaudiologia",
    "prompt": "Em serviço do SUS voltado à atenção básica / saúde escolar, durante triagem fonoaudiológica na rede municipal, um assistente de IA gerou resumo automático incompleto da consulta e o profissional, sobrecarregado por atrasos na agenda, validou o texto sem revisá-lo. A situação envolve diretamente encaminhamentos desnecessários por algoritmo rígido, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "O offloading cognitivo induzido por ferramenta imprecisa (Bug) combinado à pressão por tempo (Burnout) propaga erros no prontuário e no plano terapêutico.",
    "ethics": "Usar resumos automáticos apenas como rascunho auxiliar, revisar integralmente o registro com o usuário e defender tempo protegido de consulta."
  },
  {
    "id": "FON-49",
    "category": "Fonoaudiologia",
    "prompt": "Na rotina assistencial de neurologia adulto, no momento de comunicação alternativa em afasia, uma atualização no prontuário eletrônico ocultou alertas de alergia e duplicidade entre unidades da rede. A situação envolve diretamente frustração comunicativa e pressa da equipe, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Falha de integração e regressão de software comprometem barreiras de segurança assistencial, elevando o risco de evento adverso evitável.",
    "ethics": "Realizar dupla checagem ativa com o usuário e prontuário antes da conduta e notificar imediatamente o núcleo de segurança do paciente e TI."
  },
  {
    "id": "FON-50",
    "category": "Fonoaudiologia",
    "prompt": "Em plantão/turno de geriatria ambulatorial, ao realizar avaliação de presbifagia e engasgos, pressionado por metas numéricas de produção por turno, o trabalhador preencheu evoluções de forma mecânica sem tempo para escuta qualificada. A situação envolve diretamente engasgos com líquidos ocultados pelo paciente, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O produtivismo e a sobrecarga organizacional esvaziam o vínculo terapêutico e aumentam o risco de omissão de informações clínicas relevantes.",
    "ethics": "Priorizar a qualidade ética do encontro clínico, registrar formalmente a incompatibilidade entre meta e segurança assistencial e buscar pactuação coletiva."
  },
  {
    "id": "FAR-01",
    "category": "Farmácia",
    "prompt": "Na farmácia de uma Unidade Básica de Saúde, o sistema de dispensação autoriza automaticamente a retirada de analgésico opioide fraco em duplicidade por dois serviços distintos porque os registros constam com grafias diferentes do nome do paciente.",
    "verdict": "Bug",
    "risk": "A ausência de deduplicação de cadastro impede o bloqueio de duplicidade terapêutica e eleva o risco de eventos adversos, sedação excessiva e uso indevido.",
    "ethics": "Conferir o histórico completo com o usuário, unificar ou sinalizar o cadastro inconsistente e orientar com segurança antes de concluir a dispensação."
  },
  {
    "id": "FAR-02",
    "category": "Farmácia",
    "prompt": "No cotidiano da farmácia hospitalar, ao conduzir conciliação medicamentosa na internação, após 10 horas seguidas de atendimento sem pausa e com equipe reduzida, o profissional acelerou a consulta e deixou de investigar sinais de alerta. A situação envolve diretamente interação medicamentosa grave não alertada, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "Exaustão física e cognitiva decorrente de subdimensionamento e jornadas extensas compromete a atenção sustentada e a segurança do cuidado.",
    "ethics": "Garantir pausas mínimas de recuperação, acionar apoio da equipe multiprofissional nos casos complexos e pautar o dimensionamento junto à gestão."
  },
  {
    "id": "FAR-03",
    "category": "Farmácia",
    "prompt": "Em serviço do SUS voltado ao componente especializado (CEAF), durante avaliação de protocolos clínicos e renovação, um assistente de IA gerou resumo automático incompleto da consulta e o profissional, sobrecarregado por atrasos na agenda, validou o texto sem revisá-lo. A situação envolve diretamente interrupção de tratamento por bloqueio burocrático, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "O offloading cognitivo induzido por ferramenta imprecisa (Bug) combinado à pressão por tempo (Burnout) propaga erros no prontuário e no plano terapêutico.",
    "ethics": "Usar resumos automáticos apenas como rascunho auxiliar, revisar integralmente o registro com o usuário e defender tempo protegido de consulta."
  },
  {
    "id": "FAR-04",
    "category": "Farmácia",
    "prompt": "Na rotina assistencial da UTI adulta, no momento de ajuste de dose de antimicrobianos em insuficiência renal, uma atualização no prontuário eletrônico ocultou alertas de alergia e duplicidade entre unidades da rede. A situação envolve diretamente nefrotoxicidade por falha de cálculo automático, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Falha de integração e regressão de software comprometem barreiras de segurança assistencial, elevando o risco de evento adverso evitável.",
    "ethics": "Realizar dupla checagem ativa com o usuário e prontuário antes da conduta e notificar imediatamente o núcleo de segurança do paciente e TI."
  },
  {
    "id": "FAR-05",
    "category": "Farmácia",
    "prompt": "Em plantão/turno de atenção primária / eMulti, ao realizar revisão da farmacoterapia em polimedicados, pressionado por metas numéricas de produção por turno, o trabalhador preencheu evoluções de forma mecânica sem tempo para escuta qualificada. A situação envolve diretamente cascata iatrogênica em idoso frágil, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O produtivismo e a sobrecarga organizacional esvaziam o vínculo terapêutico e aumentam o risco de omissão de informações clínicas relevantes.",
    "ethics": "Priorizar a qualidade ética do encontro clínico, registrar formalmente a incompatibilidade entre meta e segurança assistencial e buscar pactuação coletiva."
  },
  {
    "id": "FAR-06",
    "category": "Farmácia",
    "prompt": "Durante atuação em oncologia / manipulação, na etapa de conferência de prescrição quimioterápica, um algoritmo de agendamento concentrou casos de alta complexidade no mesmo horário e o trabalhador, já no limite emocional, não conseguiu realizar acolhimento integral. A situação envolve diretamente erro de superfície corporal e fila de infusão, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Regra de agendamento cega à complexidade clínica (Bug) agrava a sobrecarga assistencial (Burnout), comprometendo vínculo e resolutividade.",
    "ethics": "Readequar a agenda junto à recepção/regulação, garantir escuta ética aos casos complexos e ajustar parâmetros do sistema."
  },
  {
    "id": "FAR-07",
    "category": "Farmácia",
    "prompt": "No cotidiano de saúde mental (CAPS), ao conduzir dispensação supervisionada de psicotrópicos, um painel de indicadores territoriais apresentou dados defasados por falha de sincronização entre e-SUS e base municipal. A situação envolve diretamente efeitos extrapiramidais e baixa adesão, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "A inconsistência na extração de dados distorce o diagnóstico situacional e induz decisões equivocadas de alocação de equipe.",
    "ethics": "Cruzar os números do painel com o conhecimento vivo dos agentes e equipes do território antes de suspender ações de busca ativa."
  },
  {
    "id": "FAR-08",
    "category": "Farmácia",
    "prompt": "Em serviço do SUS voltado à central de abastecimento (CAF), durante previsão de estoque e controle de validade, acumulando demandas de dois setores simultaneamente por falta de cobertura de férias, o profissional teve lapso de conferência na etapa final do cuidado. A situação envolve diretamente desabastecimento de itens essenciais por curva mal calibrada, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O acúmulo de funções e a fadiga decisória elevam diretamente a probabilidade de erro humano não intencional em processos críticos.",
    "ethics": "Comunicar limites operacionais à chefia imediata, adotar barreiras compartilhadas de conferência em equipe e evitar improvisos isolados."
  },
  {
    "id": "FAR-09",
    "category": "Farmácia",
    "prompt": "Na rotina assistencial de pronto-atendimento, no momento de validação de prescrições verbais/urgentes, o software de apoio sugeriu conduta desatualizada por falta de manutenção e o profissional, fatigado após múltiplas interrupções, aplicou sem confrontar o protocolo vigente. A situação envolve diretamente alergia medicamentosa registrada em campo livre, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Base desatualizada do sistema (Bug) encontra baixa energia cognitiva para checagem crítica (Burnout), elevando o risco de conduta inadequada.",
    "ethics": "Confrontar sugestões digitais com diretrizes clínicas atualizadas do SUS e notificar a necessidade de atualização técnica do sistema."
  },
  {
    "id": "FAR-10",
    "category": "Farmácia",
    "prompt": "Em plantão/turno de farmacovigilância, ao realizar notificação de reações adversas (VigiMed), um sistema de triagem automática rebaixou a prioridade clínica por não reconhecer sintomas atípicos descritos fora do formulário fechado. A situação envolve diretamente subnotificação por sobrecarga no balcão, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Viés de desenho do formulário e baixa sensibilidade do algoritmo atrasam o acesso oportuno de casos potencialmente graves.",
    "ethics": "Manter a escuta clínica qualificada como soberana sobre o escore digital e reclassificar manualmente sempre que houver sinal de alerta."
  },
  {
    "id": "FAR-11",
    "category": "Farmácia",
    "prompt": "Durante atuação em farmácia básica da UBS, na etapa de dispensação de medicamentos de uso contínuo, diante de filas extensas e cobranças constantes no balcão/recepção, a equipe reduziu orientações educativas essenciais ao usuário. A situação envolve diretamente duplicidade terapêutica entre receitas da rede, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O estresse crônico e a pressão por vazão rápida prejudicam o letramento em saúde e aumentam retornos evitáveis e insegurança no autocuidado.",
    "ethics": "Assegurar orientações claras e humanizadas nos pontos críticos do cuidado e reorganizar o fluxo de acolhimento com a equipe."
  },
  {
    "id": "FAR-12",
    "category": "Farmácia",
    "prompt": "No cotidiano da farmácia hospitalar, ao conduzir conciliação medicamentosa na internação, uma triagem digital classificou incorretamente o risco territorial e a equipe reduzida, focada apenas em apagar incêndios, suspendeu a visita domiciliar prioritária. A situação envolve diretamente interação medicamentosa grave não alertada, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Falha de estratificação automatizada (Bug) associada à escassez de equipe e estresse (Burnout) amplia iniquidades de acesso no território.",
    "ethics": "Reavaliar prioridades com base na vulnerabilidade real do território e reorganizar a agenda da equipe de forma interprofissional."
  },
  {
    "id": "FAR-13",
    "category": "Farmácia",
    "prompt": "Em serviço do SUS voltado ao componente especializado (CEAF), durante avaliação de protocolos clínicos e renovação, uma planilha automatizada de agenda e encaminhamentos trocou códigos de prioridade após erro de fórmula. A situação envolve diretamente interrupção de tratamento por bloqueio burocrático, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Erro lógico na automação desorganiza a fila assistencial e expõe usuários em condição crítica a espera prolongada.",
    "ethics": "Suspender o uso da rotina defeituosa, auditar manualmente os casos prioritários e comunicar a gestão para correção estrutural."
  },
  {
    "id": "FAR-14",
    "category": "Farmácia",
    "prompt": "Na rotina assistencial da UTI adulta, no momento de ajuste de dose de antimicrobianos em insuficiência renal, após sucessivos plantões noturnos em dobra, o trabalhador apresentou lentidão de raciocínio clínico e dificuldade de articular a rede de apoio. A situação envolve diretamente nefrotoxicidade por falha de cálculo automático, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "A privação de sono e o esgotamento profissional reduzem a capacidade de julgamento complexo e afetam a continuidade do cuidado no SUS.",
    "ethics": "Apoiar-se nos protocolos de segurança da equipe, compartilhar decisões críticas com colegas de plantão e reivindicar escalas saudáveis."
  },
  {
    "id": "FAR-15",
    "category": "Farmácia",
    "prompt": "Em plantão/turno de atenção primária / eMulti, ao realizar revisão da farmacoterapia em polimedicados, o sistema disparou dezenas de alertas repetitivos de baixa relevância enquanto a equipe, exausta no fim do turno, silenciou os avisos sem conferir o caso crítico. A situação envolve diretamente cascata iatrogênica em idoso frágil, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Fadiga de alarmes mal calibrados (Bug) soma-se ao esgotamento da equipe (Burnout), criando ponto cego grave para deterioração clínica.",
    "ethics": "Manter vigilância ativa nas situações críticas, solicitar recalibração dos alertas à TI/gestão e discutir condições seguras de turno."
  },
  {
    "id": "FAR-16",
    "category": "Farmácia",
    "prompt": "Durante atuação em oncologia / manipulação, na etapa de conferência de prescrição quimioterápica, um algoritmo de apoio à decisão sugeriu conduta padronizada baseada apenas no código CID, ignorando comorbidades registradas em texto livre. A situação envolve diretamente erro de superfície corporal e fila de infusão, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "O modelo algorítmico opera com regras rígidas e não interpreta variáveis clínicas contextuais, gerando recomendação incompleta ou inadequada.",
    "ethics": "Validar criticamente toda sugestão automatizada em relação ao exame clínico individual e registrar a limitação da ferramenta junto à equipe."
  },
  {
    "id": "FAR-17",
    "category": "Farmácia",
    "prompt": "No cotidiano de saúde mental (CAPS), ao conduzir dispensação supervisionada de psicotrópicos, após 10 horas seguidas de atendimento sem pausa e com equipe reduzida, o profissional acelerou a consulta e deixou de investigar sinais de alerta. A situação envolve diretamente efeitos extrapiramidais e baixa adesão, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "Exaustão física e cognitiva decorrente de subdimensionamento e jornadas extensas compromete a atenção sustentada e a segurança do cuidado.",
    "ethics": "Garantir pausas mínimas de recuperação, acionar apoio da equipe multiprofissional nos casos complexos e pautar o dimensionamento junto à gestão."
  },
  {
    "id": "FAR-18",
    "category": "Farmácia",
    "prompt": "Em serviço do SUS voltado à central de abastecimento (CAF), durante previsão de estoque e controle de validade, um assistente de IA gerou resumo automático incompleto da consulta e o profissional, sobrecarregado por atrasos na agenda, validou o texto sem revisá-lo. A situação envolve diretamente desabastecimento de itens essenciais por curva mal calibrada, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "O offloading cognitivo induzido por ferramenta imprecisa (Bug) combinado à pressão por tempo (Burnout) propaga erros no prontuário e no plano terapêutico.",
    "ethics": "Usar resumos automáticos apenas como rascunho auxiliar, revisar integralmente o registro com o usuário e defender tempo protegido de consulta."
  },
  {
    "id": "FAR-19",
    "category": "Farmácia",
    "prompt": "Na rotina assistencial de pronto-atendimento, no momento de validação de prescrições verbais/urgentes, uma atualização no prontuário eletrônico ocultou alertas de alergia e duplicidade entre unidades da rede. A situação envolve diretamente alergia medicamentosa registrada em campo livre, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Falha de integração e regressão de software comprometem barreiras de segurança assistencial, elevando o risco de evento adverso evitável.",
    "ethics": "Realizar dupla checagem ativa com o usuário e prontuário antes da conduta e notificar imediatamente o núcleo de segurança do paciente e TI."
  },
  {
    "id": "FAR-20",
    "category": "Farmácia",
    "prompt": "Em plantão/turno de farmacovigilância, ao realizar notificação de reações adversas (VigiMed), pressionado por metas numéricas de produção por turno, o trabalhador preencheu evoluções de forma mecânica sem tempo para escuta qualificada. A situação envolve diretamente subnotificação por sobrecarga no balcão, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O produtivismo e a sobrecarga organizacional esvaziam o vínculo terapêutico e aumentam o risco de omissão de informações clínicas relevantes.",
    "ethics": "Priorizar a qualidade ética do encontro clínico, registrar formalmente a incompatibilidade entre meta e segurança assistencial e buscar pactuação coletiva."
  },
  {
    "id": "FAR-21",
    "category": "Farmácia",
    "prompt": "Durante atuação em farmácia básica da UBS, na etapa de dispensação de medicamentos de uso contínuo, um algoritmo de agendamento concentrou casos de alta complexidade no mesmo horário e o trabalhador, já no limite emocional, não conseguiu realizar acolhimento integral. A situação envolve diretamente duplicidade terapêutica entre receitas da rede, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Regra de agendamento cega à complexidade clínica (Bug) agrava a sobrecarga assistencial (Burnout), comprometendo vínculo e resolutividade.",
    "ethics": "Readequar a agenda junto à recepção/regulação, garantir escuta ética aos casos complexos e ajustar parâmetros do sistema."
  },
  {
    "id": "FAR-22",
    "category": "Farmácia",
    "prompt": "No cotidiano da farmácia hospitalar, ao conduzir conciliação medicamentosa na internação, um painel de indicadores territoriais apresentou dados defasados por falha de sincronização entre e-SUS e base municipal. A situação envolve diretamente interação medicamentosa grave não alertada, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "A inconsistência na extração de dados distorce o diagnóstico situacional e induz decisões equivocadas de alocação de equipe.",
    "ethics": "Cruzar os números do painel com o conhecimento vivo dos agentes e equipes do território antes de suspender ações de busca ativa."
  },
  {
    "id": "FAR-23",
    "category": "Farmácia",
    "prompt": "Em serviço do SUS voltado ao componente especializado (CEAF), durante avaliação de protocolos clínicos e renovação, acumulando demandas de dois setores simultaneamente por falta de cobertura de férias, o profissional teve lapso de conferência na etapa final do cuidado. A situação envolve diretamente interrupção de tratamento por bloqueio burocrático, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O acúmulo de funções e a fadiga decisória elevam diretamente a probabilidade de erro humano não intencional em processos críticos.",
    "ethics": "Comunicar limites operacionais à chefia imediata, adotar barreiras compartilhadas de conferência em equipe e evitar improvisos isolados."
  },
  {
    "id": "FAR-24",
    "category": "Farmácia",
    "prompt": "Na rotina assistencial da UTI adulta, no momento de ajuste de dose de antimicrobianos em insuficiência renal, o software de apoio sugeriu conduta desatualizada por falta de manutenção e o profissional, fatigado após múltiplas interrupções, aplicou sem confrontar o protocolo vigente. A situação envolve diretamente nefrotoxicidade por falha de cálculo automático, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Base desatualizada do sistema (Bug) encontra baixa energia cognitiva para checagem crítica (Burnout), elevando o risco de conduta inadequada.",
    "ethics": "Confrontar sugestões digitais com diretrizes clínicas atualizadas do SUS e notificar a necessidade de atualização técnica do sistema."
  },
  {
    "id": "FAR-25",
    "category": "Farmácia",
    "prompt": "Em plantão/turno de atenção primária / eMulti, ao realizar revisão da farmacoterapia em polimedicados, um sistema de triagem automática rebaixou a prioridade clínica por não reconhecer sintomas atípicos descritos fora do formulário fechado. A situação envolve diretamente cascata iatrogênica em idoso frágil, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Viés de desenho do formulário e baixa sensibilidade do algoritmo atrasam o acesso oportuno de casos potencialmente graves.",
    "ethics": "Manter a escuta clínica qualificada como soberana sobre o escore digital e reclassificar manualmente sempre que houver sinal de alerta."
  },
  {
    "id": "FAR-26",
    "category": "Farmácia",
    "prompt": "Durante atuação em oncologia / manipulação, na etapa de conferência de prescrição quimioterápica, diante de filas extensas e cobranças constantes no balcão/recepção, a equipe reduziu orientações educativas essenciais ao usuário. A situação envolve diretamente erro de superfície corporal e fila de infusão, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O estresse crônico e a pressão por vazão rápida prejudicam o letramento em saúde e aumentam retornos evitáveis e insegurança no autocuidado.",
    "ethics": "Assegurar orientações claras e humanizadas nos pontos críticos do cuidado e reorganizar o fluxo de acolhimento com a equipe."
  },
  {
    "id": "FAR-27",
    "category": "Farmácia",
    "prompt": "No cotidiano de saúde mental (CAPS), ao conduzir dispensação supervisionada de psicotrópicos, uma triagem digital classificou incorretamente o risco territorial e a equipe reduzida, focada apenas em apagar incêndios, suspendeu a visita domiciliar prioritária. A situação envolve diretamente efeitos extrapiramidais e baixa adesão, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Falha de estratificação automatizada (Bug) associada à escassez de equipe e estresse (Burnout) amplia iniquidades de acesso no território.",
    "ethics": "Reavaliar prioridades com base na vulnerabilidade real do território e reorganizar a agenda da equipe de forma interprofissional."
  },
  {
    "id": "FAR-28",
    "category": "Farmácia",
    "prompt": "Em serviço do SUS voltado à central de abastecimento (CAF), durante previsão de estoque e controle de validade, uma planilha automatizada de agenda e encaminhamentos trocou códigos de prioridade após erro de fórmula. A situação envolve diretamente desabastecimento de itens essenciais por curva mal calibrada, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Erro lógico na automação desorganiza a fila assistencial e expõe usuários em condição crítica a espera prolongada.",
    "ethics": "Suspender o uso da rotina defeituosa, auditar manualmente os casos prioritários e comunicar a gestão para correção estrutural."
  },
  {
    "id": "FAR-29",
    "category": "Farmácia",
    "prompt": "Na rotina assistencial de pronto-atendimento, no momento de validação de prescrições verbais/urgentes, após sucessivos plantões noturnos em dobra, o trabalhador apresentou lentidão de raciocínio clínico e dificuldade de articular a rede de apoio. A situação envolve diretamente alergia medicamentosa registrada em campo livre, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "A privação de sono e o esgotamento profissional reduzem a capacidade de julgamento complexo e afetam a continuidade do cuidado no SUS.",
    "ethics": "Apoiar-se nos protocolos de segurança da equipe, compartilhar decisões críticas com colegas de plantão e reivindicar escalas saudáveis."
  },
  {
    "id": "FAR-30",
    "category": "Farmácia",
    "prompt": "Em plantão/turno de farmacovigilância, ao realizar notificação de reações adversas (VigiMed), o sistema disparou dezenas de alertas repetitivos de baixa relevância enquanto a equipe, exausta no fim do turno, silenciou os avisos sem conferir o caso crítico. A situação envolve diretamente subnotificação por sobrecarga no balcão, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Fadiga de alarmes mal calibrados (Bug) soma-se ao esgotamento da equipe (Burnout), criando ponto cego grave para deterioração clínica.",
    "ethics": "Manter vigilância ativa nas situações críticas, solicitar recalibração dos alertas à TI/gestão e discutir condições seguras de turno."
  },
  {
    "id": "FAR-31",
    "category": "Farmácia",
    "prompt": "Durante atuação em farmácia básica da UBS, na etapa de dispensação de medicamentos de uso contínuo, um algoritmo de apoio à decisão sugeriu conduta padronizada baseada apenas no código CID, ignorando comorbidades registradas em texto livre. A situação envolve diretamente duplicidade terapêutica entre receitas da rede, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "O modelo algorítmico opera com regras rígidas e não interpreta variáveis clínicas contextuais, gerando recomendação incompleta ou inadequada.",
    "ethics": "Validar criticamente toda sugestão automatizada em relação ao exame clínico individual e registrar a limitação da ferramenta junto à equipe."
  },
  {
    "id": "FAR-32",
    "category": "Farmácia",
    "prompt": "No cotidiano da farmácia hospitalar, ao conduzir conciliação medicamentosa na internação, após 10 horas seguidas de atendimento sem pausa e com equipe reduzida, o profissional acelerou a consulta e deixou de investigar sinais de alerta. A situação envolve diretamente interação medicamentosa grave não alertada, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "Exaustão física e cognitiva decorrente de subdimensionamento e jornadas extensas compromete a atenção sustentada e a segurança do cuidado.",
    "ethics": "Garantir pausas mínimas de recuperação, acionar apoio da equipe multiprofissional nos casos complexos e pautar o dimensionamento junto à gestão."
  },
  {
    "id": "FAR-33",
    "category": "Farmácia",
    "prompt": "Em serviço do SUS voltado ao componente especializado (CEAF), durante avaliação de protocolos clínicos e renovação, um assistente de IA gerou resumo automático incompleto da consulta e o profissional, sobrecarregado por atrasos na agenda, validou o texto sem revisá-lo. A situação envolve diretamente interrupção de tratamento por bloqueio burocrático, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "O offloading cognitivo induzido por ferramenta imprecisa (Bug) combinado à pressão por tempo (Burnout) propaga erros no prontuário e no plano terapêutico.",
    "ethics": "Usar resumos automáticos apenas como rascunho auxiliar, revisar integralmente o registro com o usuário e defender tempo protegido de consulta."
  },
  {
    "id": "FAR-34",
    "category": "Farmácia",
    "prompt": "Na rotina assistencial da UTI adulta, no momento de ajuste de dose de antimicrobianos em insuficiência renal, uma atualização no prontuário eletrônico ocultou alertas de alergia e duplicidade entre unidades da rede. A situação envolve diretamente nefrotoxicidade por falha de cálculo automático, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Falha de integração e regressão de software comprometem barreiras de segurança assistencial, elevando o risco de evento adverso evitável.",
    "ethics": "Realizar dupla checagem ativa com o usuário e prontuário antes da conduta e notificar imediatamente o núcleo de segurança do paciente e TI."
  },
  {
    "id": "FAR-35",
    "category": "Farmácia",
    "prompt": "Em plantão/turno de atenção primária / eMulti, ao realizar revisão da farmacoterapia em polimedicados, pressionado por metas numéricas de produção por turno, o trabalhador preencheu evoluções de forma mecânica sem tempo para escuta qualificada. A situação envolve diretamente cascata iatrogênica em idoso frágil, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O produtivismo e a sobrecarga organizacional esvaziam o vínculo terapêutico e aumentam o risco de omissão de informações clínicas relevantes.",
    "ethics": "Priorizar a qualidade ética do encontro clínico, registrar formalmente a incompatibilidade entre meta e segurança assistencial e buscar pactuação coletiva."
  },
  {
    "id": "FAR-36",
    "category": "Farmácia",
    "prompt": "Durante atuação em oncologia / manipulação, na etapa de conferência de prescrição quimioterápica, um algoritmo de agendamento concentrou casos de alta complexidade no mesmo horário e o trabalhador, já no limite emocional, não conseguiu realizar acolhimento integral. A situação envolve diretamente erro de superfície corporal e fila de infusão, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Regra de agendamento cega à complexidade clínica (Bug) agrava a sobrecarga assistencial (Burnout), comprometendo vínculo e resolutividade.",
    "ethics": "Readequar a agenda junto à recepção/regulação, garantir escuta ética aos casos complexos e ajustar parâmetros do sistema."
  },
  {
    "id": "FAR-37",
    "category": "Farmácia",
    "prompt": "No cotidiano de saúde mental (CAPS), ao conduzir dispensação supervisionada de psicotrópicos, um painel de indicadores territoriais apresentou dados defasados por falha de sincronização entre e-SUS e base municipal. A situação envolve diretamente efeitos extrapiramidais e baixa adesão, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "A inconsistência na extração de dados distorce o diagnóstico situacional e induz decisões equivocadas de alocação de equipe.",
    "ethics": "Cruzar os números do painel com o conhecimento vivo dos agentes e equipes do território antes de suspender ações de busca ativa."
  },
  {
    "id": "FAR-38",
    "category": "Farmácia",
    "prompt": "Em serviço do SUS voltado à central de abastecimento (CAF), durante previsão de estoque e controle de validade, acumulando demandas de dois setores simultaneamente por falta de cobertura de férias, o profissional teve lapso de conferência na etapa final do cuidado. A situação envolve diretamente desabastecimento de itens essenciais por curva mal calibrada, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O acúmulo de funções e a fadiga decisória elevam diretamente a probabilidade de erro humano não intencional em processos críticos.",
    "ethics": "Comunicar limites operacionais à chefia imediata, adotar barreiras compartilhadas de conferência em equipe e evitar improvisos isolados."
  },
  {
    "id": "FAR-39",
    "category": "Farmácia",
    "prompt": "Na rotina assistencial de pronto-atendimento, no momento de validação de prescrições verbais/urgentes, o software de apoio sugeriu conduta desatualizada por falta de manutenção e o profissional, fatigado após múltiplas interrupções, aplicou sem confrontar o protocolo vigente. A situação envolve diretamente alergia medicamentosa registrada em campo livre, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Base desatualizada do sistema (Bug) encontra baixa energia cognitiva para checagem crítica (Burnout), elevando o risco de conduta inadequada.",
    "ethics": "Confrontar sugestões digitais com diretrizes clínicas atualizadas do SUS e notificar a necessidade de atualização técnica do sistema."
  },
  {
    "id": "FAR-40",
    "category": "Farmácia",
    "prompt": "Em plantão/turno de farmacovigilância, ao realizar notificação de reações adversas (VigiMed), um sistema de triagem automática rebaixou a prioridade clínica por não reconhecer sintomas atípicos descritos fora do formulário fechado. A situação envolve diretamente subnotificação por sobrecarga no balcão, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Viés de desenho do formulário e baixa sensibilidade do algoritmo atrasam o acesso oportuno de casos potencialmente graves.",
    "ethics": "Manter a escuta clínica qualificada como soberana sobre o escore digital e reclassificar manualmente sempre que houver sinal de alerta."
  },
  {
    "id": "FAR-41",
    "category": "Farmácia",
    "prompt": "Durante atuação em farmácia básica da UBS, na etapa de dispensação de medicamentos de uso contínuo, diante de filas extensas e cobranças constantes no balcão/recepção, a equipe reduziu orientações educativas essenciais ao usuário. A situação envolve diretamente duplicidade terapêutica entre receitas da rede, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O estresse crônico e a pressão por vazão rápida prejudicam o letramento em saúde e aumentam retornos evitáveis e insegurança no autocuidado.",
    "ethics": "Assegurar orientações claras e humanizadas nos pontos críticos do cuidado e reorganizar o fluxo de acolhimento com a equipe."
  },
  {
    "id": "FAR-42",
    "category": "Farmácia",
    "prompt": "No cotidiano da farmácia hospitalar, ao conduzir conciliação medicamentosa na internação, uma triagem digital classificou incorretamente o risco territorial e a equipe reduzida, focada apenas em apagar incêndios, suspendeu a visita domiciliar prioritária. A situação envolve diretamente interação medicamentosa grave não alertada, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Falha de estratificação automatizada (Bug) associada à escassez de equipe e estresse (Burnout) amplia iniquidades de acesso no território.",
    "ethics": "Reavaliar prioridades com base na vulnerabilidade real do território e reorganizar a agenda da equipe de forma interprofissional."
  },
  {
    "id": "FAR-43",
    "category": "Farmácia",
    "prompt": "Em serviço do SUS voltado ao componente especializado (CEAF), durante avaliação de protocolos clínicos e renovação, uma planilha automatizada de agenda e encaminhamentos trocou códigos de prioridade após erro de fórmula. A situação envolve diretamente interrupção de tratamento por bloqueio burocrático, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Erro lógico na automação desorganiza a fila assistencial e expõe usuários em condição crítica a espera prolongada.",
    "ethics": "Suspender o uso da rotina defeituosa, auditar manualmente os casos prioritários e comunicar a gestão para correção estrutural."
  },
  {
    "id": "FAR-44",
    "category": "Farmácia",
    "prompt": "Na rotina assistencial da UTI adulta, no momento de ajuste de dose de antimicrobianos em insuficiência renal, após sucessivos plantões noturnos em dobra, o trabalhador apresentou lentidão de raciocínio clínico e dificuldade de articular a rede de apoio. A situação envolve diretamente nefrotoxicidade por falha de cálculo automático, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "A privação de sono e o esgotamento profissional reduzem a capacidade de julgamento complexo e afetam a continuidade do cuidado no SUS.",
    "ethics": "Apoiar-se nos protocolos de segurança da equipe, compartilhar decisões críticas com colegas de plantão e reivindicar escalas saudáveis."
  },
  {
    "id": "FAR-45",
    "category": "Farmácia",
    "prompt": "Em plantão/turno de atenção primária / eMulti, ao realizar revisão da farmacoterapia em polimedicados, o sistema disparou dezenas de alertas repetitivos de baixa relevância enquanto a equipe, exausta no fim do turno, silenciou os avisos sem conferir o caso crítico. A situação envolve diretamente cascata iatrogênica em idoso frágil, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Fadiga de alarmes mal calibrados (Bug) soma-se ao esgotamento da equipe (Burnout), criando ponto cego grave para deterioração clínica.",
    "ethics": "Manter vigilância ativa nas situações críticas, solicitar recalibração dos alertas à TI/gestão e discutir condições seguras de turno."
  },
  {
    "id": "FAR-46",
    "category": "Farmácia",
    "prompt": "Durante atuação em oncologia / manipulação, na etapa de conferência de prescrição quimioterápica, um algoritmo de apoio à decisão sugeriu conduta padronizada baseada apenas no código CID, ignorando comorbidades registradas em texto livre. A situação envolve diretamente erro de superfície corporal e fila de infusão, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "O modelo algorítmico opera com regras rígidas e não interpreta variáveis clínicas contextuais, gerando recomendação incompleta ou inadequada.",
    "ethics": "Validar criticamente toda sugestão automatizada em relação ao exame clínico individual e registrar a limitação da ferramenta junto à equipe."
  },
  {
    "id": "FAR-47",
    "category": "Farmácia",
    "prompt": "No cotidiano de saúde mental (CAPS), ao conduzir dispensação supervisionada de psicotrópicos, após 10 horas seguidas de atendimento sem pausa e com equipe reduzida, o profissional acelerou a consulta e deixou de investigar sinais de alerta. A situação envolve diretamente efeitos extrapiramidais e baixa adesão, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "Exaustão física e cognitiva decorrente de subdimensionamento e jornadas extensas compromete a atenção sustentada e a segurança do cuidado.",
    "ethics": "Garantir pausas mínimas de recuperação, acionar apoio da equipe multiprofissional nos casos complexos e pautar o dimensionamento junto à gestão."
  },
  {
    "id": "FAR-48",
    "category": "Farmácia",
    "prompt": "Em serviço do SUS voltado à central de abastecimento (CAF), durante previsão de estoque e controle de validade, um assistente de IA gerou resumo automático incompleto da consulta e o profissional, sobrecarregado por atrasos na agenda, validou o texto sem revisá-lo. A situação envolve diretamente desabastecimento de itens essenciais por curva mal calibrada, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "O offloading cognitivo induzido por ferramenta imprecisa (Bug) combinado à pressão por tempo (Burnout) propaga erros no prontuário e no plano terapêutico.",
    "ethics": "Usar resumos automáticos apenas como rascunho auxiliar, revisar integralmente o registro com o usuário e defender tempo protegido de consulta."
  },
  {
    "id": "FAR-49",
    "category": "Farmácia",
    "prompt": "Na rotina assistencial de pronto-atendimento, no momento de validação de prescrições verbais/urgentes, uma atualização no prontuário eletrônico ocultou alertas de alergia e duplicidade entre unidades da rede. A situação envolve diretamente alergia medicamentosa registrada em campo livre, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Falha de integração e regressão de software comprometem barreiras de segurança assistencial, elevando o risco de evento adverso evitável.",
    "ethics": "Realizar dupla checagem ativa com o usuário e prontuário antes da conduta e notificar imediatamente o núcleo de segurança do paciente e TI."
  },
  {
    "id": "FAR-50",
    "category": "Farmácia",
    "prompt": "Em plantão/turno de farmacovigilância, ao realizar notificação de reações adversas (VigiMed), pressionado por metas numéricas de produção por turno, o trabalhador preencheu evoluções de forma mecânica sem tempo para escuta qualificada. A situação envolve diretamente subnotificação por sobrecarga no balcão, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O produtivismo e a sobrecarga organizacional esvaziam o vínculo terapêutico e aumentam o risco de omissão de informações clínicas relevantes.",
    "ethics": "Priorizar a qualidade ética do encontro clínico, registrar formalmente a incompatibilidade entre meta e segurança assistencial e buscar pactuação coletiva."
  },
  {
    "id": "DIV-01",
    "category": "Diversos",
    "prompt": "Durante o acolhimento multiprofissional na UBS, uma ferramenta de transcrição e resumo de consulta apaga trechos em que o usuário relata medo de retornar para casa e episódios recorrentes de ameaça verbal, resumindo o atendimento apenas como 'insônia leve'.",
    "verdict": "Bug",
    "risk": "A síntese automática filtra informações psicossociais sensíveis e apaga indicadores críticos de violência e vulnerabilidade no prontuário.",
    "ethics": "Revisar o relato diretamente com a pessoa atendida, registrar com cuidado e sigilo os elementos de risco e acionar a rede de proteção intersetorial quando indicado."
  },
  {
    "id": "DIV-02",
    "category": "Diversos",
    "prompt": "No cotidiano de regulação estadual de leitos, ao conduzir algoritmo de priorização de transferência, após 10 horas seguidas de atendimento sem pausa e com equipe reduzida, o profissional acelerou a consulta e deixou de investigar sinais de alerta. A situação envolve diretamente viés de cadastro que penaliza municípios menores, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "Exaustão física e cognitiva decorrente de subdimensionamento e jornadas extensas compromete a atenção sustentada e a segurança do cuidado.",
    "ethics": "Garantir pausas mínimas de recuperação, acionar apoio da equipe multiprofissional nos casos complexos e pautar o dimensionamento junto à gestão."
  },
  {
    "id": "DIV-03",
    "category": "Diversos",
    "prompt": "Em serviço do SUS voltado ao teleatendimento e telessaúde, durante triagem inicial por chatbot, um assistente de IA gerou resumo automático incompleto da consulta e o profissional, sobrecarregado por atrasos na agenda, validou o texto sem revisá-lo. A situação envolve diretamente idoso com dificuldade digital sem canal humano alternativo, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "O offloading cognitivo induzido por ferramenta imprecisa (Bug) combinado à pressão por tempo (Burnout) propaga erros no prontuário e no plano terapêutico.",
    "ethics": "Usar resumos automáticos apenas como rascunho auxiliar, revisar integralmente o registro com o usuário e defender tempo protegido de consulta."
  },
  {
    "id": "DIV-04",
    "category": "Diversos",
    "prompt": "Na rotina assistencial de uma reunião de matriciamento eMulti, no momento de painel de produtividade por profissional, uma atualização no prontuário eletrônico ocultou alertas de alergia e duplicidade entre unidades da rede. A situação envolve diretamente redução de visitas conjuntas para bater meta numérica, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Falha de integração e regressão de software comprometem barreiras de segurança assistencial, elevando o risco de evento adverso evitável.",
    "ethics": "Realizar dupla checagem ativa com o usuário e prontuário antes da conduta e notificar imediatamente o núcleo de segurança do paciente e TI."
  },
  {
    "id": "DIV-05",
    "category": "Diversos",
    "prompt": "Em plantão/turno de prontuário eletrônico integrado, ao realizar preenchimento automático por copiar/colar, pressionado por metas numéricas de produção por turno, o trabalhador preencheu evoluções de forma mecânica sem tempo para escuta qualificada. A situação envolve diretamente propagação de erro diagnóstico entre turnos, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O produtivismo e a sobrecarga organizacional esvaziam o vínculo terapêutico e aumentam o risco de omissão de informações clínicas relevantes.",
    "ethics": "Priorizar a qualidade ética do encontro clínico, registrar formalmente a incompatibilidade entre meta e segurança assistencial e buscar pactuação coletiva."
  },
  {
    "id": "DIV-06",
    "category": "Diversos",
    "prompt": "Durante atuação em ouvidoria ativa do SUS, na etapa de classificação automática de manifestações, um algoritmo de agendamento concentrou casos de alta complexidade no mesmo horário e o trabalhador, já no limite emocional, não conseguiu realizar acolhimento integral. A situação envolve diretamente denúncia grave de racismo institucional arquivada como dúvida, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Regra de agendamento cega à complexidade clínica (Bug) agrava a sobrecarga assistencial (Burnout), comprometendo vínculo e resolutividade.",
    "ethics": "Readequar a agenda junto à recepção/regulação, garantir escuta ética aos casos complexos e ajustar parâmetros do sistema."
  },
  {
    "id": "DIV-07",
    "category": "Diversos",
    "prompt": "No cotidiano de urgência e emergência, ao conduzir protocolo de sepse com alertas em cascata, um painel de indicadores territoriais apresentou dados defasados por falha de sincronização entre e-SUS e base municipal. A situação envolve diretamente fadiga de alertas e atraso na primeira hora, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "A inconsistência na extração de dados distorce o diagnóstico situacional e induz decisões equivocadas de alocação de equipe.",
    "ethics": "Cruzar os números do painel com o conhecimento vivo dos agentes e equipes do território antes de suspender ações de busca ativa."
  },
  {
    "id": "DIV-08",
    "category": "Diversos",
    "prompt": "Em serviço do SUS voltado à atenção psicossocial, durante transcrição automática de consulta, acumulando demandas de dois setores simultaneamente por falta de cobertura de férias, o profissional teve lapso de conferência na etapa final do cuidado. A situação envolve diretamente quebra de sigilo e exposição de dados sensíveis, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O acúmulo de funções e a fadiga decisória elevam diretamente a probabilidade de erro humano não intencional em processos críticos.",
    "ethics": "Comunicar limites operacionais à chefia imediata, adotar barreiras compartilhadas de conferência em equipe e evitar improvisos isolados."
  },
  {
    "id": "DIV-09",
    "category": "Diversos",
    "prompt": "Na rotina assistencial de gestão de escalas e plantões, no momento de distribuição automatizada de cobertura, o software de apoio sugeriu conduta desatualizada por falta de manutenção e o profissional, fatigado após múltiplas interrupções, aplicou sem confrontar o protocolo vigente. A situação envolve diretamente dobras consecutivas sem intervalo mínimo de descanso, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Base desatualizada do sistema (Bug) encontra baixa energia cognitiva para checagem crítica (Burnout), elevando o risco de conduta inadequada.",
    "ethics": "Confrontar sugestões digitais com diretrizes clínicas atualizadas do SUS e notificar a necessidade de atualização técnica do sistema."
  },
  {
    "id": "DIV-10",
    "category": "Diversos",
    "prompt": "Em plantão/turno de vigilância integrada, ao realizar cruzamento de bases e-SUS e SINAN, um sistema de triagem automática rebaixou a prioridade clínica por não reconhecer sintomas atípicos descritos fora do formulário fechado. A situação envolve diretamente falha de interoperabilidade deixando território sem resposta, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Viés de desenho do formulário e baixa sensibilidade do algoritmo atrasam o acesso oportuno de casos potencialmente graves.",
    "ethics": "Manter a escuta clínica qualificada como soberana sobre o escore digital e reclassificar manualmente sempre que houver sinal de alerta."
  },
  {
    "id": "DIV-11",
    "category": "Diversos",
    "prompt": "Durante atuação em acolhimento multiprofissional na UBS, na etapa de resumo automático de queixas por IA, diante de filas extensas e cobranças constantes no balcão/recepção, a equipe reduziu orientações educativas essenciais ao usuário. A situação envolve diretamente sinais sutis de violência doméstica apagados no resumo, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O estresse crônico e a pressão por vazão rápida prejudicam o letramento em saúde e aumentam retornos evitáveis e insegurança no autocuidado.",
    "ethics": "Assegurar orientações claras e humanizadas nos pontos críticos do cuidado e reorganizar o fluxo de acolhimento com a equipe."
  },
  {
    "id": "DIV-12",
    "category": "Diversos",
    "prompt": "No cotidiano de regulação estadual de leitos, ao conduzir algoritmo de priorização de transferência, uma triagem digital classificou incorretamente o risco territorial e a equipe reduzida, focada apenas em apagar incêndios, suspendeu a visita domiciliar prioritária. A situação envolve diretamente viés de cadastro que penaliza municípios menores, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Falha de estratificação automatizada (Bug) associada à escassez de equipe e estresse (Burnout) amplia iniquidades de acesso no território.",
    "ethics": "Reavaliar prioridades com base na vulnerabilidade real do território e reorganizar a agenda da equipe de forma interprofissional."
  },
  {
    "id": "DIV-13",
    "category": "Diversos",
    "prompt": "Em serviço do SUS voltado ao teleatendimento e telessaúde, durante triagem inicial por chatbot, uma planilha automatizada de agenda e encaminhamentos trocou códigos de prioridade após erro de fórmula. A situação envolve diretamente idoso com dificuldade digital sem canal humano alternativo, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Erro lógico na automação desorganiza a fila assistencial e expõe usuários em condição crítica a espera prolongada.",
    "ethics": "Suspender o uso da rotina defeituosa, auditar manualmente os casos prioritários e comunicar a gestão para correção estrutural."
  },
  {
    "id": "DIV-14",
    "category": "Diversos",
    "prompt": "Na rotina assistencial de uma reunião de matriciamento eMulti, no momento de painel de produtividade por profissional, após sucessivos plantões noturnos em dobra, o trabalhador apresentou lentidão de raciocínio clínico e dificuldade de articular a rede de apoio. A situação envolve diretamente redução de visitas conjuntas para bater meta numérica, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "A privação de sono e o esgotamento profissional reduzem a capacidade de julgamento complexo e afetam a continuidade do cuidado no SUS.",
    "ethics": "Apoiar-se nos protocolos de segurança da equipe, compartilhar decisões críticas com colegas de plantão e reivindicar escalas saudáveis."
  },
  {
    "id": "DIV-15",
    "category": "Diversos",
    "prompt": "Em plantão/turno de prontuário eletrônico integrado, ao realizar preenchimento automático por copiar/colar, o sistema disparou dezenas de alertas repetitivos de baixa relevância enquanto a equipe, exausta no fim do turno, silenciou os avisos sem conferir o caso crítico. A situação envolve diretamente propagação de erro diagnóstico entre turnos, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Fadiga de alarmes mal calibrados (Bug) soma-se ao esgotamento da equipe (Burnout), criando ponto cego grave para deterioração clínica.",
    "ethics": "Manter vigilância ativa nas situações críticas, solicitar recalibração dos alertas à TI/gestão e discutir condições seguras de turno."
  },
  {
    "id": "DIV-16",
    "category": "Diversos",
    "prompt": "Durante atuação em ouvidoria ativa do SUS, na etapa de classificação automática de manifestações, um algoritmo de apoio à decisão sugeriu conduta padronizada baseada apenas no código CID, ignorando comorbidades registradas em texto livre. A situação envolve diretamente denúncia grave de racismo institucional arquivada como dúvida, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "O modelo algorítmico opera com regras rígidas e não interpreta variáveis clínicas contextuais, gerando recomendação incompleta ou inadequada.",
    "ethics": "Validar criticamente toda sugestão automatizada em relação ao exame clínico individual e registrar a limitação da ferramenta junto à equipe."
  },
  {
    "id": "DIV-17",
    "category": "Diversos",
    "prompt": "No cotidiano de urgência e emergência, ao conduzir protocolo de sepse com alertas em cascata, após 10 horas seguidas de atendimento sem pausa e com equipe reduzida, o profissional acelerou a consulta e deixou de investigar sinais de alerta. A situação envolve diretamente fadiga de alertas e atraso na primeira hora, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "Exaustão física e cognitiva decorrente de subdimensionamento e jornadas extensas compromete a atenção sustentada e a segurança do cuidado.",
    "ethics": "Garantir pausas mínimas de recuperação, acionar apoio da equipe multiprofissional nos casos complexos e pautar o dimensionamento junto à gestão."
  },
  {
    "id": "DIV-18",
    "category": "Diversos",
    "prompt": "Em serviço do SUS voltado à atenção psicossocial, durante transcrição automática de consulta, um assistente de IA gerou resumo automático incompleto da consulta e o profissional, sobrecarregado por atrasos na agenda, validou o texto sem revisá-lo. A situação envolve diretamente quebra de sigilo e exposição de dados sensíveis, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "O offloading cognitivo induzido por ferramenta imprecisa (Bug) combinado à pressão por tempo (Burnout) propaga erros no prontuário e no plano terapêutico.",
    "ethics": "Usar resumos automáticos apenas como rascunho auxiliar, revisar integralmente o registro com o usuário e defender tempo protegido de consulta."
  },
  {
    "id": "DIV-19",
    "category": "Diversos",
    "prompt": "Na rotina assistencial de gestão de escalas e plantões, no momento de distribuição automatizada de cobertura, uma atualização no prontuário eletrônico ocultou alertas de alergia e duplicidade entre unidades da rede. A situação envolve diretamente dobras consecutivas sem intervalo mínimo de descanso, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Falha de integração e regressão de software comprometem barreiras de segurança assistencial, elevando o risco de evento adverso evitável.",
    "ethics": "Realizar dupla checagem ativa com o usuário e prontuário antes da conduta e notificar imediatamente o núcleo de segurança do paciente e TI."
  },
  {
    "id": "DIV-20",
    "category": "Diversos",
    "prompt": "Em plantão/turno de vigilância integrada, ao realizar cruzamento de bases e-SUS e SINAN, pressionado por metas numéricas de produção por turno, o trabalhador preencheu evoluções de forma mecânica sem tempo para escuta qualificada. A situação envolve diretamente falha de interoperabilidade deixando território sem resposta, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O produtivismo e a sobrecarga organizacional esvaziam o vínculo terapêutico e aumentam o risco de omissão de informações clínicas relevantes.",
    "ethics": "Priorizar a qualidade ética do encontro clínico, registrar formalmente a incompatibilidade entre meta e segurança assistencial e buscar pactuação coletiva."
  },
  {
    "id": "DIV-21",
    "category": "Diversos",
    "prompt": "Durante atuação em acolhimento multiprofissional na UBS, na etapa de resumo automático de queixas por IA, um algoritmo de agendamento concentrou casos de alta complexidade no mesmo horário e o trabalhador, já no limite emocional, não conseguiu realizar acolhimento integral. A situação envolve diretamente sinais sutis de violência doméstica apagados no resumo, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Regra de agendamento cega à complexidade clínica (Bug) agrava a sobrecarga assistencial (Burnout), comprometendo vínculo e resolutividade.",
    "ethics": "Readequar a agenda junto à recepção/regulação, garantir escuta ética aos casos complexos e ajustar parâmetros do sistema."
  },
  {
    "id": "DIV-22",
    "category": "Diversos",
    "prompt": "No cotidiano de regulação estadual de leitos, ao conduzir algoritmo de priorização de transferência, um painel de indicadores territoriais apresentou dados defasados por falha de sincronização entre e-SUS e base municipal. A situação envolve diretamente viés de cadastro que penaliza municípios menores, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "A inconsistência na extração de dados distorce o diagnóstico situacional e induz decisões equivocadas de alocação de equipe.",
    "ethics": "Cruzar os números do painel com o conhecimento vivo dos agentes e equipes do território antes de suspender ações de busca ativa."
  },
  {
    "id": "DIV-23",
    "category": "Diversos",
    "prompt": "Em serviço do SUS voltado ao teleatendimento e telessaúde, durante triagem inicial por chatbot, acumulando demandas de dois setores simultaneamente por falta de cobertura de férias, o profissional teve lapso de conferência na etapa final do cuidado. A situação envolve diretamente idoso com dificuldade digital sem canal humano alternativo, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O acúmulo de funções e a fadiga decisória elevam diretamente a probabilidade de erro humano não intencional em processos críticos.",
    "ethics": "Comunicar limites operacionais à chefia imediata, adotar barreiras compartilhadas de conferência em equipe e evitar improvisos isolados."
  },
  {
    "id": "DIV-24",
    "category": "Diversos",
    "prompt": "Na rotina assistencial de uma reunião de matriciamento eMulti, no momento de painel de produtividade por profissional, o software de apoio sugeriu conduta desatualizada por falta de manutenção e o profissional, fatigado após múltiplas interrupções, aplicou sem confrontar o protocolo vigente. A situação envolve diretamente redução de visitas conjuntas para bater meta numérica, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Base desatualizada do sistema (Bug) encontra baixa energia cognitiva para checagem crítica (Burnout), elevando o risco de conduta inadequada.",
    "ethics": "Confrontar sugestões digitais com diretrizes clínicas atualizadas do SUS e notificar a necessidade de atualização técnica do sistema."
  },
  {
    "id": "DIV-25",
    "category": "Diversos",
    "prompt": "Em plantão/turno de prontuário eletrônico integrado, ao realizar preenchimento automático por copiar/colar, um sistema de triagem automática rebaixou a prioridade clínica por não reconhecer sintomas atípicos descritos fora do formulário fechado. A situação envolve diretamente propagação de erro diagnóstico entre turnos, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Viés de desenho do formulário e baixa sensibilidade do algoritmo atrasam o acesso oportuno de casos potencialmente graves.",
    "ethics": "Manter a escuta clínica qualificada como soberana sobre o escore digital e reclassificar manualmente sempre que houver sinal de alerta."
  },
  {
    "id": "DIV-26",
    "category": "Diversos",
    "prompt": "Durante atuação em ouvidoria ativa do SUS, na etapa de classificação automática de manifestações, diante de filas extensas e cobranças constantes no balcão/recepção, a equipe reduziu orientações educativas essenciais ao usuário. A situação envolve diretamente denúncia grave de racismo institucional arquivada como dúvida, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O estresse crônico e a pressão por vazão rápida prejudicam o letramento em saúde e aumentam retornos evitáveis e insegurança no autocuidado.",
    "ethics": "Assegurar orientações claras e humanizadas nos pontos críticos do cuidado e reorganizar o fluxo de acolhimento com a equipe."
  },
  {
    "id": "DIV-27",
    "category": "Diversos",
    "prompt": "No cotidiano de urgência e emergência, ao conduzir protocolo de sepse com alertas em cascata, uma triagem digital classificou incorretamente o risco territorial e a equipe reduzida, focada apenas em apagar incêndios, suspendeu a visita domiciliar prioritária. A situação envolve diretamente fadiga de alertas e atraso na primeira hora, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Falha de estratificação automatizada (Bug) associada à escassez de equipe e estresse (Burnout) amplia iniquidades de acesso no território.",
    "ethics": "Reavaliar prioridades com base na vulnerabilidade real do território e reorganizar a agenda da equipe de forma interprofissional."
  },
  {
    "id": "DIV-28",
    "category": "Diversos",
    "prompt": "Em serviço do SUS voltado à atenção psicossocial, durante transcrição automática de consulta, uma planilha automatizada de agenda e encaminhamentos trocou códigos de prioridade após erro de fórmula. A situação envolve diretamente quebra de sigilo e exposição de dados sensíveis, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Erro lógico na automação desorganiza a fila assistencial e expõe usuários em condição crítica a espera prolongada.",
    "ethics": "Suspender o uso da rotina defeituosa, auditar manualmente os casos prioritários e comunicar a gestão para correção estrutural."
  },
  {
    "id": "DIV-29",
    "category": "Diversos",
    "prompt": "Na rotina assistencial de gestão de escalas e plantões, no momento de distribuição automatizada de cobertura, após sucessivos plantões noturnos em dobra, o trabalhador apresentou lentidão de raciocínio clínico e dificuldade de articular a rede de apoio. A situação envolve diretamente dobras consecutivas sem intervalo mínimo de descanso, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "A privação de sono e o esgotamento profissional reduzem a capacidade de julgamento complexo e afetam a continuidade do cuidado no SUS.",
    "ethics": "Apoiar-se nos protocolos de segurança da equipe, compartilhar decisões críticas com colegas de plantão e reivindicar escalas saudáveis."
  },
  {
    "id": "DIV-30",
    "category": "Diversos",
    "prompt": "Em plantão/turno de vigilância integrada, ao realizar cruzamento de bases e-SUS e SINAN, o sistema disparou dezenas de alertas repetitivos de baixa relevância enquanto a equipe, exausta no fim do turno, silenciou os avisos sem conferir o caso crítico. A situação envolve diretamente falha de interoperabilidade deixando território sem resposta, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Fadiga de alarmes mal calibrados (Bug) soma-se ao esgotamento da equipe (Burnout), criando ponto cego grave para deterioração clínica.",
    "ethics": "Manter vigilância ativa nas situações críticas, solicitar recalibração dos alertas à TI/gestão e discutir condições seguras de turno."
  },
  {
    "id": "DIV-31",
    "category": "Diversos",
    "prompt": "Durante atuação em acolhimento multiprofissional na UBS, na etapa de resumo automático de queixas por IA, um algoritmo de apoio à decisão sugeriu conduta padronizada baseada apenas no código CID, ignorando comorbidades registradas em texto livre. A situação envolve diretamente sinais sutis de violência doméstica apagados no resumo, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "O modelo algorítmico opera com regras rígidas e não interpreta variáveis clínicas contextuais, gerando recomendação incompleta ou inadequada.",
    "ethics": "Validar criticamente toda sugestão automatizada em relação ao exame clínico individual e registrar a limitação da ferramenta junto à equipe."
  },
  {
    "id": "DIV-32",
    "category": "Diversos",
    "prompt": "No cotidiano de regulação estadual de leitos, ao conduzir algoritmo de priorização de transferência, após 10 horas seguidas de atendimento sem pausa e com equipe reduzida, o profissional acelerou a consulta e deixou de investigar sinais de alerta. A situação envolve diretamente viés de cadastro que penaliza municípios menores, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "Exaustão física e cognitiva decorrente de subdimensionamento e jornadas extensas compromete a atenção sustentada e a segurança do cuidado.",
    "ethics": "Garantir pausas mínimas de recuperação, acionar apoio da equipe multiprofissional nos casos complexos e pautar o dimensionamento junto à gestão."
  },
  {
    "id": "DIV-33",
    "category": "Diversos",
    "prompt": "Em serviço do SUS voltado ao teleatendimento e telessaúde, durante triagem inicial por chatbot, um assistente de IA gerou resumo automático incompleto da consulta e o profissional, sobrecarregado por atrasos na agenda, validou o texto sem revisá-lo. A situação envolve diretamente idoso com dificuldade digital sem canal humano alternativo, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "O offloading cognitivo induzido por ferramenta imprecisa (Bug) combinado à pressão por tempo (Burnout) propaga erros no prontuário e no plano terapêutico.",
    "ethics": "Usar resumos automáticos apenas como rascunho auxiliar, revisar integralmente o registro com o usuário e defender tempo protegido de consulta."
  },
  {
    "id": "DIV-34",
    "category": "Diversos",
    "prompt": "Na rotina assistencial de uma reunião de matriciamento eMulti, no momento de painel de produtividade por profissional, uma atualização no prontuário eletrônico ocultou alertas de alergia e duplicidade entre unidades da rede. A situação envolve diretamente redução de visitas conjuntas para bater meta numérica, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Falha de integração e regressão de software comprometem barreiras de segurança assistencial, elevando o risco de evento adverso evitável.",
    "ethics": "Realizar dupla checagem ativa com o usuário e prontuário antes da conduta e notificar imediatamente o núcleo de segurança do paciente e TI."
  },
  {
    "id": "DIV-35",
    "category": "Diversos",
    "prompt": "Em plantão/turno de prontuário eletrônico integrado, ao realizar preenchimento automático por copiar/colar, pressionado por metas numéricas de produção por turno, o trabalhador preencheu evoluções de forma mecânica sem tempo para escuta qualificada. A situação envolve diretamente propagação de erro diagnóstico entre turnos, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O produtivismo e a sobrecarga organizacional esvaziam o vínculo terapêutico e aumentam o risco de omissão de informações clínicas relevantes.",
    "ethics": "Priorizar a qualidade ética do encontro clínico, registrar formalmente a incompatibilidade entre meta e segurança assistencial e buscar pactuação coletiva."
  },
  {
    "id": "DIV-36",
    "category": "Diversos",
    "prompt": "Durante atuação em ouvidoria ativa do SUS, na etapa de classificação automática de manifestações, um algoritmo de agendamento concentrou casos de alta complexidade no mesmo horário e o trabalhador, já no limite emocional, não conseguiu realizar acolhimento integral. A situação envolve diretamente denúncia grave de racismo institucional arquivada como dúvida, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Regra de agendamento cega à complexidade clínica (Bug) agrava a sobrecarga assistencial (Burnout), comprometendo vínculo e resolutividade.",
    "ethics": "Readequar a agenda junto à recepção/regulação, garantir escuta ética aos casos complexos e ajustar parâmetros do sistema."
  },
  {
    "id": "DIV-37",
    "category": "Diversos",
    "prompt": "No cotidiano de urgência e emergência, ao conduzir protocolo de sepse com alertas em cascata, um painel de indicadores territoriais apresentou dados defasados por falha de sincronização entre e-SUS e base municipal. A situação envolve diretamente fadiga de alertas e atraso na primeira hora, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "A inconsistência na extração de dados distorce o diagnóstico situacional e induz decisões equivocadas de alocação de equipe.",
    "ethics": "Cruzar os números do painel com o conhecimento vivo dos agentes e equipes do território antes de suspender ações de busca ativa."
  },
  {
    "id": "DIV-38",
    "category": "Diversos",
    "prompt": "Em serviço do SUS voltado à atenção psicossocial, durante transcrição automática de consulta, acumulando demandas de dois setores simultaneamente por falta de cobertura de férias, o profissional teve lapso de conferência na etapa final do cuidado. A situação envolve diretamente quebra de sigilo e exposição de dados sensíveis, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O acúmulo de funções e a fadiga decisória elevam diretamente a probabilidade de erro humano não intencional em processos críticos.",
    "ethics": "Comunicar limites operacionais à chefia imediata, adotar barreiras compartilhadas de conferência em equipe e evitar improvisos isolados."
  },
  {
    "id": "DIV-39",
    "category": "Diversos", 
    "prompt": "Na rotina assistencial de gestão de escalas e plantões, no momento de distribuição automatizada de cobertura, o software de apoio sugeriu conduta desatualizada por falta de manutenção e o profissional, fatigado após múltiplas interrupções, aplicou sem confrontar o protocolo vigente. A situação envolve diretamente dobras consecutivas sem intervalo mínimo de descanso, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Base desatualizada do sistema (Bug) encontra baixa energia cognitiva para checagem crítica (Burnout), elevando o risco de conduta inadequada.",
    "ethics": "Confrontar sugestões digitais com diretrizes clínicas atualizadas do SUS e notificar a necessidade de atualização técnica do sistema."
  },
  {
    "id": "DIV-40",
    "category": "Diversos",
    "prompt": "Em plantão/turno de vigilância integrada, ao realizar cruzamento de bases e-SUS e SINAN, um sistema de triagem automática rebaixou a prioridade clínica por não reconhecer sintomas atípicos descritos fora do formulário fechado. A situação envolve diretamente falha de interoperabilidade deixando território sem resposta, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Viés de desenho do formulário e baixa sensibilidade do algoritmo atrasam o acesso oportuno de casos potencialmente graves.",
    "ethics": "Manter a escuta clínica qualificada como soberana sobre o escore digital e reclassificar manualmente sempre que houver sinal de alerta."
  },
  {
    "id": "DIV-41",
    "category": "Diversos",
    "prompt": "Durante atuação em acolhimento multiprofissional na UBS, na etapa de resumo automático de queixas por IA, diante de filas extensas e cobranças constantes no balcão/recepção, a equipe reduziu orientações educativas essenciais ao usuário. A situação envolve diretamente sinais sutis de violência doméstica apagados no resumo, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O estresse crônico e a pressão por vazão rápida prejudicam o letramento em saúde e aumentam retornos evitáveis e insegurança no autocuidado.",
    "ethics": "Assegurar orientações claras e humanizadas nos pontos críticos do cuidado e reorganizar o fluxo de acolhimento com a equipe."
  },
  {
    "id": "DIV-42",
    "category": "Diversos",
    "prompt": "No cotidiano de regulação estadual de leitos, ao conduzir algoritmo de priorização de transferência, uma triagem digital classificou incorretamente o risco territorial e a equipe reduzida, focada apenas em apagar incêndios, suspendeu a visita domiciliar prioritária. A situação envolve diretamente viés de cadastro que penaliza municípios menores, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Falha de estratificação automatizada (Bug) associada à escassez de equipe e estresse (Burnout) amplia iniquidades de acesso no território.",
    "ethics": "Reavaliar prioridades com base na vulnerabilidade real do território e reorganizar a agenda da equipe de forma interprofissional."
  },
  {
    "id": "DIV-43",
    "category": "Diversos",
    "prompt": "Em serviço do SUS voltado ao teleatendimento e telessaúde, durante triagem inicial por chatbot, uma planilha automatizada de agenda e encaminhamentos trocou códigos de prioridade após erro de fórmula. A situação envolve diretamente idoso com dificuldade digital sem canal humano alternativo, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Erro lógico na automação desorganiza a fila assistencial e expõe usuários em condição crítica a espera prolongada.",
    "ethics": "Suspender o uso da rotina defeituosa, auditar manualmente os casos prioritários e comunicar a gestão para correção estrutural."
  },
  {
    "id": "DIV-44",
    "category": "Diversos",
    "prompt": "Na rotina assistencial de uma reunião de matriciamento eMulti, no momento de painel de produtividade por profissional, após sucessivos plantões noturnos em dobra, o trabalhador apresentou lentidão de raciocínio clínico e dificuldade de articular a rede de apoio. A situação envolve diretamente redução de visitas conjuntas para bater meta numérica, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "A privação de sono e o esgotamento profissional reduzem a capacidade de julgamento complexo e afetam a continuidade do cuidado no SUS.",
    "ethics": "Apoiar-se nos protocolos de segurança da equipe, compartilhar decisões críticas com colegas de plantão e reivindicar escalas saudáveis."
  },
  {
    "id": "DIV-45",
    "category": "Diversos",
    "prompt": "Em plantão/turno de prontuário eletrônico integrado, ao realizar preenchimento automático por copiar/colar, o sistema disparou dezenas de alertas repetitivos de baixa relevância enquanto a equipe, exausta no fim do turno, silenciou os avisos sem conferir o caso crítico. A situação envolve diretamente propagação de erro diagnóstico entre turnos, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "Fadiga de alarmes mal calibrados (Bug) soma-se ao esgotamento da equipe (Burnout), criando ponto cego grave para deterioração clínica.",
    "ethics": "Manter vigilância ativa nas situações críticas, solicitar recalibração dos alertas à TI/gestão e discutir condições seguras de turno."
  },
  {
    "id": "DIV-46",
    "category": "Diversos",
    "prompt": "Durante atuação em ouvidoria ativa do SUS, na etapa de classificação automática de manifestações, um algoritmo de apoio à decisão sugeriu conduta padronizada baseada apenas no código CID, ignorando comorbidades registradas em texto livre. A situação envolve diretamente denúncia grave de racismo institucional arquivada como dúvida, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "O modelo algorítmico opera com regras rígidas e não interpreta variáveis clínicas contextuais, gerando recomendação incompleta ou inadequada.",
    "ethics": "Validar criticamente toda sugestão automatizada em relação ao exame clínico individual e registrar a limitação da ferramenta junto à equipe."
  },
  {
    "id": "DIV-47",
    "category": "Diversos",
    "prompt": "No cotidiano de urgência e emergência, ao conduzir protocolo de sepse com alertas em cascata, após 10 horas seguidas de atendimento sem pausa e com equipe reduzida, o profissional acelerou a consulta e deixou de investigar sinais de alerta. A situação envolve diretamente fadiga de alertas e atraso na primeira hora, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "Exaustão física e cognitiva decorrente de subdimensionamento e jornadas extensas compromete a atenção sustentada e a segurança do cuidado.",
    "ethics": "Garantir pausas mínimas de recuperação, acionar apoio da equipe multiprofissional nos casos complexos e pautar o dimensionamento junto à gestão."
  },
  {
    "id": "DIV-48",
    "category": "Diversos",
    "prompt": "Em serviço do SUS voltado à atenção psicossocial, durante transcrição automática de consulta, um assistente de IA gerou resumo automático incompleto da consulta e o profissional, sobrecarregado por atrasos na agenda, validou o texto sem revisá-lo. A situação envolve diretamente quebra de sigilo e exposição de dados sensíveis, exigindo análise crítica da equipe.",
    "verdict": "Ambos",
    "risk": "O offloading cognitivo induzido por ferramenta imprecisa (Bug) combinado à pressão por tempo (Burnout) propaga erros no prontuário e no plano terapêutico.",
    "ethics": "Usar resumos automáticos apenas como rascunho auxiliar, revisar integralmente o registro com o usuário e defender tempo protegido de consulta."
  },
  {
    "id": "DIV-49",
    "category": "Diversos",
    "prompt": "Na rotina assistencial de gestão de escalas e plantões, no momento de distribuição automatizada de cobertura, uma atualização no prontuário eletrônico ocultou alertas de alergia e duplicidade entre unidades da rede. A situação envolve diretamente dobras consecutivas sem intervalo mínimo de descanso, exigindo análise crítica da equipe.",
    "verdict": "Bug",
    "risk": "Falha de integração e regressão de software comprometem barreiras de segurança assistencial, elevando o risco de evento adverso evitável.",
    "ethics": "Realizar dupla checagem ativa com o usuário e prontuário antes da conduta e notificar imediatamente o núcleo de segurança do paciente e TI."
  },
  {
    "id": "DIV-50",
    "category": "Diversos",
    "prompt": "Em plantão/turno de vigilância integrada, ao realizar cruzamento de bases e-SUS e SINAN, pressionado por metas numéricas de produção por turno, o trabalhador preencheu evoluções de forma mecânica sem tempo para escuta qualificada. A situação envolve diretamente falha de interoperabilidade deixando território sem resposta, exigindo análise crítica da equipe.",
    "verdict": "Burnout",
    "risk": "O produtivismo e a sobrecarga organizacional esvaziam o vínculo terapêutico e aumentam o risco de omissão de informações clínicas relevantes.",
    "ethics": "Priorizar a qualidade ética do encontro clínico, registrar formalmente a incompatibilidade entre meta e segurança assistencial e buscar pactuação coletiva."
  }
];

const URGENCY_CASES = [
  {
    "id": "URG-01",
    "prompt": "Plantão noturno lotado na UPA: após atualização emergencial, o painel de classificação de risco rebaixa automaticamente dois pacientes com dor torácica atípica enquanto a equipe, exausta após dobra de escala, segue a ordem da tela sem reavaliar sinais vitais.",
    "verdict": "Ambos",
    "risk": "Falha de regra após atualização do sistema (Bug) combinada à exaustão da equipe (Burnout) cria risco imediato de subtriagem em emergência cardiovascular.",
    "ethics": "Interromper a confiança cega no painel, reavaliar clinicamente os casos com prioridade máxima e notificar TI e chefia do plantão."
  },
  {
    "id": "URG-02",
    "prompt": "Na farmácia hospitalar em horário de pico, o sistema de prescrição eletrônica omite o alerta de interação grave entre anticoagulante e anti-inflamatório prescritos em setores distintos, e o farmacêutico sobrecarregado libera o lote sem conciliação.",
    "verdict": "Ambos",
    "risk": "Falha de interoperabilidade de alertas (Bug) somada à sobrecarga operacional (Burnout) expõe o paciente a risco hemorrágico grave.",
    "ethics": "Reter a dispensação para validação clínica imediata, contatar o prescritor e registrar o incidente na farmacovigilância e TI."
  },
  {
    "id": "URG-03",
    "prompt": "Em enfermaria de AVC, um aplicativo de triagem vocal classifica um paciente fatigado como 'baixo risco de disfagia' e a equipe, pressionada pela rotatividade de leitos, libera dieta via oral antes da avaliação fonoaudiológica presencial.",
    "verdict": "Ambos",
    "risk": "Limitação de sensibilidade da triagem automatizada (Bug) aliada à pressão por alta rápida (Burnout) eleva o risco de broncoaspiração.",
    "ethics": "Suspender a liberação automática de dieta até avaliação fonoaudiológica segura e pactuar fluxo crítico com a equipe multiprofissional."
  },
  {
    "id": "URG-04",
    "prompt": "Na vigilância epidemiológica, um script de importação duplica notificações negativas e dilui a taxa de positividade de dengue em uma região periférica; a gestão, sobrecarregada, adia o envio de equipe de bloqueio vetorial.",
    "verdict": "Ambos",
    "risk": "Erro de processamento de dados (Bug) associado à fadiga decisória da gestão (Burnout) atrasa a resposta sanitária diante de surto iminente.",
    "ethics": "Auditar a base bruta por território, acionar imediatamente o bloqueio vetorial nas áreas críticas e corrigir a rotina de importação."
  },
  {
    "id": "URG-05",
    "prompt": "Em atendimento domiciliar de urgência funcional, o formulário eletrônico bloqueia a solicitação de órtese/cadeira adaptada por erro de preenchimento obrigatório de campo inexistente, e o profissional esgotado encerra o pedido sem alternativa.",
    "verdict": "Bug",
    "risk": "Trava de validação no sistema administrativo impede o acesso oportuno à tecnologia assistiva e agrava imobilidade e risco de lesões.",
    "ethics": "Registrar protocolo alternativo junto à regulação, orientar família e equipe sobre fluxo de contingência e reportar o erro do sistema."
  },
  {
    "id": "URG-06",
    "prompt": "Durante acolhimento multiprofissional em crise psicossocial, a transcrição automática por IA omite falas entrecortadas sobre ideação suicida, e a equipe apressada lê apenas o resumo gerado.",
    "verdict": "Ambos",
    "risk": "Incapacidade da ferramenta de captar nuances emocionais (Bug) somada à pressa assistencial (Burnout) compromete a proteção à vida.",
    "ethics": "Realizar escuta acolhedora presencial e sem pressa, acionar rede de cuidado em saúde mental e desativar o uso de resumos como substitutos da escuta."
  },
  {
    "id": "URG-07",
    "prompt": "Em ambulatório de reabilitação pós-operatória, o sistema replica automaticamente a carga da sessão anterior mesmo após registro de edema intenso, e o fisioterapeuta em fim de turno inicia o treino sem inspeção articular.",
    "verdict": "Ambos",
    "risk": "Replicação automática sem trava de segurança (Bug) e fadiga profissional (Burnout) aumentam o risco de lesão tecidual aguda.",
    "ethics": "Inspecionar e reavaliar o paciente antes de cada sessão, ajustar a conduta individualmente e solicitar trava de revisão no prontuário."
  },
  {
    "id": "URG-08",
    "prompt": "Na sala de vacina, uma falha de sincronização apaga o registro recente de dose aplicada minutos antes e, no tumulto da fila, quase ocorre reaplicação imediata na mesma criança.",
    "verdict": "Ambos",
    "risk": "Latência de gravação no sistema (Bug) em ambiente de alta pressão e fila (Burnout) eleva o risco de erro de imunização.",
    "ethics": "Conferir sempre a caderneta física e confirmar verbalmente com o responsável antes do preparo e aplicação do imunobiológico."
  },
  {
    "id": "URG-09",
    "prompt": "Um algoritmo de regulação municipal cancela automaticamente retornos oncológicos por falta de confirmação via SMS em território sem cobertura estável de telefonia.",
    "verdict": "Bug",
    "risk": "Critério automatizado excludente desconsidera barreiras digitais e territoriais, gerando perda de seguimento em condição tempo-sensível.",
    "ethics": "Reativar manualmente os agendamentos, acionar busca ativa pelos agentes comunitários e revisar a regra de cancelamento automático."
  },
  {
    "id": "URG-10",
    "prompt": "Após 12 horas de plantão intenso sem intervalo, um profissional de saúde confunde dois prontuários abertos em abas vizinhas e registra evolução e conduta no paciente errado.",
    "verdict": "Burnout",
    "risk": "Exaustão extrema e redução da atenção executiva em ambiente de múltiplas demandas provocam troca de identificação de paciente.",
    "ethics": "Conferir dois identificadores do paciente antes de qualquer registro ou conduta, corrigir imediatamente o prontuário e comunicar a supervisão."
  },
  {
    "id": "URG-11",
    "prompt": "Um painel de gestão exibe indicador verde de '100% de cobertura' porque excluiu do denominador usuários sem CPF cadastrado, levando a equipe sobrecarregada a encerrar a busca ativa na ocupação.",
    "verdict": "Ambos",
    "risk": "Viés de exclusão na fórmula do indicador (Bug) combinado à sobrecarga da equipe (Burnout) invisibiliza populações vulneráveis no SUS.",
    "ethics": "Incluir toda a população adscrita no planejamento territorial independentemente de documentação e retomar a busca ativa."
  },
  {
    "id": "URG-12",
    "prompt": "Em UTI, o sistema de cálculo nutricional e hídrico mantém peso estimado da admissão após duas semanas de internação, e a equipe fatigada não atualiza o parâmetro.",
    "verdict": "Ambos",
    "risk": "Manutenção automática de dado desatualizado (Bug) e fadiga de rotina (Burnout) geram risco de sobrecarga hídrica ou subnutrição.",
    "ethics": "Revisar periodicamente parâmetros antropométricos e clínicos junto à equipe multiprofissional e configurar lembretes de atualização."
  },
  {
    "id": "URG-13",
    "prompt": "Um chatbot de triagem orienta incorretamente uma gestante com cefaleia intensa e escotomas a aguardar consulta de rotina na semana seguinte.",
    "verdict": "Bug",
    "risk": "Algoritmo de triagem sem reconhecimento adequado de sinais de pré-eclâmpsia coloca em risco binômio materno-fetal.",
    "ethics": "Garantir acolhimento imediato em porta aberta na atenção primária/urgência obstétrica e desabilitar orientações clínicas autônomas sem validação."
  },
  {
    "id": "URG-14",
    "prompt": "Em turno com desfalque de metade da equipe, profissionais realizam checagem verbal apressada de medicamentos de alta vigilância sem leitura da etiqueta.",
    "verdict": "Burnout",
    "risk": "Sobrecarga aguda e pressa operacional rompem barreiras básicas de segurança medicamentosa.",
    "ethics": "Priorizar protocolos essenciais de segurança (dupla checagem visual), redistribuir tarefas críticas e acionar plano de contingência da chefia."
  },
  {
    "id": "URG-15",
    "prompt": "Um sistema de monitoramento remoto falha ao transmitir alertas de dessaturação domiciliar durante a madrugada, e a equipe reduzida só percebe na checagem manual da tarde.",
    "verdict": "Ambos",
    "risk": "Falha silenciosa de conectividade sem aviso de offline (Bug) somada à equipe reduzida (Burnout) atrasa intervenção respiratória oportuna.",
    "ethics": "Exigir indicador visual de status de conexão no painel, manter contato ativo com pacientes de maior risco e dimensionar retaguarda."
  }
];

const state = {
  currentAngle: 0,
  isSpinning: false,
  usedCaseIds: new Set(),
  currentCase: null,
  currentUrgencyIndex: 0,
  scores: {},
  timer: {
    seconds: 60,
    defaultSeconds: 60,
    intervalId: null,
    running: false
  },
  urgencyTimer: {
    seconds: 30,
    defaultSeconds: 30,
    intervalId: null,
    running: false
  },
  modalSource: "case"
};

CATEGORIES.filter((c) => c.isTeam).forEach((team) => {
  state.scores[team.id] = 0;
});

function $(selector) {
  return document.querySelector(selector);
}

function showView(viewId) {
  document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
  const target = document.getElementById(viewId);
  if (target) target.classList.add("active");
}

function formatTime(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function updateMainTimerDisplay() {
  $("#timerDisplay").textContent = formatTime(state.timer.seconds);
  $("#btnTimerToggle").textContent = state.timer.running ? "Pausar" : "Iniciar";
}

function stopMainTimer() {
  clearInterval(state.timer.intervalId);
  state.timer.intervalId = null;
  state.timer.running = false;
  updateMainTimerDisplay();
}

function toggleMainTimer() {
  if (state.timer.running) {
    stopMainTimer();
    return;
  }
  if (state.timer.seconds <= 0) state.timer.seconds = state.timer.defaultSeconds;
  state.timer.running = true;
  updateMainTimerDisplay();
  state.timer.intervalId = setInterval(() => {
    if (state.timer.seconds > 0) {
      state.timer.seconds -= 1;
      updateMainTimerDisplay();
    } else {
      stopMainTimer();
    }
  }, 1000);
}

function resetMainTimer(sec = 60) {
  stopMainTimer();
  state.timer.defaultSeconds = sec;
  state.timer.seconds = sec;
  updateMainTimerDisplay();
}

function updateUrgencyTimerDisplay() {
  $("#urgencyTimerDisplay").textContent = formatTime(state.urgencyTimer.seconds);
  $("#btnUrgencyTimerToggle").textContent = state.urgencyTimer.running ? "Pausar" : "Iniciar 30s";
}

function stopUrgencyTimer() {
  clearInterval(state.urgencyTimer.intervalId);
  state.urgencyTimer.intervalId = null;
  state.urgencyTimer.running = false;
  updateUrgencyTimerDisplay();
}

function toggleUrgencyTimer() {
  if (state.urgencyTimer.running) {
    stopUrgencyTimer();
    return;
  }
  if (state.urgencyTimer.seconds <= 0) state.urgencyTimer.seconds = 30;
  state.urgencyTimer.running = true;
  updateUrgencyTimerDisplay();
  state.urgencyTimer.intervalId = setInterval(() => {
    if (state.urgencyTimer.seconds > 0) {
      state.urgencyTimer.seconds -= 1;
      updateUrgencyTimerDisplay();
    } else {
      stopUrgencyTimer();
    }
  }, 1000);
}

function resetUrgencyTimer() {
  stopUrgencyTimer();
  state.urgencyTimer.seconds = 30;
  updateUrgencyTimerDisplay();
}

function renderCategoryButtons() {
  const wrap = $("#categoryButtons");
  wrap.innerHTML = "";

  CATEGORIES.forEach((cat) => {
    const totalInCat = CASES.filter((c) => c.category === cat.name).length;
    const remaining = CASES.filter(
      (c) => c.category === cat.name && !state.usedCaseIds.has(c.id)
    ).length;

    const btn = document.createElement("button");
    btn.className = "cat-btn";
    btn.style.backgroundColor = cat.color;
    btn.innerHTML = `
      <span>${cat.name}</span>
      <small>${remaining}/${totalInCat} disponíveis</small>
    `;
    btn.addEventListener("click", () => openCaseForCategory(cat.name));
    wrap.appendChild(btn);
  });
}

function renderScoreboard() {
  const list = $("#scoreList");
  list.innerHTML = "";

  CATEGORIES.filter((c) => c.isTeam).forEach((team) => {
    const row = document.createElement("div");
    row.className = "score-row";
    row.innerHTML = `
      <div class="score-team">
        <span class="score-swatch" style="background:${team.color}"></span>
        <span>${team.name}</span>
      </div>
      <div class="score-controls">
        <button class="btn btn-ghost btn-xs" data-delta="-1" data-team="${team.id}">-</button>
        <span class="score-val" id="score-${team.id}">${state.scores[team.id]}</span>
        <button class="btn btn-primary btn-xs" data-delta="1" data-team="${team.id}">+</button>
      </div>
    `;
    list.appendChild(row);
  });

  list.querySelectorAll("button[data-delta]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const teamId = btn.dataset.team;
      const delta = Number(btn.dataset.delta);
      state.scores[teamId] = Math.max(0, (state.scores[teamId] || 0) + delta);
      $(`#score-${teamId}`).textContent = state.scores[teamId];
    });
  });
}

function pickCaseByCategory(categoryName) {
  let pool = CASES.filter(
    (c) => c.category === categoryName && !state.usedCaseIds.has(c.id)
  );
  if (pool.length === 0) {
    pool = CASES.filter((c) => c.category === categoryName);
  }
  if (pool.length === 0) return null;
  const chosen = pool[Math.floor(Math.random() * pool.length)];
  state.usedCaseIds.add(chosen.id);
  return chosen;
}

function openCaseForCategory(categoryName) {
  const chosen = pickCaseByCategory(categoryName);
  if (!chosen) return;

  state.currentCase = chosen;
  const catObj = CATEGORIES.find((c) => c.name === chosen.category);

  $("#caseIdBadge").textContent = chosen.id;
  $("#caseCatBadge").textContent = chosen.category.toUpperCase();
  $("#caseCatBadge").style.backgroundColor = catObj ? catObj.color : "#007A6E";
  $("#caseText").textContent = chosen.prompt;

  resetMainTimer(60);
  renderCategoryButtons();
  showView("view-case");
}

function spinWheel() {
  if (state.isSpinning) return;
  state.isSpinning = true;

  const total = CATEGORIES.length;
  const sliceDeg = 360 / total;
  const idx = Math.floor(Math.random() * total);
  const pickedCat = CATEGORIES[idx];

  // Alinha o centro da fatia sorteada com o topo (ponteiro)
  const targetSliceCenter = idx * sliceDeg + sliceDeg / 2;
  const desiredMod = (360 - targetSliceCenter) % 360;
  const currentMod = ((state.currentAngle % 360) + 360) % 360;
  let delta = desiredMod - currentMod;
  if (delta < 0) delta += 360;

  state.currentAngle += 360 * 5 + delta;
  $("#categoryWheel").style.transform = `rotate(${state.currentAngle}deg)`;
  $("#spinResultBanner").innerHTML = `Girando a roda do plantão...`;

  setTimeout(() => {
    state.isSpinning = false;
    const ruleNote =
      pickedCat.name === "Diversos"
        ? "Rodada aberta! Todas as equipes podem disputar."
        : `Vez da equipe de <strong>${pickedCat.name}</strong>!`;

    $("#spinResultBanner").innerHTML = `
      Sorteado: <strong style="color:${pickedCat.color}">${pickedCat.name}</strong> — ${ruleNote}
    `;
  }, 3250);
}

function openUrgencyCase(index = state.currentUrgencyIndex) {
  const item = URGENCY_CASES[index % URGENCY_CASES.length];
  state.currentUrgencyIndex = index % URGENCY_CASES.length;
  $("#urgencyIdBadge").textContent = item.id;
  $("#urgencyText").textContent = item.prompt;
  resetUrgencyTimer();
  showView("view-urgency");
}

function openVerdictModal(source) {
  state.modalSource = source;
  const data =
    source === "urgency"
      ? URGENCY_CASES[state.currentUrgencyIndex]
      : state.currentCase;

  if (!data) return;

  $("#modalCaseRef").textContent =
    source === "urgency"
      ? `${data.id} • DESAFIO DE URGÊNCIA`
      : `${data.id} • ${data.category.toUpperCase()}`;

  const badge = $("#verdictBadge");
  badge.textContent = data.verdict.toUpperCase();
  badge.classList.remove("is-bug", "is-burnout", "is-both");

  const vLower = data.verdict.toLowerCase();
  if (vLower.includes("ambos")) badge.classList.add("is-both");
  else if (vLower.includes("burnout")) badge.classList.add("is-burnout");
  else badge.classList.add("is-bug");

  $("#verdictRisk").textContent = data.risk;
  $("#verdictEthics").textContent = data.ethics;
  $("#verdictModal").classList.add("open");
}

function closeVerdictModal() {
  $("#verdictModal").classList.remove("open");
}

function bindEvents() {
  document.querySelectorAll("[data-nav]").forEach((el) => {
    el.addEventListener("click", () => {
      stopMainTimer();
      stopUrgencyTimer();
      const dest = el.dataset.nav;
      if (dest === "view-urgency") openUrgencyCase(state.currentUrgencyIndex);
      else showView(dest);
    });
  });

  $("#btnHomeBrand").addEventListener("click", () => {
    stopMainTimer();
    stopUrgencyTimer();
    showView("view-home");
  });

  $("#btnStartGame").addEventListener("click", () => showView("view-board"));
  $("#btnSpinWheel").addEventListener("click", spinWheel);

  $("#btnResetUsed").addEventListener("click", () => {
    state.usedCaseIds.clear();
    renderCategoryButtons();
    $("#spinResultBanner").innerHTML = "Todos os casos foram liberados para nova partida.";
  });

  $("#btnResetScores").addEventListener("click", () => {
    Object.keys(state.scores).forEach((k) => {
      state.scores[k] = 0;
    });
    renderScoreboard();
  });

  $("#btnOpenUrgency").addEventListener("click", () => {
    stopMainTimer();
    openUrgencyCase(state.currentUrgencyIndex);
  });

  $("#btnTimerToggle").addEventListener("click", toggleMainTimer);
  $("#btnTimerReset").addEventListener("click", () => resetMainTimer(60));

  $("#btnRevealVerdict").addEventListener("click", () => openVerdictModal("case"));
  $("#btnNextCaseSameCat").addEventListener("click", () => {
    if (state.currentCase) openCaseForCategory(state.currentCase.category);
  });

  $("#btnUrgencyTimerToggle").addEventListener("click", toggleUrgencyTimer);
  $("#btnUrgencyTimerReset").addEventListener("click", resetUrgencyTimer);
  $("#btnRevealUrgencyVerdict").addEventListener("click", () => openVerdictModal("urgency"));
  $("#btnNextUrgency").addEventListener("click", () => {
    openUrgencyCase(state.currentUrgencyIndex + 1);
  });

  $("#btnCloseModal").addEventListener("click", closeVerdictModal);
  $("#btnModalContinue").addEventListener("click", closeVerdictModal);
  $("#verdictModal").addEventListener("click", (e) => {
    if (e.target.id === "verdictModal") closeVerdictModal();
  });
}

renderCategoryButtons();
renderScoreboard();
updateMainTimerDisplay();
updateUrgencyTimerDisplay();
bindEvents();
