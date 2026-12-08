import * as React from "react"

/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */

// TVDesk · Informação legal
// Documentos legais da TVDesk (Aduela Contemporânea, Lda).
// As ligações da app usam #legal, #termos, #condicoes-pagamento, #condicoes-planos,
// #privacidade e #cookies nesta mesma página.

type Doc = { key: string; titulo: string; versao: string; resumo: string; md: string }

const DOCS: Doc[] = [
    {
        key: "termos",
        titulo: "Termos de Serviço",
        versao: "Versão 1.0 · Última atualização: 24 de outubro de 2026",
        resumo: "Regras de utilização da TVDesk por motoristas e gestores de frota.",
        md: `## 1. Quem somos e aceitação

A TVDesk é uma plataforma digital explorada pela Aduela Contemporânea, Lda, NIPC 519013360, com sede na Rua Brunilde Júdice, Vivenda Costa, n.º 12, R/C Esquerdo, 1750-045 Lisboa ("TVDesk", "nós"). Contacto: geral@tvdesk.pt.

Estes Termos de Serviço regulam o acesso e a utilização da aplicação e do site TVDesk por motoristas TVDE e por gestores de frota ("utilizadores"). Ao criar conta, o utilizador declara que os leu e aceita. Os serviços pagos regem-se também pelas Condições de Serviço e Pagamento (contratos) e pelas Condições dos Planos e Serviços Pagos (planos e destaques). O tratamento de dados pessoais está descrito na Política de Privacidade.

## 2. O que é a TVDesk

A TVDesk liga motoristas TVDE a frotas: perfis, oportunidades publicadas pelas frotas, mensagens, entrevistas, verificação de documentos, modelos de contrato com assinatura eletrónica, notícias do setor e descontos de parceiros.

Através da TVDesk, a Aduela Contemporânea, Lda não presta serviços de TVDE, não atua como plataforma eletrónica de TVDE nem como empregadora ou agência de colocação: não seleciona nem recomenda candidatos e não é parte nos contratos celebrados entre utilizadores. Cada frota e cada motorista decide livremente com quem contrata e em que termos.

Transparência: fora da TVDesk, a Aduela Contemporânea, Lda é também operador de TVDE licenciado pelo IMT e tem frota própria. Se essa frota usar a TVDesk, fá-lo nas mesmas condições que as outras frotas — mesmos preços e mesmos critérios de ordenação no Market — e sem acesso a dados de outros utilizadores que não estejam disponíveis a qualquer frota. Os documentos de verificação, as mensagens entre utilizadores e os dados das outras frotas nunca são usados na atividade de TVDE da Aduela Contemporânea, Lda (Regulamento (UE) 2019/1150, artigos 7.º e 9.º).

Para os motoristas, a utilização da TVDesk é gratuita.

## 3. Conta

Só podem criar conta pessoas com 18 anos ou mais e capacidade para contratar. Os dados indicados têm de ser verdadeiros, completos e mantidos atualizados.

A mesma pessoa pode ter, na mesma conta, um perfil de motorista e um perfil de gestor de frota. Cada pessoa só pode ter uma conta.

O utilizador é responsável por manter confidenciais as suas credenciais e por toda a atividade feita na conta. Se suspeitar de acesso indevido, deve alterar a palavra-passe e avisar-nos de imediato.

## 4. Verificação de identidade e documentos

A identidade é confirmada pela Stripe Identity (documento de identificação e selfie). Os restantes documentos (por exemplo, carta de condução, certificado de motorista TVDE, licença de operador TVDE, certidão permanente e comprovativos) são analisados pela TVDesk.

O ícone de verificado indica que, na data da análise, a identidade foi confirmada e os documentos exigidos foram aprovados e estão dentro da validade. Não é uma garantia sobre a conduta do utilizador nem dispensa cada parte de confirmar o que entender necessário antes de contratar.

Entregar documentos falsos, de terceiros ou alterados implica a suspensão imediata da conta e pode ser comunicado às autoridades.

## 5. Regras de utilização

É proibido: usar a TVDesk para fins ilícitos; publicar informação falsa ou enganosa; publicar ofertas que discriminem em razão de sexo, idade, origem racial ou étnica, nacionalidade, religião, orientação sexual, deficiência ou outro fator proibido por lei; assediar, ameaçar ou insultar outros utilizadores; pedir pagamentos a motoristas para aceder a oportunidades; recolher dados de outros utilizadores para fins alheios à TVDesk; enviar spam; tentar aceder a contas ou sistemas sem autorização; contornar medidas de segurança ou de verificação.

As frotas são responsáveis por cumprir a legislação aplicável ao TVDE (incluindo a Lei n.º 45/2018), à contratação e à segurança social, e por confirmar que os motoristas reúnem os requisitos legais antes de iniciarem atividade.

## 6. Conteúdos publicados pelos utilizadores

O utilizador mantém a titularidade dos conteúdos que publica (textos, fotografias, vídeos) e garante que tem o direito de os publicar. Concede à TVDesk uma autorização gratuita e não exclusiva para os alojar, reproduzir e mostrar na plataforma, apenas na medida necessária para prestar o serviço, enquanto estiverem publicados.

Podemos retirar ou tornar indisponível qualquer conteúdo que viole a lei ou estes termos. Informamos o autor da decisão e dos seus motivos, salvo quando a lei o impeça, e o autor pode contestá-la através do contacto de apoio.

## 7. Denúncia de conteúdos ilegais e ponto de contacto

Qualquer pessoa pode denunciar conteúdos que considere ilegais ou contrários a estes termos através de apoio@tvdesk.pt, indicando o endereço ou a descrição do conteúdo, os motivos, o seu nome e email (salvo denúncias relativas a crimes graves) e uma declaração de boa-fé. Analisamos as denúncias de forma diligente e objetiva e comunicamos a decisão ao denunciante.

Este endereço é também o ponto de contacto único da TVDesk para utilizadores e autoridades, em português ou inglês, nos termos do Regulamento (UE) 2022/2065 (Regulamento dos Serviços Digitais).

## 8. Mensagens

As mensagens entre utilizadores só são visíveis para os participantes da conversa. A TVDesk não as lê de forma rotineira; pode analisá-las quando receba uma denúncia, para investigar fraude ou abuso, ou quando a lei o exija.

## 9. Contratos Selo TVDesk

Os gestores de frota podem gerar contratos a partir de modelos e enviá-los para assinatura eletrónica simples. A assinatura recolhida não é uma assinatura eletrónica qualificada nem a Chave Móvel Digital. Os modelos são genéricos: o conteúdo final é da responsabilidade das partes, que devem obter aconselhamento jurídico se precisarem.

O envio de contratos para assinatura é pago pelo gestor de frota, nas Condições de Serviço e Pagamento ou ao abrigo de um plano.

## 10. Serviços pagos, ordenação do Market e feeds

Os planos, os destaques de anúncio e o envio de contratos são pagos apenas pelos gestores de frota, nas condições próprias desses serviços. A ordem das oportunidades no Market e os seus critérios estão explicados na secção 5 das Condições dos Planos e Serviços Pagos.

Os feeds News e Breaking News reúnem informação de fontes oficiais e têm natureza meramente informativa; não constituem aconselhamento jurídico, fiscal ou contabilístico.

## 11. Parceiros

Os descontos e orçamentos de parceiros são prestados pelos próprios parceiros, nas condições deles. A TVDesk não é parte nesses contratos nem responde pelos produtos ou serviços dos parceiros. Quando pede um orçamento, os dados que indicar são enviados ao parceiro escolhido.

## 12. Propriedade intelectual

A marca TVDesk, o design, o software, os modelos de contrato e os restantes elementos da plataforma pertencem à TVDesk ou aos seus licenciantes. É proibido copiá-los, extraí-los em massa ou explorá-los comercialmente sem autorização escrita.

## 13. Disponibilidade e alterações do serviço

Procuramos manter a TVDesk disponível e segura, mas podem ocorrer interrupções para manutenção, por falhas técnicas ou de prestadores. Podemos melhorar, alterar ou descontinuar funcionalidades; alterações que afetem de forma relevante utilizadores profissionais são comunicadas com antecedência razoável, nunca inferior a 15 dias, salvo imposição legal ou razões de segurança.

## 14. Conduta, suspensão e encerramento da conta

O utilizador pode eliminar a conta a qualquer momento, nas definições de segurança. Os contratos já celebrados e os registos de faturação são conservados pelo prazo legal, como explicado na Política de Privacidade. A eliminação voluntária não impede medidas por factos anteriores nem apaga obrigações legais.

### 14.1 Condutas que podem levar a medidas

Graves (bloqueio imediato, sem aviso prévio): identidade ou documentos falsos, alterados ou de terceiros; fraude ou tentativa de fraude; contratar ou publicar em nome de terceiros sem autorização; ameaças, assédio, ou conteúdo sexual, violento ou ilegal (incluindo em fotografias e vídeos); fazer-se passar pela TVDesk; criar várias contas para contornar um bloqueio ou os limites da aplicação.

Médias (aviso e, em caso de repetição, bloqueio): spam ou mensagens em massa; ofertas enganosas ou discriminatórias; recolher contactos de outros utilizadores para uso fora da aplicação; contornar os pagamentos ou o contrato da aplicação; denúncias abusivas ou falsas.

Ligeiras (aviso): linguagem ofensiva pontual; informação desatualizada; perfil incompleto ou enganador sem má-fé.

A classificação é indicativa: a equipa avalia cada caso pelas suas circunstâncias, gravidade e reincidência.

### 14.2 Medidas

Por ordem de gravidade: (1) arquivar a denúncia, quando não haja violação; (2) aviso escrito, visível na aplicação, com o motivo; (3) bloqueio temporário ou até esclarecimento, com as sessões terminadas e acesso impedido, mas recuperável; (4) encerramento definitivo e eliminação da conta, em caso de violação grave ou reincidência. Podemos ainda retirar ofertas ou conteúdos que violem estes termos.

### 14.3 Denúncias e bloqueio entre utilizadores

Qualquer utilizador pode denunciar uma mensagem, oferta ou utilizador, e bloquear outro utilizador, que deixa de poder contactá-lo. Ao denunciar, autoriza a equipa da TVDesk a ver o conteúdo denunciado (mensagem, fotografia, vídeo ou oferta) e o contexto mínimo necessário. As mensagens não são lidas de forma rotineira. Cada decisão tomada pela equipa fica registada.

### 14.4 Comunicação e recurso

Informamos o utilizador por email e na aplicação, indicando a medida e o fundamento. Pode contestar a decisão em apoio@tvdesk.pt no prazo de 30 dias; respondemos em até 15 dias úteis, com revisão por uma pessoa, diferente da que decidiu sempre que possível. Quando a lei ou uma investigação impeça a explicação detalhada, indicamos apenas o que for permitido. Fora dos casos graves, o encerramento da relação com um utilizador profissional é comunicado com pelo menos 30 dias de antecedência.

### 14.5 Dados após bloqueio ou eliminação por violação

Os dados pessoais são apagados ou anonimizados como na eliminação normal. Conservamos apenas o necessário para cumprir a lei, defender direitos e impedir o regresso de contas expulsas: contratos e faturas (até 10 anos, por obrigação fiscal), resultado da verificação de identidade (até 24 meses), registos de segurança (12 meses) e o motivo da medida. Mensagens, fotografias e vídeos denunciados são conservados apenas durante a análise e um eventual litígio. As mensagens, fotografias e vídeos de conversas entre motoristas e de alugueres são apagados ao fim de 6 meses.

## 15. Responsabilidade

A TVDesk não responde pelo comportamento dos utilizadores, pela veracidade dos conteúdos que publicam nem pelo cumprimento dos contratos celebrados entre eles.

Na medida permitida por lei, e exceto em caso de dolo ou culpa grave, a responsabilidade da TVDesk perante utilizadores profissionais limita-se ao valor pago à TVDesk nos 3 meses anteriores ao facto que a origina e não abrange lucros cessantes nem danos indiretos. Nada nestes termos limita direitos que a lei atribua aos consumidores.

## 16. Reclamações

Reclamações e questões: apoio@tvdesk.pt. Respondemos em até 14 dias. Os utilizadores profissionais dispõem deste sistema interno de tratamento de reclamações nos termos do Regulamento (UE) 2019/1150. Está também disponível o Livro de Reclamações Eletrónico em www.livroreclamacoes.pt.

Os consumidores podem recorrer a uma entidade de resolução alternativa de litígios de consumo, por exemplo o Centro de Arbitragem de Conflitos de Consumo de Lisboa (www.centroarbitragemlisboa.pt) ou o CNIACC (www.cniacc.pt). Mais informação em www.consumidor.gov.pt.

## 17. Alterações a estes termos

Podemos alterar estes termos. Publicamos a nova versão nesta página e avisamos na app ou por email com pelo menos 15 dias de antecedência (30 dias para utilizadores profissionais quando a alteração os afete), salvo imposição legal. Quem não concordar pode eliminar a conta antes da entrada em vigor.

## 18. Lei aplicável e foro

Aplica-se a lei portuguesa. Para litígios com utilizadores profissionais é competente o foro da comarca de Lisboa. Para consumidores aplicam-se as regras legais de competência dos tribunais.`,
    },
    {
        key: "condicoes-pagamento",
        titulo: "Condições de Serviço e Pagamento",
        versao: "Versão 1.0 · Última atualização: 24 de outubro de 2026",
        resumo: "Pagamento por contrato enviado para assinatura (4,99 € com IVA).",
        md: `## 1. Quem somos e âmbito

Estas Condições de Serviço e Pagamento (versão 1.0) regulam o uso da aplicação TVDesk, propriedade da Aduela Contemporânea, Lda, NIPC 519013360, com sede na Rua Brunilde Júdice, Vivenda Costa, n.º 12, R/C Esquerdo, 1750-045 Lisboa, e aplicam-se ao pagamento pela emissão de contratos. Ao marcar a caixa de aceitação, o utilizador declara que as leu, que as aceita e que usa o serviço para fins profissionais.

## 2. O serviço

A TVDesk permite gerar contratos a partir de modelos, enviá-los para assinatura eletrónica simples e acompanhar o estado da assinatura até ao documento final selado. Criar, editar e guardar rascunhos é gratuito. O serviço pago começa quando o gestor de frota envia o contrato para assinatura. A TVDesk não é parte nos contratos emitidos.

## 3. Utilizadores e responsabilidades

Só o gestor de frota que envia o contrato para assinatura paga; o motorista não paga para rever ou assinar. Cada utilizador é responsável pela veracidade e atualização dos dados que introduz, pelo conteúdo das cláusulas que escolhe ou edita e pela confidencialidade das suas credenciais. É proibido usar o serviço para fins ilícitos ou para emitir contratos em nome de terceiros sem autorização.

## 4. Preço e pagamento

O preço por contrato enviado para assinatura é de 4,99 €, com IVA incluído (4,06 € + 0,93 € de IVA a 23 %). O pagamento é pedido uma única vez por contrato, no momento do envio, e o contrato só é enviado após confirmação do pagamento. Reenvios da mesma versão não são cobrados de novo. O pagamento é processado por um prestador de serviços de pagamento (Viva.com); a TVDesk não guarda dados completos de cartão. Após o pagamento é emitida fatura com os dados de faturação indicados (nome e NIF).

## 5. Reembolso e cancelamento

Há direito a reembolso total, no meio de pagamento original, quando o contrato não chegou a ser entregue por falha da TVDesk ou do prestador de pagamentos, ou quando o pedido de assinatura é cancelado antes de o motorista abrir o contrato. Depois de o motorista abrir ou assinar o contrato, o serviço considera-se prestado e a cobrança não é reembolsável, salvo erro nosso. Os pedidos fazem-se por email para o contacto da secção 8 e são tratados em até 14 dias.

## 6. Assinatura simples e responsabilidade

A assinatura recolhida na TVDesk é uma assinatura eletrónica simples, não uma assinatura qualificada nem a Chave Móvel Digital. A TVDesk fornece a ferramenta e não presta aconselhamento jurídico: os modelos são genéricos e o conteúdo final do contrato é da responsabilidade das partes. Na medida permitida por lei, a responsabilidade da TVDesk limita-se ao valor pago pelo contrato em causa e não abrange lucros cessantes nem danos indiretos.

## 7. Proteção de dados (RGPD)

A Aduela Contemporânea, Lda é responsável pelo tratamento dos dados de conta e de faturação, para prestar o serviço, cobrar, faturar e cumprir obrigações legais. Os dados pessoais do motorista inseridos num contrato são usados apenas para gerar e assinar esse contrato e só são mostrados à outra parte quando o contrato fica concluído. Os titulares podem exercer os direitos de acesso, retificação, apagamento, limitação, portabilidade e oposição pelo contacto da secção 8 e reclamar junto da CNPD.

## 8. Alterações, contacto, lei e foro

A nova versão destas condições aplica-se aos envios feitos depois de ser aceite no ecrã de pagamento; a versão e a data de aceitação ficam registadas em cada pagamento. Contacto: geral@tvdesk.pt. Aplica-se a lei portuguesa e, para litígios com utilizadores profissionais, o foro da comarca de Lisboa.`,
    },
    {
        key: "condicoes-planos",
        titulo: "Condições dos Planos e Serviços Pagos",
        versao: "Versão P-1.3 · Última atualização: 18 de novembro de 2026",
        resumo: "Plano Base, Plano Grow TVDesk, Plano Premium e destaques de anúncio.",
        md: `## 1. Quem somos e a que se aplicam

A TVDesk é explorada pela Aduela Contemporânea, Lda, NIPC 519013360, com sede na Rua Brunilde Júdice, Vivenda Costa, n.º 12, R/C Esquerdo, 1750-045 Lisboa ("TVDesk", "nós"). Contacto: geral@tvdesk.pt.

Estas condições aplicam-se à subscrição dos planos Plano Base, Plano Grow TVDesk e Plano Premium e à compra de destaques de anúncio. Completam as Condições de Serviço e Pagamento e o Aviso de Privacidade da TVDesk; em caso de conflito sobre planos e destaques, prevalecem estas.

Os planos e destaques destinam-se a gestores de frota que atuam no âmbito da sua atividade profissional (empresas ou empresários em nome individual). Ao subscrever, declara que contrata para fins profissionais. Por isso, não se aplica o regime do direito de livre resolução dos contratos celebrados à distância com consumidores (Decreto-Lei n.º 24/2014); aplicam-se as regras de cancelamento e reembolso da secção 8.

## 2. Planos, preços e o que incluem

Todos os preços são mensais, em euros, com IVA incluído à taxa de 23 %.

Plano Base — 29,99 €/mês (24,38 € + 5,61 € de IVA): 7 contratos Selo TVDesk enviados para assinatura por mês; 5 dias de destaque de anúncio por mês; até 7 entrevistas por videochamada por mês, de até 15 minutos cada; acesso aos feeds News e Breaking News; 5 % de desconto nos parceiros TVDesk aderentes.

Plano Grow TVDesk — 55,00 €/mês (44,72 € + 10,28 € de IVA): 14 contratos por mês; 10 dias de destaque por mês; até 14 entrevistas por videochamada por mês, de até 30 minutos cada; feeds; 10 % de desconto nos parceiros aderentes; Painel TVDesk.

Plano Premium — 99,00 €/mês (80,49 € + 18,51 € de IVA): 21 contratos por mês; 15 dias de destaque por mês; até 21 entrevistas por videochamada por mês, de até 1 hora cada; feeds; 15 % de desconto nos parceiros aderentes; Painel TVDesk Pro.

O Painel TVDesk e o Painel TVDesk Pro estão em desenvolvimento. Ficam disponíveis sem custo adicional para os subscritores do plano respetivo logo que sejam lançados; até lá, não são cobrados à parte nem justificam diferença de preço face ao que está disponível. Avisaremos na app quando estiverem ativos.

## 3. Como se contam os benefícios

Os benefícios renovam-se no início de cada período mensal e não acumulam: o que não for usado num mês não passa para o seguinte nem é reembolsado.

Um contrato conta como usado no momento em que é enviado para assinatura. Esgotados os contratos incluídos, cada contrato adicional custa 4,99 € (IVA incluído), nas Condições de Serviço e Pagamento.

As entrevistas incluídas renovam-se no início de cada período mensal, como os restantes benefícios, e não acumulam. As entrevistas fazem-se só por videochamada e cada uma termina ao atingir a duração máxima do plano. Uma entrevista recusada ou cancelada antes de começar volta a ficar disponível no mesmo período. Sem um plano ativo não é possível marcar entrevistas.

Os dias de destaque incluídos usam-se em blocos de 5 dias (5, 10 ou 15 dias seguidos num anúncio), enquanto houver saldo no período. O destaque pago à parte está disponível em 4, 8 ou 15 dias.

Os descontos de parceiros são concedidos pelos próprios parceiros, nas condições deles, mediante o código mostrado na app. A TVDesk não é parte nos contratos com os parceiros nem responde pelos seus produtos ou serviços.

## 4. Destaques de anúncio avulsos

Sem plano, ou para além dos dias incluídos, pode destacar uma oportunidade por 4 dias (4,99 €), 8 dias (8,99 €) ou 15 dias (14,99 €), IVA incluído.

O destaque começa quando o pagamento é confirmado e termina automaticamente no fim do prazo. Não se renova sozinho.

Os anúncios destacados são identificados como "Destaque" ou "Patrocinado".

## 5. Ordem dos anúncios no Market (transparência)

Em cumprimento do Regulamento (UE) 2019/1150, informamos os principais critérios que determinam a ordem das oportunidades no Market: (1) o topo é reservado aos anúncios com destaque ativo de frotas com o plano Premium, durante no máximo 7 dias seguidos por destaque; (2) a seguir aparecem os restantes anúncios com destaque ativo (planos Grow e Base, destaques pagos à parte e anúncios pagos de parceiros TVDesk); (3) depois, os anúncios sem destaque, pela ordem do plano da frota — Premium, Grow, Base e, por fim, frotas sem plano; (4) dentro de cada um destes grupos, a ordem alterna de forma aleatória para dar visibilidade equivalente.

Pagar um plano ou um destaque influencia diretamente a posição. Não há outros pagamentos que alterem a ordem.

## 6. Pagamento e renovação

Os pagamentos são processados pela Viva.com (Viva Payment Services S.A.), instituição de pagamento autorizada. A TVDesk não guarda os dados completos do cartão.

Pagamento com cartão (incluindo Apple Pay): a subscrição renova-se automaticamente todos os meses, na mesma data, pelo preço em vigor, até a cancelar.

Pagamento com MB WAY ou Multibanco: paga um mês de cada vez, sem renovação automática. Para continuar, faz um novo pagamento antes do fim do período. Uma referência Multibanco só ativa o plano depois de paga.

O plano fica ativo assim que o pagamento é confirmado.

Por cada pagamento é emitida fatura com o nome e NIF indicados, enviada por email ou disponibilizada na app. É responsável pela exatidão dos dados de faturação.

## 7. Mudar de plano e cancelar

Pode cancelar a qualquer momento em Perfil → Planos → ⋯ → "Cancelar subscrição", sem custos de cancelamento. Para mudar de plano, cancele e escolha o novo plano quando o atual terminar.

Cancelar: o plano mantém-se ativo até ao fim do período já pago e deixa de ser renovado. Não há reembolso do período em curso, salvo o previsto na secção 8.

## 8. Reembolsos

Primeira subscrição: se cancelar nos 14 dias seguintes ao primeiro pagamento e ainda não tiver usado nenhum benefício do plano (nenhum contrato enviado, nenhum dia de destaque usado, nenhum minuto de Interview usado), reembolsamos o valor total.

Destaques avulsos: reembolso total se o anúncio não tiver chegado a ficar destacado por falha nossa.

Cobranças por erro nosso ou do prestador de pagamentos (por exemplo, cobranças em duplicado) são sempre reembolsadas na totalidade.

Os pedidos fazem-se para apoio@tvdesk.pt e são analisados em até 14 dias. O reembolso é feito no meio de pagamento original e é emitida a respetiva nota de crédito.

## 9. Falta de pagamento

Se uma renovação com cartão falhar, a TVDesk tenta de novo a cobrança nos dias seguintes e avisamos por email. Enquanto o pagamento estiver em atraso, os benefícios do plano ficam suspensos. Se não for regularizado, a subscrição é cancelada e a conta passa ao uso sem plano, sem perda dos dados.

## 10. Alterações de preços e destas condições

Podemos alterar os preços, os benefícios dos planos ou estas condições. Avisamos com pelo menos 30 dias de antecedência, por email e na app. Se não concordar, pode cancelar antes de a alteração produzir efeitos; continuar com o plano depois dessa data significa aceitação.

Alterações que resultem de imposição legal ou que sejam só a seu favor podem aplicar-se de imediato.

A versão aceite e a data da aceitação ficam registadas em cada pagamento.

## 11. Feeds News e Breaking News

Os feeds reúnem e resumem informação publicada por fontes oficiais (por exemplo, IMT, Portal das Finanças e Diário da República), com a indicação da fonte e ligação ao original para quem tem plano.

São informação geral: não constituem aconselhamento jurídico, fiscal ou contabilístico e podem conter atrasos ou imprecisões. Em caso de dúvida prevalece sempre o texto da fonte oficial.

## 12. Selo de verificação

O ícone de verificado indica que, na data da análise, a identidade do utilizador foi confirmada pela Stripe Identity e os documentos exigidos foram aprovados pela TVDesk. Não é uma garantia sobre a conduta futura do utilizador nem dispensa cada parte de confirmar o que entenda necessário. O selo deixa de aparecer quando um documento expira.

## 13. Suspensão e fim do serviço

Podemos suspender ou terminar o acesso aos serviços pagos em caso de fraude, uso ilícito ou violação grave das condições, indicando os motivos. Fora destes casos, a decisão de terminar a relação com um utilizador profissional é comunicada com pelo menos 30 dias de antecedência e com os respetivos fundamentos.

Se terminarmos um plano sem culpa sua, reembolsamos a parte proporcional do período já pago e não usado.

## 14. Responsabilidade

A TVDesk fornece ferramentas de ligação, contratos e visibilidade; não é parte nos contratos entre frotas e motoristas nem garante resultados (por exemplo, número de candidaturas ou contratações).

Na medida permitida por lei, e exceto em caso de dolo ou culpa grave, a nossa responsabilidade limita-se ao valor pago pelos serviços pagos nos 3 meses anteriores ao facto que a origina e não abrange lucros cessantes nem danos indiretos.

## 15. Reclamações, lei e foro

Reclamações: apoio@tvdesk.pt. Respondemos em até 14 dias. Está também disponível o Livro de Reclamações Eletrónico (www.livroreclamacoes.pt).

Os dados pessoais são tratados nos termos do Aviso de Privacidade da TVDesk.

Aplica-se a lei portuguesa. Para qualquer litígio é competente o foro da comarca de Lisboa, com renúncia expressa a qualquer outro.`,
    },
    {
        key: "privacidade",
        titulo: "Política de Privacidade",
        versao: "Versão 1.1 · Última atualização: 3 de novembro de 2026",
        resumo: "Que dados tratamos, porquê, com quem os partilhamos e os seus direitos.",
        md: `## 1. Responsável pelo tratamento

O responsável pelo tratamento dos dados pessoais na TVDesk é a Aduela Contemporânea, Lda, NIPC 519013360, com sede na Rua Brunilde Júdice, Vivenda Costa, n.º 12, R/C Esquerdo, 1750-045 Lisboa. Para qualquer questão sobre dados pessoais ou para exercer os seus direitos: apoio@tvdesk.pt. A TVDesk não está obrigada a designar um encarregado de proteção de dados.

## 2. Que dados tratamos

Conta: nome, email, telefone, palavra-passe (guardada cifrada), perfis (motorista e/ou gestor de frota), idioma, aceitação dos termos (versão e data).

Perfil profissional: motorista — NIF, número e validade do documento de identificação, morada, carta de condução e certificado de motorista TVDE; frota — denominação, NIPC, morada, licença de operador TVDE e representante.

Perfil público no Market (só se o motorista o ativar): nome a mostrar, cidade, anos de experiência, disponibilidade e apresentação. Oportunidades das frotas: textos, fotografias e vídeos publicados.

Verificação de identidade (Stripe Identity): imagem do documento de identificação, selfie e dados biométricos faciais usados apenas para confirmar que a pessoa corresponde ao documento; resultado da verificação.

Documentos de verificação: cópias digitalizadas dos documentos entregues, estado da análise, motivo de recusa e validade. Inclui o certificado de registo criminal do motorista, que contém dados relativos a condenações penais.

Contratos: dados das partes inseridos no contrato, versões, assinaturas eletrónicas simples, data, hora e registos técnicos da assinatura.

Mensagens: conteúdo das conversas entre motoristas e frotas e entre motoristas (depois de o pedido de conversa ser aceite), incluindo fotografias e vídeos enviados, data e estado de leitura. Denúncias e bloqueios entre utilizadores, avisos e medidas aplicadas pela equipa.

Fotografias e vídeos do aluguer: até 3 fotografias e 2 vídeos (interior e exterior) do veículo, carregados por qualquer das partes e sujeitos à confirmação da outra parte, com data e hora do carregamento.

Pagamentos e faturação (só gestores de frota): nome e NIF de faturação, email, serviço comprado, valores, estado e identificadores do pagamento. Os dados completos do cartão são tratados apenas pela Viva.com.

Segurança e dados técnicos: dispositivos usados, endereço IP, data e hora de acessos, alterações de palavra-passe e outros eventos de segurança.

Outros: pedidos de orçamento e utilização de códigos de parceiros, pedidos de novos idiomas e comunicações com o apoio.

## 3. Para que usamos os dados e com que fundamento

Criar e gerir a conta e prestar os serviços da TVDesk (perfis, Market, mensagens, entrevistas, contratos, feeds): execução do contrato com o utilizador — artigo 6.º, n.º 1, alínea b), do RGPD.

Verificação de identidade com dados biométricos: consentimento explícito do utilizador, dado antes de iniciar a verificação — artigo 9.º, n.º 2, alínea a). Pode recusar ou retirar o consentimento; nesse caso a conta continua a funcionar, mas sem o ícone de verificado.

Análise do certificado de registo criminal: confirmar a idoneidade exigida aos motoristas de TVDE pela Lei n.º 45/2018, a pedido do próprio motorista que pretende ser verificado — artigo 6.º, n.º 1, alíneas a) e b), e artigo 10.º do RGPD. O certificado é visto apenas pelo administrador da TVDesk, nunca é mostrado a frotas ou a outros utilizadores (que só veem o ícone de verificado) e o ficheiro é apagado 30 dias após a análise.

Cobranças, faturação certificada e contabilidade: cumprimento de obrigações legais — artigo 6.º, n.º 1, alínea c).

Segurança da conta, prevenção de fraude e de abusos e defesa de direitos em litígios: interesse legítimo da TVDesk e dos utilizadores — artigo 6.º, n.º 1, alínea f).

Avisos de serviço (por exemplo, confirmação de email, pagamentos, documentos aprovados, alterações dos termos): execução do contrato. Não enviamos comunicações de marketing sem consentimento prévio.

Estatísticas agregadas e melhoria do serviço, sem identificar pessoas: interesse legítimo.

Separação de atividades: a Aduela Contemporânea, Lda também é operador de TVDE com frota própria. Os dados tratados na TVDesk (incluindo documentos de verificação, registo criminal e mensagens) são usados apenas para prestar o serviço TVDesk e nunca para recrutamento ou gestão da frota própria da empresa, salvo os dados que o próprio motorista partilhe com essa frota, como faria com qualquer outra.

## 4. Quem recebe os dados

Outros utilizadores, apenas no necessário: o perfil público e as oportunidades são visíveis no Market; as mensagens só pelos participantes; os dados de um contrato só pela outra parte desse contrato.

Prestadores de serviços (subcontratantes), que tratam os dados por nossa conta e segundo as nossas instruções: Supabase (alojamento da base de dados, autenticação e ficheiros, servidores na União Europeia — Paris); Viva.com (pagamentos); Stripe (verificação de identidade); Brevo (envio de emails); Twilio (envio de SMS de verificação); n8n (automatizações internas); Telegram (avisos internos ao administrador sobre pagamentos e documentos por aprovar); Vendus (emissão de faturas certificadas); Figma (alojamento da aplicação web).

Parceiros TVDesk: só quando o utilizador pede um orçamento ou usa um código de desconto, e apenas os dados que indicar nesse pedido.

Autoridades: Autoridade Tributária (faturas) e outras autoridades quando a lei o exija.

## 5. Transferências para fora da União Europeia

Alguns prestadores (por exemplo Stripe, Twilio, Figma e Telegram) podem tratar dados fora do Espaço Económico Europeu. Nesses casos, a transferência assenta numa decisão de adequação da Comissão Europeia (como o Quadro de Privacidade de Dados UE-EUA, para empresas certificadas) ou em cláusulas contratuais-tipo aprovadas pela Comissão. Pode pedir-nos mais informação através do contacto de apoio.

## 6. Durante quanto tempo guardamos

Conta e perfis: enquanto a conta estiver ativa. Pode eliminar a conta a qualquer momento na app (Perfil → Eliminar conta). Ao eliminar a conta, os dados pessoais do perfil, os anúncios, os documentos de verificação e as conversas do Market são apagados e a conta de acesso fica anonimizada e bloqueada. Após a eliminação, os dados são apagados no prazo de 30 dias (e das cópias de segurança no prazo do seu ciclo de rotação), salvo o indicado abaixo.

Contratos assinados e respetivos registos de assinatura: pelo prazo necessário para prova e defesa de direitos das partes, até 10 anos após o fim do contrato.

Faturas e documentos contabilísticos: 10 anos, por obrigação legal.

Resultado da verificação de identidade: até 24 meses após o encerramento da conta. As imagens do documento e a selfie são conservadas pela Stripe pelo período mínimo necessário à verificação e à prevenção de fraude.

Certificado de registo criminal e comprovativos de morada ou sede: o ficheiro é apagado 30 dias após a análise; fica só o registo de que foi aprovado ou recusado, por quem e quando.

Outros documentos de verificação: enquanto a conta estiver ativa ou até serem substituídos.

Mensagens do Market entre motoristas e frotas (fora de um aluguer): enquanto as contas dos participantes estiverem ativas; ao eliminar a conta, são apagadas. Conversas entre motoristas, incluindo fotografias e vídeos: apagadas 6 meses depois da última mensagem, ou antes se eliminar a conta. Mensagens ou ficheiros denunciados podem ser guardados mais tempo, apenas durante a análise da denúncia e um eventual litígio. Registos de segurança e das medidas aplicadas: 12 meses.

Mensagens e fotografias/vídeos dos alugueres: apagados automaticamente 6 meses depois de o aluguer terminar. Se existir uma contestação aberta, ficam guardados até ao fim dessa contestação. Arquivar um aluguer na app apenas o esconde para quem o arquivou; não o apaga.

Registos de segurança: 12 meses.

## 7. Os seus direitos

Tem direito a pedir o acesso aos seus dados, a retificação, o apagamento, a limitação do tratamento, a portabilidade e a opor-se a tratamentos baseados em interesse legítimo. Quando o tratamento se basear no consentimento, pode retirá-lo a qualquer momento, sem afetar o tratamento já feito.

Para exercer os direitos, escreva para apoio@tvdesk.pt. Respondemos no prazo de um mês, prorrogável nos casos previstos no RGPD. Podemos pedir informação para confirmar a sua identidade.

Tem ainda o direito de apresentar reclamação à Comissão Nacional de Proteção de Dados (CNPD), www.cnpd.pt.

## 8. Decisões automatizadas

A verificação da Stripe Identity compara automaticamente a selfie com a fotografia do documento. Se o resultado for negativo, pode repetir a verificação ou pedir revisão humana através do contacto de apoio. A ordem das oportunidades no Market depende do plano e dos destaques das frotas, não do perfil pessoal dos motoristas.

## 9. Segurança

Usamos ligações cifradas, controlo de acesso por utilizador ao nível da base de dados, pastas privadas para os documentos, links de visualização que expiram em 5 minutos e avisos internos sem dados dos documentos. Só o administrador da TVDesk acede aos documentos de verificação.

## 10. Menores

A TVDesk destina-se a maiores de 18 anos. Se tomarmos conhecimento de uma conta de um menor, eliminamo-la.

## 11. Cookies e armazenamento local

A TVDesk usa apenas armazenamento local estritamente necessário (sessão, segurança e preferências). Ver a Política de Cookies.

## 12. Alterações

Podemos atualizar esta política. Publicamos a nova versão nesta página, com a data de atualização, e avisamos na app quando as alterações forem relevantes.`,
    },
    {
        key: "cookies",
        titulo: "Política de Cookies",
        versao: "Versão 1.0 · Última atualização: 24 de outubro de 2026",
        resumo: "O armazenamento local que a TVDesk usa e porquê.",
        md: `## 1. O que usamos

A TVDesk não usa cookies de publicidade nem de análise estatística de terceiros e não segue a sua navegação noutros sites.

Usamos apenas armazenamento local do navegador (localStorage e sessionStorage) estritamente necessário para: manter a sessão iniciada; proteger a conta (identificação do dispositivo e limite de tentativas de início de sessão); guardar preferências, como o idioma e o perfil ativo.

## 2. Consentimento

Este armazenamento é indispensável para o serviço que pede e, por isso, não exige consentimento prévio (artigo 5.º, n.º 3, da Diretiva 2002/58/CE e Lei n.º 41/2004). Se o apagar nas definições do navegador, a sessão termina e as preferências são repostas.

## 3. Serviços de terceiros

Ao pagar, é redirecionado para a página segura da Viva.com, que pode usar os seus próprios cookies para processar o pagamento e prevenir fraude, nos termos da política de privacidade da Stripe. A ferramenta de digitalização de documentos é descarregada da rede jsDelivr, que recebe o endereço IP técnico necessário para entregar o ficheiro.

## 4. Câmara

A câmara só é usada quando carrega em "Digitalizar documento" ou na verificação de identidade, e apenas depois de autorizar o acesso no navegador ou no telemóvel. A imagem não é guardada até confirmar o envio.`,
    },
]

const COR = {
    fundo: "#080a0d",
    texto: "#f2f3f6",
    suave: "#9aa3ad",
    tenue: "#7e8792",
    destaque: "#b9e7ff",
    risco: "1px solid #ffffff20",
    cartao: "#10141a",
}

function Markdown({ texto }: { texto: string }) {
    const blocos = texto.split("\n\n").map((b) => b.trim()).filter(Boolean)
    return (
        <>
            {blocos.map((b, i) => {
                if (b.startsWith("### "))
                    return (
                        <h3
                            key={i}
                            style={{
                                fontSize: 16,
                                lineHeight: 1.35,
                                fontWeight: 600,
                                margin: "28px 0 0",
                                color: COR.texto,
                            }}
                        >
                            {b.slice(4)}
                        </h3>
                    )
                if (b.startsWith("## "))
                    return (
                        <h2
                            key={i}
                            style={{
                                fontSize: 19,
                                lineHeight: 1.3,
                                fontWeight: 600,
                                margin: "40px 0 0",
                                color: COR.texto,
                                letterSpacing: "-0.01em",
                            }}
                        >
                            {b.slice(3)}
                        </h2>
                    )
                return (
                    <p
                        key={i}
                        style={{
                            fontSize: 15,
                            lineHeight: 1.65,
                            margin: "16px 0 0",
                            color: COR.suave,
                        }}
                    >
                        {b}
                    </p>
                )
            })}
        </>
    )
}

/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function TVDeskLegal() {
    const [ativo, setActivo] = React.useState("legal")

    React.useEffect(() => {
        const ler = () => {
            const h = (window.location.hash || "").replace("#", "").trim()
            setActivo(DOCS.some((d) => d.key === h) ? h : "legal")
        }
        ler()
        window.addEventListener("hashchange", ler)
        return () => window.removeEventListener("hashchange", ler)
    }, [])

    React.useEffect(() => {
        if (typeof window !== "undefined") window.scrollTo({ top: 0 })
    }, [ativo])

    const doc = DOCS.find((d) => d.key === ativo)

    const ligacao: React.CSSProperties = {
        color: COR.destaque,
        textDecoration: "none",
    }

    return (
        <div
            style={{
                background: COR.fundo,
                color: COR.texto,
                fontFamily:
                    "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
                minHeight: "100vh",
                width: "100%",
            }}
        >
            <div
                style={{
                    maxWidth: 760,
                    margin: "0 auto",
                    padding: "clamp(24px,5vw,56px) clamp(18px,5vw,32px) 80px",
                }}
            >
                <a
                    href="/"
                    style={{
                        ...ligacao,
                        fontSize: 13,
                        color: COR.tenue,
                        display: "inline-block",
                        marginBottom: 28,
                    }}
                >
                    ← TVDesk
                </a>

                {ativo === "legal" || !doc ? (
                    <section id="p-legal">
                        <h1
                            style={{
                                fontSize: "clamp(28px,5vw,38px)",
                                lineHeight: 1.1,
                                fontWeight: 600,
                                letterSpacing: "-0.02em",
                                margin: 0,
                            }}
                        >
                            Informação legal
                        </h1>
                        <p style={{ fontSize: 12, color: COR.tenue, margin: "10px 0 0" }}>
                            Última atualização: 3 de novembro de 2026
                        </p>

                        <h2 style={{ fontSize: 19, fontWeight: 600, margin: "44px 0 0" }}>
                            Quem somos
                        </h2>
                        <p style={{ fontSize: 15, lineHeight: 1.65, color: COR.suave, margin: "16px 0 0" }}>
                            A TVDesk é explorada pela Aduela Contemporânea, Lda
                            <br />
                            NIPC / NIF: 519013360 · IVA: PT519013360
                            <br />
                            Sede: Rua Brunilde Júdice, Vivenda Costa, n.º 12, R/C Esquerdo, 1750-045 Lisboa
                            <br />
                            Capital social: [CAPITAL SOCIAL]
                            <br />
                            Matrícula na Conservatória do Registo Comercial: 519013360
                            <br />
                            Contacto e ponto de contacto único (Regulamento dos Serviços Digitais):{" "}
                            <a href="mailto:apoio@tvdesk.pt" style={ligacao}>
                                apoio@tvdesk.pt
                            </a>
                        </p>

                        <h2 style={{ fontSize: 19, fontWeight: 600, margin: "44px 0 0" }}>
                            Documentos
                        </h2>
                        <div style={{ display: "grid", gap: 12, marginTop: 18 }}>
                            {DOCS.filter((d) => d.key !== "legal").map((d) => (
                                <a
                                    key={d.key}
                                    href={"#" + d.key}
                                    style={{
                                        ...ligacao,
                                        display: "block",
                                        border: COR.risco,
                                        borderRadius: 14,
                                        padding: "16px 18px",
                                        background: COR.cartao,
                                        color: COR.texto,
                                    }}
                                >
                                    <span style={{ fontSize: 15, fontWeight: 600 }}>
                                        {d.titulo} · {d.versao.split(" · ")[0].replace("Versão ", "versão ")}
                                    </span>
                                    <span
                                        style={{
                                            display: "block",
                                            fontSize: 13,
                                            lineHeight: 1.5,
                                            color: COR.tenue,
                                            marginTop: 6,
                                        }}
                                    >
                                        {d.resumo}
                                    </span>
                                </a>
                            ))}
                        </div>

                        <h2 style={{ fontSize: 19, fontWeight: 600, margin: "44px 0 0" }}>
                            Reclamações e resolução de litígios
                        </h2>
                        <p style={{ fontSize: 15, lineHeight: 1.65, color: COR.suave, margin: "16px 0 0" }}>
                            Reclamações:{" "}
                            <a href="mailto:apoio@tvdesk.pt" style={ligacao}>
                                apoio@tvdesk.pt
                            </a>{" "}
                            (resposta em até 14 dias) ou{" "}
                            <a href="https://www.livroreclamacoes.pt" style={ligacao}>
                                Livro de Reclamações Eletrónico
                            </a>
                            .
                        </p>
                        <p style={{ fontSize: 15, lineHeight: 1.65, color: COR.suave, margin: "16px 0 0" }}>
                            Consumidores: Centro de Arbitragem de Conflitos de Consumo de Lisboa (
                            <a href="https://www.centroarbitragemlisboa.pt" style={ligacao}>
                                centroarbitragemlisboa.pt
                            </a>
                            ) e CNIACC (
                            <a href="https://www.cniacc.pt" style={ligacao}>
                                cniacc.pt
                            </a>
                            ). Mais informação em{" "}
                            <a href="https://www.consumidor.gov.pt" style={ligacao}>
                                consumidor.gov.pt
                            </a>
                            .
                        </p>
                    </section>
                ) : (
                    <section id={"p-" + doc.key}>
                        <h1
                            style={{
                                fontSize: "clamp(28px,5vw,38px)",
                                lineHeight: 1.1,
                                fontWeight: 600,
                                letterSpacing: "-0.02em",
                                margin: 0,
                            }}
                        >
                            {doc.titulo}
                        </h1>
                        <p style={{ fontSize: 12, color: COR.tenue, margin: "10px 0 0" }}>
                            {doc.versao}
                        </p>
                        <p style={{ fontSize: 15, lineHeight: 1.65, color: COR.suave, margin: "14px 0 0" }}>
                            {doc.resumo}
                        </p>
                        <Markdown texto={doc.md} />
                        <p style={{ marginTop: 48, paddingTop: 24, borderTop: COR.risco }}>
                            <a href="#legal" style={{ ...ligacao, fontSize: 13 }}>
                                ← Todos os documentos
                            </a>
                        </p>
                    </section>
                )}
            </div>
        </div>
    )
}
