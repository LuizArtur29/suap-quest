interface SUAPAdicionarProps {
  showModal?: boolean;
  tipoProcesso?: string;
  onAction?: (action: string) => void;
  assunto?: string;
  onAssuntoChange?: (v: string) => void;
}

export function SUAPAdicionarScreen({ showModal, tipoProcesso, onAction, assunto, onAssuntoChange }: SUAPAdicionarProps) {
  return (
    <div className="flex h-full w-full text-[13px]" style={{ fontFamily: "'Open Sans', Arial, sans-serif", position: "relative" }}>
      {/* Sidebar */}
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
          <div style={{ padding: "9px 12px", color: "#bbb", fontWeight: 600 }}>🏠 INÍCIO</div>
          <div style={{ padding: "9px 12px", background: "#1a1a1a", borderLeft: "3px solid #5cb85c", color: "#fff", fontWeight: 600 }}>⚙️ ADMINISTRAÇÃO ▼</div>
          <div style={{ background: "#222" }}>
            <div style={{ padding: "7px 12px 7px 28px", color: "#aaa" }}>▶ Boletins de Serviço</div>
            <div style={{ padding: "7px 12px 7px 28px", color: "#aaa" }}>▶ Cadastros</div>
            <div style={{ padding: "7px 12px 7px 28px", color: "#aaa" }}>▶ Documentos Eletrônicos</div>
            <div style={{ padding: "7px 12px 7px 28px", color: "#5cb85c" }}>▼ Processos Eletrônicos</div>
            <div style={{ background: "#1a1a1a" }}>
              <div style={{ padding: "6px 12px 6px 44px", color: "#888" }}>Processos</div>
              <div style={{ padding: "6px 12px 6px 44px", color: "#5cb85c" }}>Requerimentos</div>
            </div>
            <div style={{ padding: "7px 12px 7px 28px", color: "#aaa" }}>▶ Protocolo</div>
          </div>
          {["ATIVIDADES ESTUDANTIS", "CENTRAL DE SERVIÇOS", "ENSINO", "EXTENSÃO", "GESTÃO DE PESSOAS", "PESQUISA", "SAÚDE"].map(item => (
            <div key={item} style={{ padding: "9px 12px", color: "#bbb", fontWeight: 600, fontSize: 10 }}>📋 {item}</div>
          ))}
          <div style={{ padding: "9px 12px", color: "#e74c3c", fontWeight: 600, fontSize: 10 }}>🚪 SAIR</div>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, background: "#f5f5f5", overflowY: "auto", padding: "20px 24px", position: "relative" }}>
        {/* Breadcrumb */}
        <div style={{ fontSize: 11, color: "#888", marginBottom: 4 }}>
          <span style={{ color: "#5cb85c" }}>Início</span> » <span style={{ color: "#5cb85c" }}>Requerimentos</span> » <span style={{ color: "#5cb85c" }}>Adicionar requerimento</span>
        </div>
        <h1 style={{ fontSize: 22, fontWeight: 400, color: "#333", margin: "0 0 20px 0" }}>Adicionar requerimento</h1>

        {/* Alert */}
        <div style={{ background: "#fff8e1", border: "1px solid #ffe082", borderRadius: 4, padding: "10px 14px", marginBottom: 20, fontSize: 12, color: "#555" }}>
          <strong>⚠ ATENÇÃO:</strong> Para que possamos atender a sua solicitação de forma célere é essencial que <strong>seus dados estejam atualizados</strong>. Por favor, atualize-os <span style={{ color: "#5cb85c" }}>aqui</span>.
        </div>

        {/* Form */}
        <div style={{ background: "#fff", border: "1px solid #ddd", borderRadius: 4, padding: 24 }}>
          <FormRow label="Tipo de Processo:" required>
            <input
              value={tipoProcesso || ""}
              readOnly
              style={{ border: "1px solid #ddd", borderRadius: 3, padding: "5px 8px", fontSize: 12, width: 300, background: tipoProcesso ? "#fff" : "#f9f9f9" }}
            />
            <button
              onClick={() => onAction?.("buscar")}
              style={{ background: "#555", color: "#fff", border: "none", borderRadius: 20, padding: "5px 16px", fontSize: 12, cursor: "pointer", marginLeft: 8 }}
            >
              Buscar
            </button>
          </FormRow>

          <FormRow label="Nível de Acesso Padrão:">
            <input
              value={tipoProcesso ? "Restrito" : ""}
              readOnly
              style={{ border: "1px solid #ddd", borderRadius: 3, padding: "5px 8px", fontSize: 12, width: 140, background: "#f0f0f0", color: "#555" }}
            />
          </FormRow>

          <FormRow label="Hipótese Legal:">
            <select style={{ border: "1px solid #ddd", borderRadius: 3, padding: "5px 8px", fontSize: 12, width: 340, color: "#555" }}>
              {tipoProcesso ? (
                <option>Informação Pessoal (Art. 31 da Lei no 12.527/2011)</option>
              ) : (
                <option></option>
              )}
            </select>
          </FormRow>

          <FormRow label="Assunto:" required>
            <input
              value={assunto || ""}
              onChange={e => onAssuntoChange?.(e.target.value)}
              style={{ border: "1px solid #ddd", borderRadius: 3, padding: "5px 8px", fontSize: 12, width: 260 }}
            />
          </FormRow>

          <FormRow label="Descrição:" alignTop>
            <div>
              <textarea
                rows={7}
                style={{ border: "1px solid #ddd", borderRadius: 3, padding: "5px 8px", fontSize: 12, width: 500, resize: "vertical", display: "block" }}
              />
              <div style={{ fontSize: 11, color: "#888", marginTop: 4 }}>Essa informação será exibida apenas no requerimento que dará origem ao processo.</div>
              <div style={{ fontSize: 11, color: "#888" }}>510 caractere(s) restante(s)</div>
            </div>
          </FormRow>

          <div style={{ marginTop: 16 }}>
            <button
              onClick={() => onAction?.("salvar")}
              style={{ background: "#5cb85c", color: "#fff", border: "none", borderRadius: 20, padding: "8px 20px", fontSize: 12, cursor: "pointer", fontWeight: 600 }}
            >
              Salvar
            </button>
          </div>
        </div>
      </div>

      {/* Modal overlay */}
      {showModal && (
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 50 }}>
          <div style={{ background: "#fff", borderRadius: 4, width: 520, padding: 24, position: "relative", boxShadow: "0 8px 32px rgba(0,0,0,0.2)" }}>
            <button
              onClick={() => onAction?.("close-modal")}
              style={{ position: "absolute", top: 8, right: 8, background: "#666", color: "#fff", border: "none", borderRadius: "50%", width: 24, height: 24, cursor: "pointer", fontSize: 12 }}
            >✕</button>
            <h3 style={{ margin: "0 0 16px 0", fontSize: 18, fontWeight: 400 }}>Marque a opção desejada</h3>
            <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 12 }}>
              <button style={{ background: "#5cb85c", color: "#fff", border: "none", borderRadius: 20, padding: "5px 16px", fontSize: 12, cursor: "pointer" }}>Confirmar</button>
            </div>
            <div style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 11, color: "#666", marginBottom: 4 }}>Filtro:</div>
              <input defaultValue="tranca" style={{ border: "1px solid #5cb85c", borderRadius: 3, padding: "5px 8px", fontSize: 12, width: "100%", outline: "none" }} />
            </div>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
              <thead>
                <tr style={{ borderBottom: "1px solid #ddd" }}>
                  <th style={{ padding: "6px 8px", textAlign: "left", width: 30 }}>#</th>
                  <th style={{ padding: "6px 8px", textAlign: "left" }}>Tipo de Processo</th>
                </tr>
              </thead>
              <tbody>
                {[
                  "Trancamento de matrícula para realização de intercâmbio",
                  "Trancamento - interrupção de estudos com edital",
                  "Trancamento voluntário de disciplina",
                  "Trancamento voluntário de período letivo",
                ].map((opt, i) => (
                  <tr key={i} style={{ borderBottom: "1px solid #f0f0f0" }}>
                    <td style={{ padding: "8px" }}>
                      <input
                        type="radio"
                        name="tipo"
                        onChange={() => onAction?.(`select-${opt}`)}
                      />
                    </td>
                    <td style={{ padding: "8px", color: "#333" }}>{opt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 16 }}>
              <button style={{ background: "#e74c3c", color: "#fff", border: "none", borderRadius: 20, padding: "5px 16px", fontSize: 12, cursor: "pointer" }}>Limpar Seleção</button>
              <button
                onClick={() => onAction?.("confirmar-modal")}
                style={{ background: "#5cb85c", color: "#fff", border: "none", borderRadius: 20, padding: "5px 16px", fontSize: 12, cursor: "pointer" }}
              >
                Confirmar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function FormRow({ label, required, children, alignTop }: { label: string; required?: boolean; children: React.ReactNode; alignTop?: boolean }) {
  return (
    <div style={{ display: "flex", marginBottom: 16, alignItems: alignTop ? "flex-start" : "center", gap: 0 }}>
      <label style={{ width: 200, textAlign: "right", paddingRight: 12, fontSize: 12, color: "#555", paddingTop: alignTop ? 6 : 0, flexShrink: 0 }}>
        {label} {required && <span style={{ color: "#e74c3c" }}>*</span>}
      </label>
      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>{children}</div>
    </div>
  );
}
