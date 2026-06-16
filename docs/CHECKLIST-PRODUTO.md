# Checklist de prontidão para produto · App de apoio GLP-1

> **Para que serve este documento.** A app está, hoje, num protótipo de demonstração
> (100% front-end, dados fictícios). Esta é a lista dos pontos que **têm de ser decididos
> e tratados por pessoas com competência legal e clínica** *antes* de passar a um produto
> que recolhe dados reais de doentes.
>
> ⚠️ **Não é aconselhamento jurídico nem regulamentar.** Foi preparado para estruturar as
> conversas com os profissionais certos. As decisões finais têm de ser validadas por
> jurista/DPO especializado em dados de saúde, consultor regulamentar de dispositivos
> médicos e responsável clínico.
>
> 💡 **Atalho:** a Tecnimede, sendo farmacêutica, provavelmente já tem internamente as
> funções de **Assuntos Regulamentares, Farmacovigilância, Assuntos Médicos e Proteção de
> Dados**. O passo mais rápido é levar este checklist a esses departamentos.

---

## A. É um dispositivo médico? (MDR — Reg. UE 2017/745)

Esta é a **primeira decisão**, porque condiciona tudo o resto.

- [ ] **Definir a "finalidade pretendida"** (intended purpose) da app por escrito, com rigor.
- [ ] Avaliar se essa finalidade qualifica a app como **software como dispositivo médico**
      (orientação MDCG 2019-11). Regra prática:
  - Apenas **registar, lembrar e educar** → tende a *não* ser dispositivo médico.
  - **Diagnosticar, decidir, recomendar dose/tratamento ou interpretar sintomas
    clinicamente** → tende a *ser* dispositivo médico.
- [ ] Decidir conscientemente de que lado a app fica e desenhar as funcionalidades de
      acordo (a demo atual foi feita de propósito do lado "bem-estar/educação": não
      diagnostica, não tria, não decide doses).
- [ ] Se for dispositivo médico: classificação de risco, avaliação de conformidade,
      **marcação CE**, sistema de gestão da qualidade (ISO 13485) e avaliação clínica.
- [ ] **Responsável:** consultor/área de Assuntos Regulamentares de dispositivos médicos.

---

## B. Dados pessoais de saúde (RGPD)

Os dados de saúde são **categoria especial** (Art. 9) — proibidos por defeito, salvo
exceção. Pontos a tratar:

- [ ] **Base legal** (Art. 6) + exceção do Art. 9 — para uma app ao consumidor, a via
      habitual é o **consentimento explícito** (Art. 9(2)(a)).
- [ ] **Consentimento** explícito, livre, informado, específico e **revogável**, separado
      dos termos de utilização.
- [ ] **Política de privacidade** clara e acessível (transparência, Art. 13/14).
- [ ] **Avaliação de Impacto sobre a Proteção de Dados (DPIA)** — obrigatória para
      tratamento em larga escala de dados de saúde (Art. 35).
- [ ] **Nomear DPO** (Encarregado de Proteção de Dados) — muito provavelmente obrigatório
      (Art. 37).
- [ ] **Minimização** dos dados, **limitação da finalidade** e **prazos de conservação**
      definidos.
- [ ] **Direitos dos titulares** previstos na app (acesso, retificação, apagamento,
      portabilidade, retirar consentimento).
- [ ] **Segurança** (Art. 32): encriptação em trânsito e em repouso, controlo de acessos,
      registos de auditoria.
- [ ] **Subcontratantes** (Art. 28): contrato de tratamento de dados (DPA) com o
      fornecedor de infraestrutura; **dados alojados na UE**; verificar transferências
      internacionais.
- [ ] **Plano de resposta a violações de dados** (notificação em 72h).
- [ ] **Definir a entidade responsável pelo tratamento** (data controller) — quem é,
      juridicamente? (ex.: Tecnimede).
- [ ] Autoridade de controlo em Portugal: **CNPD**.
- [ ] **Responsável:** jurista/DPO especializado em proteção de dados de saúde.

---

## C. Validação clínica do conteúdo

- [ ] Todo o conteúdo de saúde (dicas, metas, textos) **revisto e aprovado por responsável
      clínico identificado**.
- [ ] Fontes e evidência documentadas.
- [ ] Processo de **atualização e versionamento** do conteúdo clínico.
- [ ] **Responsável:** responsável clínico / Assuntos Médicos.

---

## D. Alegações de produtos e publicidade

- [ ] **Alegações nutricionais e de saúde** (Reg. CE 1924/2006): apenas alegações
      autorizadas; manter linguagem **descritiva** (já aplicado na demo).
- [ ] **Suplementos alimentares**: rotulagem e notificação conforme regras nacionais.
- [ ] **Publicidade de medicamentos**: semaglutido/tirzepatida são medicamentos sujeitos a
      receita — a publicidade ao **público** é restringida. A app **não deve promover os
      medicamentos GLP-1** ao público geral. Validar todos os textos sob esta ótica.
- [ ] Se houver **venda/encaminhamento** para produtos: regras de comércio eletrónico,
      transparência e gestão de conflitos de interesse.
- [ ] **Responsável:** Assuntos Regulamentares + jurídico.

---

## E. Governação e organização

- [ ] Termos e Condições, Política de Privacidade e Política de Cookies.
- [ ] Acessibilidade.
- [ ] Plano de segurança e de manutenção contínua.
- [ ] Definição de quem opera e mantém o serviço a longo prazo.

---

## Ordem sugerida

1. **Finalidade pretendida + decisão MDR** (Bloco A) — condiciona tudo.
2. **Entidade responsável + DPO** (Bloco B).
3. **DPIA** (Bloco B).
4. **Consentimento + política de privacidade** (Bloco B).
5. **Validação clínica do conteúdo** (Bloco C).
6. **Infraestrutura na UE + DPA com fornecedor** (Bloco B).
7. **Só depois:** construção do produto com dados reais.

---

## O que fica do meu lado (quando os blocos acima estiverem fechados)

A parte técnica está pronta a arrancar assim que estes pré-requisitos forem decididos:
backend gerido (ex.: Supabase, região UE) com login real, base de dados, encriptação e
painel de gestão — ligado ao frontend atual. Tudo implementado e mantido a partir do chat,
sem necessidade de programares.

_Documento de apoio. Última revisão alinhada com a secção 9 do briefing do protótipo._
