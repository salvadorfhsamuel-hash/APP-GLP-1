# GLP-1 Apoio · Protótipo de demonstração

Protótipo **navegável e mobile-first** de uma app de apoio a doentes em terapêutica com
agonistas GLP-1 (semaglutido / tirzepatida). Serve para **demonstrar o conceito a um
parceiro** e sustentar o business case.

> ⚠️ **DEMO · Dados fictícios.** Não é um produto. Não tem doentes reais, dados reais,
> backend, base de dados nem autenticação. Todo o conteúdo clínico é **ilustrativo** e não
> constitui aconselhamento médico.

## Correr localmente

```bash
npm install
npm run dev      # abre em http://localhost:5173
```

Build de produção (estático, abrível por link/QR):

```bash
npm run build
npm run preview
```

O `dist/` resultante é 100% estático e pode ser alojado em qualquer hosting estático.
Como usa `HashRouter` e `base: './'`, funciona em qualquer subdiretório, ideal para
partilhar por **link ou QR code**.

## Stack

- **React + Vite + TypeScript + Tailwind**, mobile-first.
- Apresentado dentro de uma **moldura de telemóvel** (~390×844) em desktop; ocupa o ecrã
  todo em telemóvel.
- **PWA**: `manifest.webmanifest` + theme color para o efeito "instalado".
- Ícones: `lucide-react`. Gráficos: `recharts`.
- Tipografia bundled localmente (`@fontsource/bitter`, `@fontsource/montserrat`) —
  **sem dependências de rede em runtime**.
- Estado em memória + `localStorage` (chave `glp1-demo-state-v1`) só para persistir a
  sessão da demo. Botão **"Repor dados da demo"** no separador *Mais*.

## Branding (Tecnimede)

- **Logótipo**: SVG **oficial** da Tecnimede, em quatro variantes localizadas em `public/`:
  - `tecnimede-logo.svg` · marca (octógono+T) em navy
  - `tecnimede-logo-white.svg` · marca em branco (para fundos escuros)
  - `tecnimede-lockup.svg` · lockup completo (marca + "TECNIMEDE / Consumer Healthcare") navy
  - `tecnimede-lockup-white.svg` · lockup completo em branco

  O componente `<Logo />` (em `src/components/Logo.tsx`) escolhe o ficheiro certo
  via `variant` (`'mark' | 'lockup'`) × `tone` (`'navy' | 'white'`).
- **Paleta**: navy `#141B4D` (âncora — alinhado com o logótipo) · gold `#F5BC1F` (CTAs)
  · lavanda · azul céu · verde fresco · magenta (acentos suaves, inspirados nas
  *Theme Colors* do guia visual Tecnimede).
- **Tipografia**: Montserrat única (400→800). A hierarquia faz-se por peso.

## Estrutura / navegação

A app é o **hub central** do ecossistema. Bottom navigation:
**Início · Sintomas · Nutrição · Progresso · Mais**.

### Módulos da v1

| Módulo | O que faz |
|---|---|
| **Início (hub)** | Próxima dose, resumo do dia, atalhos e secção *"Para a tua fase"* (cross-sell contextual). |
| **Sintomas** | Registo (náusea, obstipação, vómitos, fadiga, perda de apetite) com severidade 0–3 + nota; tendência por sintoma; painel de **dicas de gestão** + cross-sell controlado. |
| **Nutrição** | Log de refeições com foco em **proteína**, tracker de **hidratação**, metas **ilustrativas** e referências de nutrição (proteína ≈1,2 g/kg/dia; multivitamínico 150–200% VRN; creatina ≈3 g/dia). |
| **Progresso** | Evolução de peso, sintomas, hidratação e adesão (gráficos). |
| **Dose / Lembretes** | Dose **semanal** (dia + hora), notificação simulada, registo de toma e *streak*. |
| **Mais** | Restantes serviços do ecossistema como *placeholders* navegáveis ("em breve"). |

### Serviços do ecossistema (placeholders)

QR Educational Hub · Pharmacy GLP-1 Care Point · GLP-1 Start Kit · Nutrition Support
Program · Maintenance Program · Psychological Support Service.

### Cross-sell controlado

Apenas produtos **"Proceed"**, com linguagem **descritiva** (Reg. CE 1924/2006), nunca
terapêutica, sempre com disclaimer *"Fala com o teu farmacêutico ou médico antes de
iniciar."*:

- Perda muscular / fadiga → **Proteína** (a partir de ~3 meses).
- Sintomas GI → **Probiótico + Fibra**.
- Manutenção / pós-GLP-1 → **Glucomanano**.
- Saúde óssea (esp. mulheres na menopausa) → **Vitamina D (+K)**.
- **Multivitamínico** apresentado apenas como *"em avaliação"*.
- Os produtos *"Do not proceed"* **não** são incluídos.

## Guardrails (não-negociáveis)

1. 100% front-end. Sem backend / BD / autenticação real.
2. Sem dados pessoais reais — tudo *mock*.
3. Badge **"DEMO · Dados fictícios"** persistente em toda a app.
4. Conteúdo clínico ilustrativo, com disclaimer em todas as secções de saúde.
5. Sem alegações de saúde não autorizadas.
6. Sem diagnóstico ou triagem clínica — a app sugere, regista e educa.

## Fora de âmbito desta v1 (decidir na fase pós-parceiro)

Se o parceiro avançar, estes pontos tornam-se **bloqueadores** e exigem decisão antes de
produto:

- Qualificação como **dispositivo médico** (MDR, Reg. UE 2017/745).
- **Base legal e consentimento** para dados de saúde (RGPD Art. 9).
- **Validação clínica** de todo o conteúdo por responsável clínico identificado.

## Estrutura de pastas

```
src/
  components/   PhoneFrame, AppShell, DemoBadge, BottomNav, ProductCard, ui
  data/         types, content (mock), products (lógica de cross-sell)
  lib/          utilitários de data
  pages/        Onboarding, Dashboard, Symptoms, Nutrition, Progress, Dose, Products, More, ServiceDetail
  store/        AppStore (context + localStorage), seed (dados fictícios)
```
