import { useState } from "react";

interface SUAPHomeScreenProps {
  adminExpanded?: boolean;
  processosExpanded?: boolean;
  onMenuClick?: (item: string) => void;
  onHomeAction?: (item: string) => void;
}

export function SUAPHomeScreen({ adminExpanded, processosExpanded, onMenuClick, onHomeAction }: SUAPHomeScreenProps) {
  return (
    <div className="flex h-full w-full text-[13px]" style={{ fontFamily: "'Open Sans', Arial, sans-serif" }}>
      {/* Sidebar */}
      <div style={{ width: 190, minWidth: 190, background: "#2d2d2d", color: "#ccc", display: "flex", flexDirection: "column" }}>
        {/* Logo */}
        <div style={{ padding: "14px 16px", borderBottom: "1px solid #444" }}>
          <span style={{ color: "#fff", fontSize: 20, fontWeight: 700, letterSpacing: 1 }}>suap</span>
        </div>
        {/* User */}
        <div style={{ padding: "10px 12px", display: "flex", alignItems: "center", gap: 8, borderBottom: "1px solid #3a3a3a" }}>
          <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#555", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "#fff" }}>LR</div>
          <span style={{ color: "#ddd", fontSize: 12 }}>Luiz Rocha</span>
        </div>
        {/* Search */}
        <div style={{ padding: "8px 12px", borderBottom: "1px solid #3a3a3a" }}>
          <input placeholder="Buscar item de Menu" style={{ width: "100%", background: "#3a3a3a", border: "none", borderRadius: 3, padding: "4px 8px", color: "#ccc", fontSize: 11, outline: "none" }} />
        </div>
        {/* Menu */}
        <div style={{ overflowY: "auto", flex: 1 }}>
          <SidebarItem icon="🏠" label="INÍCIO" active={false} onClick={() => onMenuClick?.("inicio")} />
          <SidebarItem
            icon="⚙️"
            label="ADMINISTRAÇÃO"
            active={adminExpanded}
            expandable
            expanded={adminExpanded}
            onClick={() => onMenuClick?.("administracao")}
          />
          {adminExpanded && (
            <div style={{ background: "#222" }}>
              <SubItem label="Boletins de Serviço" onClick={() => onMenuClick?.("boletins")} />
              <SubItem label="Cadastros" onClick={() => onMenuClick?.("cadastros")} />
              <SubItem label="Documentos Eletrônicos" onClick={() => onMenuClick?.("documentos")} />
              <SubItem
                label="Processos Eletrônicos"
                expandable
                expanded={processosExpanded}
                onClick={() => onMenuClick?.("processos-eletronicos")}
                color="#5cb85c"
              />
              {processosExpanded && (
                <div style={{ background: "#1a1a1a" }}>
                  <SubSubItem label="Processos" onClick={() => onMenuClick?.("processos")} />
                  <SubSubItem label="Requerimentos" onClick={() => onMenuClick?.("requerimentos")} color="#5cb85c" />
                </div>
              )}
              <SubItem label="Protocolo" onClick={() => onMenuClick?.("protocolo")} />
            </div>
          )}
          <SidebarItem icon="👥" label="ATIVIDADES ESTUDANTIS" onClick={() => onMenuClick?.("atividades")} />
          <SidebarItem icon="📋" label="CENTRAL DE SERVIÇOS" onClick={() => onMenuClick?.("central")} />
          <SidebarItem icon="📚" label="ENSINO" onClick={() => onMenuClick?.("ensino")} />
          <SidebarItem icon="🔬" label="EXTENSÃO" onClick={() => onMenuClick?.("extensao")} />
          <SidebarItem icon="👤" label="GESTÃO DE PESSOAS" onClick={() => onMenuClick?.("gestao")} />
          <SidebarItem icon="🔍" label="PESQUISA" onClick={() => onMenuClick?.("pesquisa")} />
          <SidebarItem icon="🏥" label="SAÚDE" onClick={() => onMenuClick?.("saude")} />
          <SidebarItem icon="🚪" label="SAIR" color="#e74c3c" onClick={() => onMenuClick?.("sair")} />
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, background: "#f5f5f5", overflowY: "auto", padding: "24px 20px" }}>
        {/* Top icons */}
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 16, gap: 12 }}>
          <span style={{ fontSize: 18, color: "#888" }}>⊞</span>
          <span style={{ fontSize: 18, color: "#888", position: "relative" }}>
            🔔
            <span style={{ position: "absolute", top: -4, right: -6, background: "#e74c3c", color: "#fff", fontSize: 9, borderRadius: "50%", padding: "0 4px" }}>32</span>
          </span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20, marginBottom: 24 }}>
          <HomeSection title="ALUNO" items={["Meus Dados", "Locais e horários de aula", "Turmas virtuais"]} onItemClick={item => {
            if (item === "Meus Dados") onHomeAction?.("meus-dados");
          }} />
          <HomeSection title="SOLICITAR" items={["Atividade complementar", "Justificativa de falta", "Aproveitamento de estudo"]} prefix="+" />
          <HomeSection title="ESTÁGIO E TCC" items={["Estágios", "Ofertas de estágios", "Agenda de TCC's"]} />
          <HomeSection title="IMPRIMIR DOCUMENTOS" items={["Declaração de matrícula", "Relação de disciplinas matriculadas (RDM)", "Histórico escolar", "Boletim (2026.1)"]} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "3fr 1fr 1fr 1fr", gap: 20, marginBottom: 24 }}>
          <div>
            <SectionLabel>SERVIÇO SOCIAL</SectionLabel>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
              {["Realizar Caracterização Socioeconômica", "Inscrever-se em Programa Social", "Solicitar Atendimento Especial"].map(t => (
                <div key={t} style={{ background: "#fff", border: "1px solid #ddd", borderRadius: 4, padding: "16px 8px", textAlign: "center", color: "#5cb85c", fontSize: 11 }}>
                  <div style={{ fontSize: 24, marginBottom: 8, color: "#888" }}>☰</div>
                  {t}
                </div>
              ))}
            </div>
          </div>
          <div>
            <SectionLabel>AMBIENTES VIRTUAIS DE APRENDIZAGEM</SectionLabel>
            <div style={{ background: "#fff", border: "1px solid #ddd", borderRadius: 4, padding: 16, textAlign: "center", color: "#5cb85c", fontSize: 11 }}>
              <div style={{ fontSize: 24, marginBottom: 8, color: "#888" }}>🎓</div>
              Cursos Presenciais
            </div>
          </div>
          <div>
            <SectionLabel>GOOGLE SALA DE AULA</SectionLabel>
            <div style={{ background: "#fff", border: "1px solid #ddd", borderRadius: 4, padding: 16, textAlign: "center", fontSize: 11 }}>
              <div style={{ fontSize: 24, marginBottom: 8, color: "#888" }}>🎓</div>
              <div style={{ color: "#5cb85c" }}>Acessar o Google Sala de Aula</div>
              <div style={{ color: "#888", fontSize: 10 }}>artur.luiz@academico.ifpb.edu.br</div>
            </div>
          </div>
          <div>
            <SectionLabel>PROCESSO ELETRÔNICO</SectionLabel>
            <div style={{ fontSize: 11, lineHeight: 2 }}>
              <div style={{ color: "#5cb85c" }}>+ Adicionar Requerimento</div>
              <div style={{ color: "#5cb85c" }}>≡ Todos os Processos</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SidebarItem({ icon, label, active, expandable, expanded, onClick, color }: any) {
  return (
    <div
      onClick={onClick}
      style={{
        padding: "9px 12px",
        display: "flex",
        alignItems: "center",
        gap: 8,
        cursor: "pointer",
        background: active ? "#1a1a1a" : "transparent",
        borderLeft: active ? "3px solid #5cb85c" : "3px solid transparent",
        color: color || (active ? "#fff" : "#bbb"),
        fontSize: 11,
        fontWeight: 600,
        letterSpacing: 0.5,
      }}
    >
      <span>{icon}</span>
      <span style={{ flex: 1 }}>{label}</span>
      {expandable && <span style={{ fontSize: 10 }}>{expanded ? "▼" : "▶"}</span>}
    </div>
  );
}

function SubItem({ label, expandable, expanded, onClick, color }: any) {
  return (
    <div
      onClick={onClick}
      style={{
        padding: "7px 12px 7px 28px",
        display: "flex",
        alignItems: "center",
        cursor: "pointer",
        color: color || "#aaa",
        fontSize: 11,
        gap: 6,
      }}
    >
      <span style={{ flex: 1 }}>{label}</span>
      {expandable && <span style={{ fontSize: 10 }}>{expanded ? "▼" : "▶"}</span>}
    </div>
  );
}

function SubSubItem({ label, onClick, color }: any) {
  return (
    <div
      onClick={onClick}
      style={{
        padding: "6px 12px 6px 44px",
        cursor: "pointer",
        color: color || "#999",
        fontSize: 11,
      }}
    >
      {label}
    </div>
  );
}

function HomeSection({ title, items, prefix, onItemClick }: { title: string; items: string[]; prefix?: string; onItemClick?: (item: string) => void }) {
  return (
    <div>
      <SectionLabel>{title}</SectionLabel>
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {items.map(item => (
          <div key={item} onClick={() => onItemClick?.(item)} style={{ background: "#fff", border: "1px solid #e8e8e8", borderRadius: 2, padding: "5px 8px", color: "#5cb85c", fontSize: 11, cursor: "pointer" }}>
            {prefix && <span style={{ marginRight: 4, color: "#5cb85c" }}>{prefix}</span>}
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ fontSize: 10, color: "#999", fontWeight: 700, letterSpacing: 1, marginBottom: 8, textTransform: "uppercase" }}>
      {children}
    </div>
  );
}
