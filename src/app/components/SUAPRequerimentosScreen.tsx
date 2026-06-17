interface SUAPRequerimentosProps {
  onMenuClick?: (item: string) => void;
  onAction?: (action: string) => void;
}

export function SUAPRequerimentosScreen({ onMenuClick, onAction }: SUAPRequerimentosProps) {
  return (
    <div className="flex h-full w-full text-[13px]" style={{ fontFamily: "'Open Sans', Arial, sans-serif" }}>
      {/* Sidebar */}
      <SUAPSidebar activeSection="requerimentos" onMenuClick={onMenuClick} />

      {/* Main Content */}
      <div style={{ flex: 1, background: "#f5f5f5", overflowY: "auto", padding: "20px 24px" }}>
        {/* Breadcrumb */}
        <div style={{ fontSize: 11, color: "#888", marginBottom: 4 }}>
          <span style={{ color: "#5cb85c" }}>Início</span> » <span style={{ color: "#5cb85c" }}>Requerimentos</span>
        </div>
        {/* Title + Actions */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
          <h1 style={{ fontSize: 22, fontWeight: 400, color: "#333", margin: 0 }}>Requerimentos</h1>
          <div style={{ display: "flex", gap: 8 }}>
            <button
              onClick={() => onAction?.("adicionar-requerimento")}
              style={{ background: "#5cb85c", color: "#fff", border: "none", borderRadius: 20, padding: "7px 16px", fontSize: 12, cursor: "pointer", fontWeight: 600 }}
            >
              Adicionar Requerimento
            </button>
            <button style={{ background: "#5bc0de", color: "#fff", border: "none", borderRadius: 20, padding: "7px 12px", fontSize: 12, cursor: "pointer" }}>
              ? Ajuda
            </button>
          </div>
        </div>

        {/* Filters */}
        <div style={{ background: "#fff", border: "1px solid #ddd", borderRadius: 4, padding: 16, marginBottom: 16 }}>
          <div style={{ display: "flex", gap: 16, alignItems: "flex-end" }}>
            <div>
              <div style={{ fontSize: 11, color: "#666", marginBottom: 4 }}>Buscar:</div>
              <div style={{ display: "flex", gap: 4 }}>
                <input style={{ border: "1px solid #5cb85c", borderRadius: 3, padding: "4px 8px", fontSize: 12, outline: "none", width: 200 }} />
                <button style={{ background: "#888", color: "#fff", border: "none", padding: "4px 12px", borderRadius: 3, fontSize: 12, cursor: "pointer" }}>Ir</button>
              </div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: "#666", marginBottom: 4 }}>Filtrar por Tipo de Processo:</div>
              <select style={{ border: "1px solid #ddd", borderRadius: 3, padding: "4px 8px", fontSize: 12, color: "#333" }}>
                <option>Todos</option>
              </select>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 4, marginBottom: 12 }}>
          <button style={{ background: "#fff", border: "1px solid #ddd", borderRadius: 3, padding: "4px 12px", fontSize: 12, color: "#5cb85c", cursor: "pointer" }}>2025</button>
          <button style={{ background: "#fff", border: "1px solid #ddd", borderRadius: 3, padding: "4px 12px", fontSize: 12, color: "#5cb85c", cursor: "pointer" }}>2026</button>
        </div>

        {/* Count */}
        <div style={{ fontSize: 12, color: "#666", marginBottom: 8 }}>Mostrando 3 Requerimentos</div>

        {/* Table */}
        <div style={{ background: "#fff", border: "1px solid #ddd", borderRadius: 4, overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
            <thead>
              <tr style={{ background: "#f5f5f5", borderBottom: "2px solid #ddd" }}>
                <th style={{ padding: "8px 10px", textAlign: "left", color: "#5cb85c", fontWeight: 600, width: 30 }}>#</th>
                <th style={{ padding: "8px 10px", textAlign: "left", color: "#5cb85c", fontWeight: 600 }}>Identificador</th>
                <th style={{ padding: "8px 10px", textAlign: "left", color: "#5cb85c", fontWeight: 600 }}>Tipo de Processo</th>
                <th style={{ padding: "8px 10px", textAlign: "left", color: "#5cb85c", fontWeight: 600 }}>Assunto</th>
                <th style={{ padding: "8px 10px", textAlign: "left", color: "#5cb85c", fontWeight: 600 }}>Data/Hora Iniciado</th>
                <th style={{ padding: "8px 10px", textAlign: "left", color: "#5cb85c", fontWeight: 600 }}>Situação</th>
                <th style={{ padding: "8px 10px", textAlign: "left", color: "#5cb85c", fontWeight: 600 }}>Processo</th>
              </tr>
            </thead>
            <tbody>
              {[
                { id: "270987", tipo: "Trancamento voluntário de disciplina", assunto: "Trancamento da disciplina Matemática Aplicada à computação", data: "17/03/2026 11:08", situacao: "Processo criado em 17/03/2026 às 11:08:36", processo: "23799.000389.2026-05" },
                { id: "248022", tipo: "Trancamento voluntário de disciplina", assunto: "Requerimento de trancamento da disciplina de jogos digitais", data: "15/09/2025 12:40", situacao: "Processo criado em 15/09/2025 às 12:40:47", processo: "23799.000719.2025-73" },
                { id: "230286", tipo: "Ajuste de matrícula", assunto: "Ajuste de Matrícula após o prazo estipulado", data: "02/04/2025 10:22", situacao: "Processo criado em 02/04/2025 às 10:23:21", processo: "23799.000335.2025-51" },
              ].map((row, i) => (
                <tr key={i} style={{ borderBottom: "1px solid #eee" }}>
                  <td style={{ padding: "8px 10px", color: "#888" }}>🔍</td>
                  <td style={{ padding: "8px 10px", color: "#5cb85c" }}>{row.id}</td>
                  <td style={{ padding: "8px 10px", color: "#333" }}>{row.tipo}</td>
                  <td style={{ padding: "8px 10px", color: "#333" }}>{row.assunto}</td>
                  <td style={{ padding: "8px 10px", color: "#333" }}>{row.data}</td>
                  <td style={{ padding: "8px 10px" }}>
                    <span style={{ background: "#d4edda", color: "#155724", padding: "2px 8px", borderRadius: 3, fontSize: 11 }}>{row.situacao}</span>
                  </td>
                  <td style={{ padding: "8px 10px", color: "#333", fontSize: 11 }}>{row.processo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ fontSize: 12, color: "#666", marginTop: 8 }}>Mostrando 3 Requerimentos</div>
      </div>
    </div>
  );
}

function SUAPSidebar({ activeSection, onMenuClick }: { activeSection: string; onMenuClick?: (item: string) => void }) {
  return (
    <div style={{ width: 190, minWidth: 190, background: "#2d2d2d", color: "#ccc", display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "14px 16px", borderBottom: "1px solid #444" }}>
        <span style={{ color: "#fff", fontSize: 20, fontWeight: 700, letterSpacing: 1 }}>suap</span>
      </div>
      <div style={{ padding: "10px 12px", display: "flex", alignItems: "center", gap: 8, borderBottom: "1px solid #3a3a3a" }}>
        <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#555", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "#fff" }}>LR</div>
        <span style={{ color: "#ddd", fontSize: 12 }}>Luiz Rocha</span>
      </div>
      <div style={{ padding: "8px 12px", borderBottom: "1px solid #3a3a3a" }}>
        <input placeholder="Buscar item de Menu" style={{ width: "100%", background: "#3a3a3a", border: "none", borderRadius: 3, padding: "4px 8px", color: "#ccc", fontSize: 11, outline: "none" }} />
      </div>
      <div style={{ overflowY: "auto", flex: 1, fontSize: 11 }}>
        <div style={{ padding: "9px 12px", color: "#bbb", fontWeight: 600, letterSpacing: 0.5 }}>🏠 INÍCIO</div>
        <div style={{ padding: "9px 12px", background: "#1a1a1a", borderLeft: "3px solid #5cb85c", color: "#fff", fontWeight: 600, letterSpacing: 0.5 }}>⚙️ ADMINISTRAÇÃO ▼</div>
        <div style={{ background: "#222" }}>
          <div style={{ padding: "7px 12px 7px 28px", color: "#aaa" }}>▶ Boletins de Serviço</div>
          <div style={{ padding: "7px 12px 7px 28px", color: "#aaa" }}>▶ Cadastros</div>
          <div style={{ padding: "7px 12px 7px 28px", color: "#aaa" }}>▶ Documentos Eletrônicos</div>
          <div style={{ padding: "7px 12px 7px 28px", color: "#5cb85c" }}>▼ Processos Eletrônicos</div>
          <div style={{ background: "#1a1a1a" }}>
            <div style={{ padding: "6px 12px 6px 44px", color: "#888" }}>Processos</div>
            <div style={{ padding: "6px 12px 6px 44px", color: "#5cb85c", background: "#111" }}>Requerimentos</div>
          </div>
          <div style={{ padding: "7px 12px 7px 28px", color: "#aaa" }}>▶ Protocolo</div>
        </div>
        {["ATIVIDADES ESTUDANTIS", "CENTRAL DE SERVIÇOS", "ENSINO", "EXTENSÃO", "GESTÃO DE PESSOAS", "PESQUISA", "SAÚDE"].map(item => (
          <div key={item} style={{ padding: "9px 12px", color: "#bbb", fontWeight: 600, letterSpacing: 0.5, fontSize: 10 }}>📋 {item}</div>
        ))}
        <div style={{ padding: "9px 12px", color: "#e74c3c", fontWeight: 600, letterSpacing: 0.5, fontSize: 10 }}>🚪 SAIR</div>
      </div>
    </div>
  );
}
