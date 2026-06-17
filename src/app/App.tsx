/* MARKER-MAKE-KIT-INVOKED */
import { useState, useCallback } from "react";
import { AnimatePresence } from "motion/react";
import { SUAPHomeScreen } from "./components/SUAPHomeScreen";
import { SUAPRequerimentosScreen } from "./components/SUAPRequerimentosScreen";
import { SUAPAdicionarScreen } from "./components/SUAPAdicionarScreen";
import { SUAPAlunoDadosScreen, SUAPCaracterizacaoScreen } from "./components/SUAPAlunoDadosScreen";
import { QuestFloatingButton } from "./components/QuestFloatingButton";
import { QuestPanel } from "./components/QuestPanel";
import { TutorialOverlay, TutorialStep } from "./components/TutorialOverlay";
import { StepFeedback } from "./components/StepFeedback";
import { MissionCompleteScreen } from "./components/MissionCompleteScreen";

type SUAPScreen = "home" | "home-admin" | "home-processos" | "requerimentos" | "adicionar" | "adicionar-modal" | "adicionar-filled" | "aluno-dados" | "aluno-dados-menu" | "aluno-dados-historico" | "aluno-dados-boletins" | "aluno-dados-renovacao" | "caracterizacao" | "caracterizacao-editada";
type AppMode = "browse" | "tutorial" | "mission-complete";
type PanelView = "welcome" | "missions" | "progress";
type MissionId = "trancamento-matricula" | "editar-caracterizacao" | "consultar-notas";

const TRANCAMENTO_STEPS: TutorialStep[] = [
  {
    stepNumber: 1,
    totalSteps: 7,
    title: "Menu Principal",
    instruction: 'No menu lateral, clique em "ADMINISTRAÇÃO" para expandir as opções administrativas.',
    highlight: { top: 183, left: 0, width: 190, height: 38 },
    tooltipPosition: "right",
  },
  {
    stepNumber: 2,
    totalSteps: 7,
    title: "Processos Eletrônicos",
    instruction: 'Ótimo! Agora clique em "Processos Eletrônicos" para ver as opções de processos.',
    highlight: { top: 305, left: 0, width: 190, height: 32 },
    tooltipPosition: "right",
  },
  {
    stepNumber: 3,
    totalSteps: 7,
    title: "Requerimentos",
    instruction: 'Clique em "Requerimentos" para acessar a lista de seus requerimentos.',
    highlight: { top: 379, left: 0, width: 190, height: 28 },
    tooltipPosition: "right",
  },
  {
    stepNumber: 4,
    totalSteps: 7,
    title: "Adicionar Requerimento",
    instruction: 'Clique no botão "Adicionar Requerimento" no canto superior direito da tela.',
    highlight: { top: 37, left: 1646, width: 174, height: 32 },
    tooltipPosition: "bottom",
  },
  {
    stepNumber: 5,
    totalSteps: 7,
    title: "Tipo de Processo",
    instruction: 'Clique em "Buscar" para selecionar o tipo de processo. Escolheremos "Trancamento voluntário de período letivo".',
    highlight: { top: 176, left: 747, width: 70, height: 29 },
    tooltipPosition: "bottom",
  },
  {
    stepNumber: 6,
    totalSteps: 7,
    title: "Selecionar Tipo",
    instruction: 'O campo de filtro mostra "tranca". Selecione "Trancamento voluntário de disciplina" e clique em "Confirmar".',
    highlight: { top: 543, left: 720, width: 472, height: 28 },
    tooltipPosition: "right",
  },
  {
    stepNumber: 7,
    totalSteps: 7,
    title: "Finalizar",
    instruction: 'Preencha o campo "Assunto" com uma descrição do seu pedido e clique em "Salvar" para concluir.',
    highlight: { top: 312, left: 435, width: 260, height: 30 },
    tooltipPosition: "bottom",
  },
];

const CARACTERIZACAO_STEPS: TutorialStep[] = [
  {
    stepNumber: 1,
    totalSteps: 5,
    title: "Meus Dados",
    instruction: 'Na página inicial, clique em "Meus Dados" na seção Aluno.',
    highlight: { top: 86, left: 210, width: 407, height: 30 },
    tooltipPosition: "bottom",
  },
  {
    stepNumber: 2,
    totalSteps: 5,
    title: "Editar",
    instruction: 'No canto superior direito, clique no botão "Editar" para abrir as opções disponíveis.',
    highlight: { top: 112, left: 1717, width: 62, height: 39 },
    tooltipPosition: "left",
  },
  {
    stepNumber: 3,
    totalSteps: 5,
    title: "Caracterização",
    instruction: 'Selecione a opção "Caracterização" no menu de edição.',
    highlight: { top: 153, left: 1702, width: 118, height: 28 },
    tooltipPosition: "left",
  },
  {
    stepNumber: 4,
    totalSteps: 5,
    title: "Alterar dados",
    instruction: "Faça a alteração necessária no formulário. Neste exemplo, atualize a renda bruta familiar.",
    highlight: { top: 155, left: 863, width: 118, height: 35 },
    tooltipPosition: "bottom",
    hideHighlight: true,
  },
  {
    stepNumber: 5,
    totalSteps: 5,
    title: "Salvar",
    instruction: 'Depois das alterações, role até o fim do formulário e clique em "Salvar".',
    highlight: { top: 806, left: 289, width: 68, height: 37 },
    tooltipPosition: "top",
    hideHighlight: true,
  },
];

const INFORMACOES_ACADEMICAS_STEPS: TutorialStep[] = [
  {
    stepNumber: 1,
    totalSteps: 4,
    title: "Meus Dados",
    instruction: 'Na página inicial, clique em "Meus Dados" na seção Aluno.',
    highlight: { top: 86, left: 210, width: 407, height: 30 },
    tooltipPosition: "bottom",
  },
  {
    stepNumber: 2,
    totalSteps: 4,
    title: "Histórico",
    instruction: 'Na área do aluno, clique na aba "Histórico" para consultar seu histórico acadêmico.',
    highlight: { top: 584, left: 708, width: 82, height: 38 },
    tooltipPosition: "top",
  },
  {
    stepNumber: 3,
    totalSteps: 4,
    title: "Boletins",
    instruction: 'Agora clique em "Boletins" para ver as notas e faltas do período atual.',
    highlight: { top: 584, left: 616, width: 80, height: 38 },
    tooltipPosition: "top",
  },
  {
    stepNumber: 4,
    totalSteps: 4,
    title: "Renovação de Matrícula",
    instruction: 'Por fim, abra "Pedidos de Renovação de Matrícula" para conferir a situação dos seus pedidos.',
    highlight: { top: 532, left: 1516, width: 258, height: 38 },
    tooltipPosition: "top",
    tooltipOffset: { y: -18 },
  },
];

const TRANCAMENTO_FEEDBACK_MESSAGES = [
  "Muito bem! Você abriu o menu de Administração.",
  "Perfeito! Processos Eletrônicos encontrado.",
  "Você encontrou a seção de Requerimentos!",
  "Ótimo! Agora você vai adicionar um requerimento.",
  "Certo! Vamos escolher o tipo de processo.",
  "Tipo selecionado com sucesso! Continue para finalizar a missão.",
  "Parabéns! Requerimento enviado com sucesso! 🎉",
];

const CARACTERIZACAO_FEEDBACK_MESSAGES = [
  'Você acessou a área "Meus Dados".',
  'Menu "Editar" aberto.',
  "Caracterização socioeconômica localizada.",
  "Alteração aplicada. Agora salve no final do formulário.",
  "Caracterização do aluno atualizada com sucesso!",
];

const INFORMACOES_ACADEMICAS_FEEDBACK_MESSAGES = [
  'Você acessou "Meus Dados".',
  "Histórico acadêmico localizado.",
  "Boletins do período encontrados.",
  "Pedidos de renovação de matrícula conferidos com sucesso!",
];

const TRANCAMENTO_SCREEN_FOR_STEP: SUAPScreen[] = [
  "home",
  "home-admin",
  "home-processos",
  "requerimentos",
  "adicionar",
  "adicionar-modal",
  "adicionar-filled",
];

const CARACTERIZACAO_SCREEN_FOR_STEP: SUAPScreen[] = [
  "home",
  "aluno-dados",
  "aluno-dados-menu",
  "caracterizacao",
  "caracterizacao-editada",
];

const INFORMACOES_ACADEMICAS_SCREEN_FOR_STEP: SUAPScreen[] = [
  "home",
  "aluno-dados",
  "aluno-dados-historico",
  "aluno-dados-boletins",
];

const MISSION_CONFIG: Record<MissionId, {
  steps: TutorialStep[];
  feedback: string[];
  screens: SUAPScreen[];
  completeTitle: string;
  xp: number;
}> = {
  "trancamento-matricula": {
    steps: TRANCAMENTO_STEPS,
    feedback: TRANCAMENTO_FEEDBACK_MESSAGES,
    screens: TRANCAMENTO_SCREEN_FOR_STEP,
    completeTitle: "Abrir Requerimento de Trancamento de Matrícula",
    xp: 150,
  },
  "editar-caracterizacao": {
    steps: CARACTERIZACAO_STEPS,
    feedback: CARACTERIZACAO_FEEDBACK_MESSAGES,
    screens: CARACTERIZACAO_SCREEN_FOR_STEP,
    completeTitle: "Editar Caracterização do Aluno",
    xp: 100,
  },
  "consultar-notas": {
    steps: INFORMACOES_ACADEMICAS_STEPS,
    feedback: INFORMACOES_ACADEMICAS_FEEDBACK_MESSAGES,
    screens: INFORMACOES_ACADEMICAS_SCREEN_FOR_STEP,
    completeTitle: "Consultar Informações Acadêmicas",
    xp: 60,
  },
};

export default function App() {
  const [suapScreen, setSuapScreen] = useState<SUAPScreen>("home");
  const [mode, setMode] = useState<AppMode>("browse");
  const [panelOpen, setPanelOpen] = useState(false);
  const [panelView, setPanelView] = useState<PanelView>("welcome");
  const [tutorialStep, setTutorialStep] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState("");
  const [completedMissions, setCompletedMissions] = useState<string[]>([]);
  const [currentMission, setCurrentMission] = useState<MissionId>("trancamento-matricula");
  const [userXP, setUserXP] = useState(0);
  const [assunto, setAssunto] = useState("");
  const [caracterizacaoChanged, setCaracterizacaoChanged] = useState(false);

  const userLevel = userXP >= 200 ? 2 : 1;
  const activeMission = MISSION_CONFIG[currentMission];
  const activeStep = activeMission.steps[tutorialStep];

  const startMission = useCallback((missionId: string = "trancamento-matricula") => {
    const nextMission = missionId in MISSION_CONFIG ? missionId as MissionId : "trancamento-matricula";
    const config = MISSION_CONFIG[nextMission];
    setCurrentMission(nextMission);
    setTutorialStep(0);
    setSuapScreen(config.screens[0]);
    setMode("tutorial");
    setPanelOpen(false);
    setAssunto("");
    setCaracterizacaoChanged(false);
  }, []);

  const showFeedbackFor = useCallback((msg: string, callback?: () => void) => {
    setFeedbackMsg(msg);
    setShowFeedback(true);
    setTimeout(() => {
      setShowFeedback(false);
      setTimeout(() => callback?.(), 100);
    }, 1800);
  }, []);

  const handleNext = useCallback(() => {
    const msg = activeMission.feedback[tutorialStep];
    if (currentMission === "editar-caracterizacao" && tutorialStep === 3) {
      setCaracterizacaoChanged(true);
    }
    if (tutorialStep === activeMission.steps.length - 1) {
      showFeedbackFor(msg, () => {
        const alreadyCompleted = completedMissions.includes(currentMission);
        setCompletedMissions(prev =>
          prev.includes(currentMission) ? prev : [...prev, currentMission]
        );
        if (!alreadyCompleted) {
          setUserXP(prev => prev + activeMission.xp);
        }
        setMode("mission-complete");
      });
    } else {
      const nextStep = tutorialStep + 1;
      showFeedbackFor(msg, () => {
        setTutorialStep(nextStep);
        setSuapScreen(activeMission.screens[nextStep]);
      });
    }
  }, [activeMission, completedMissions, currentMission, tutorialStep, showFeedbackFor]);

  const handleBack = useCallback(() => {
    if (tutorialStep > 0) {
      const prev = tutorialStep - 1;
      setTutorialStep(prev);
      setSuapScreen(activeMission.screens[prev]);
    }
  }, [activeMission, tutorialStep]);

  const handleSkip = useCallback(() => {
    setMode("browse");
    setSuapScreen("home");
    setTutorialStep(0);
    setPanelOpen(true);
    setPanelView("missions");
  }, []);

  const handleSUAPAction = useCallback((action: string) => {
    if (action === "buscar" && suapScreen === "adicionar") {
      setSuapScreen("adicionar-modal");
    } else if (action === "confirmar-modal" || action.startsWith("select-")) {
      setSuapScreen("adicionar-filled");
    } else if (action === "close-modal") {
      setSuapScreen("adicionar");
    }
  }, [suapScreen]);

  const renderSUAP = () => {
    if (suapScreen === "home") {
      return (
        <SUAPHomeScreen adminExpanded={false} processosExpanded={false}
          onMenuClick={a => { if (mode === "tutorial" && currentMission === "trancamento-matricula" && tutorialStep === 0 && a === "administracao") handleNext(); }}
          onHomeAction={a => { if (mode === "tutorial" && (currentMission === "editar-caracterizacao" || currentMission === "consultar-notas") && tutorialStep === 0 && a === "meus-dados") handleNext(); }} />
      );
    }
    if (suapScreen === "home-admin") {
      return (
        <SUAPHomeScreen adminExpanded={true} processosExpanded={false}
          onMenuClick={a => { if (mode === "tutorial" && tutorialStep === 1 && a === "processos-eletronicos") handleNext(); }} />
      );
    }
    if (suapScreen === "home-processos") {
      return (
        <SUAPHomeScreen adminExpanded={true} processosExpanded={true}
          onMenuClick={a => { if (mode === "tutorial" && tutorialStep === 2 && a === "requerimentos") handleNext(); }} />
      );
    }
    if (suapScreen === "requerimentos") {
      return (
        <SUAPRequerimentosScreen
          onAction={a => { if (mode === "tutorial" && tutorialStep === 3 && a === "adicionar-requerimento") handleNext(); }} />
      );
    }
    if (suapScreen === "adicionar") {
      return (
        <SUAPAdicionarScreen showModal={false} tipoProcesso="" onAction={a => {
          handleSUAPAction(a);
          if (mode === "tutorial" && tutorialStep === 4 && a === "buscar") handleNext();
        }} assunto={assunto} onAssuntoChange={setAssunto} />
      );
    }
    if (suapScreen === "adicionar-modal") {
      return (
        <SUAPAdicionarScreen showModal={true} tipoProcesso="" onAction={a => {
          handleSUAPAction(a);
          if (mode === "tutorial" && tutorialStep === 5 && (a === "confirmar-modal" || a.startsWith("select-"))) handleNext();
        }} assunto={assunto} onAssuntoChange={setAssunto} />
      );
    }
    if (suapScreen === "adicionar-filled") {
      return (
        <SUAPAdicionarScreen showModal={false} tipoProcesso="Trancamento voluntário de período letivo"
          onAction={handleSUAPAction} assunto={assunto} onAssuntoChange={setAssunto} />
      );
    }
    if (suapScreen === "aluno-dados") {
      return (
        <SUAPAlunoDadosScreen
          editMenuOpen={false}
          onAction={a => {
            if (mode === "tutorial" && currentMission === "editar-caracterizacao" && tutorialStep === 1 && a === "editar-menu") handleNext();
            if (mode === "tutorial" && currentMission === "consultar-notas" && tutorialStep === 1 && a === "tab-historico") handleNext();
          }}
        />
      );
    }
    if (suapScreen === "aluno-dados-menu") {
      return (
        <SUAPAlunoDadosScreen
          editMenuOpen
          onAction={a => { if (mode === "tutorial" && currentMission === "editar-caracterizacao" && tutorialStep === 2 && a === "caracterizacao") handleNext(); }}
        />
      );
    }
    if (suapScreen === "caracterizacao" || suapScreen === "caracterizacao-editada") {
      return (
        <SUAPCaracterizacaoScreen
          changed={caracterizacaoChanged || suapScreen === "caracterizacao-editada"}
          onRendaChange={() => {
            setCaracterizacaoChanged(true);
            if (mode === "tutorial" && currentMission === "editar-caracterizacao" && tutorialStep === 3) handleNext();
          }}
          onAction={a => { if (mode === "tutorial" && currentMission === "editar-caracterizacao" && tutorialStep === 4 && a === "salvar-caracterizacao") handleNext(); }}
        />
      );
    }
    if (suapScreen === "aluno-dados-historico") {
      return (
        <SUAPAlunoDadosScreen
          activeTab="Histórico"
          onAction={a => { if (mode === "tutorial" && currentMission === "consultar-notas" && tutorialStep === 2 && a === "tab-boletins") handleNext(); }}
        />
      );
    }
    if (suapScreen === "aluno-dados-boletins") {
      return (
        <SUAPAlunoDadosScreen
          activeTab="Boletins"
          onAction={a => {
            if (mode === "tutorial" && currentMission === "consultar-notas" && tutorialStep === 3 && a === "tab-renovacao") {
              setSuapScreen("aluno-dados-renovacao");
              handleNext();
            }
          }}
        />
      );
    }
    if (suapScreen === "aluno-dados-renovacao") {
      return <SUAPAlunoDadosScreen activeTab="Pedidos de Renovação de Matrícula 4" />;
    }
  };

  return (
    <div style={{ width: "100vw", height: "100vh", position: "relative", overflow: "hidden", fontFamily: "'Inter', 'Open Sans', Arial, sans-serif" }}>
      {/* SUAP Interface */}
      <div style={{ width: "100%", height: "100%", position: "relative" }}>
        {renderSUAP()}
      </div>

      {/* Tutorial overlay (spotlight + tooltip) */}
      {mode === "tutorial" && !showFeedback && (
        <TutorialOverlay
          step={activeStep}
          onNext={handleNext}
          onBack={handleBack}
          onSkip={handleSkip}
        />
      )}

      {/* Step completion feedback */}
      <StepFeedback message={feedbackMsg} visible={showFeedback} onDismiss={() => setShowFeedback(false)} />

      {/* Mission complete */}
      {mode === "mission-complete" && (
        <MissionCompleteScreen
          missionTitle={activeMission.completeTitle}
          xpEarned={activeMission.xp}
          totalXP={userXP}
          userLevel={userLevel}
          onNewMission={() => { setMode("browse"); setSuapScreen("home"); setPanelOpen(true); setPanelView("missions"); }}
          onBackToSUAP={() => {
            setMode("browse");
            setSuapScreen(currentMission === "editar-caracterizacao" ? "caracterizacao-editada" : currentMission === "consultar-notas" ? "aluno-dados-renovacao" : "requerimentos");
          }}
        />
      )}

      {/* Quest side panel */}
      <AnimatePresence>
        {panelOpen && mode === "browse" && (
          <QuestPanel
            view={panelView}
            onStartMission={startMission}
            onViewChange={setPanelView}
            completedMissions={completedMissions}
            currentMission={mode === "tutorial" ? currentMission : undefined}
            userLevel={userLevel}
            userXP={userXP}
            totalXP={310}
          />
        )}
      </AnimatePresence>

      {/* Floating button */}
      {mode !== "mission-complete" && (
        <QuestFloatingButton
          onClick={() => {
            if (mode === "tutorial") handleSkip();
            else setPanelOpen(o => !o);
          }}
          isOpen={panelOpen && mode === "browse"}
          userLevel={userLevel}
          xp={userXP}
        />
      )}
    </div>
  );
}
