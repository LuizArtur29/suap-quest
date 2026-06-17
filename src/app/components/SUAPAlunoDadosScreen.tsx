interface SUAPAlunoDadosScreenProps {
  editMenuOpen?: boolean;
  activeTab?: string;
  onAction?: (action: string) => void;
}

export function SUAPAlunoDadosScreen({ editMenuOpen, activeTab = "Dados Pessoais", onAction }: SUAPAlunoDadosScreenProps) {
  return (
    <div className="flex h-full w-full text-[13px]" style={{ fontFamily: "'Open Sans', Arial, sans-serif" }}>
      <StudentSidebar />
      <div style={{ flex: 1, background: "#fff", overflowY: "auto", padding: "42px 24px 70px", position: "relative" }}>
        <TopIcons />
        <div style={{ fontSize: 11, color: "#777", marginBottom: 4 }}>
          <span style={{ color: "#666" }}>Início</span> » <span>Solicitações</span> » <span>Editais</span> » <span>Vagas</span> » <span>Recursos</span> » Luiz Artur Martins Rocha (202412110028)
        </div>
        <h1 style={{ fontSize: 25, lineHeight: 1.1, fontWeight: 700, color: "#111", margin: "0 0 26px" }}>
          Luiz Artur Martins Rocha (202412110028)
        </h1>

        <div style={{ position: "absolute", top: 116, right: 24, display: "flex", gap: 6, zIndex: 2 }}>
          <div style={{ position: "relative" }}>
            <button
              onClick={() => onAction?.("editar-menu")}
              style={pillButton}
            >
              Editar ▾
            </button>
            {editMenuOpen && (
              <div style={{ position: "absolute", top: 36, left: 0, width: 126, background: "#eee", borderRadius: 4, overflow: "hidden", boxShadow: "0 8px 22px rgba(0,0,0,0.2)" }}>
                {["Caracterização", "Dados pessoais", "E-mail"].map(item => (
                  <div
                    key={item}
                    onClick={() => item === "Caracterização" && onAction?.("caracterizacao")}
                    style={{ padding: "7px 12px", fontSize: 12, color: "#333", cursor: "pointer", background: item === "Caracterização" ? "#f6f6f6" : "#eee" }}
                  >
                    {item}
                  </div>
                ))}
              </div>
            )}
          </div>
          <button style={pillButton}>Visualizar ▾</button>
        </div>

        <SectionTitle>Dados gerais</SectionTitle>
        <div style={{ display: "grid", gridTemplateColumns: "150px 1fr", gap: 24, alignItems: "center", marginBottom: 88 }}>
          <div style={{ width: 150, height: 150, borderRadius: "50%", background: "linear-gradient(135deg, #d8dde2, #f3f4f6)", display: "flex", alignItems: "center", justifyContent: "center", color: "#555", fontSize: 42, fontWeight: 700 }}>
            LR
          </div>
          <InfoTable />
        </div>

        <Tabs activeTab={activeTab} onTabClick={tab => {
          if (tab === "Histórico") onAction?.("tab-historico");
          if (tab === "Boletins") onAction?.("tab-boletins");
          if (tab.startsWith("Pedidos de Renovação")) onAction?.("tab-renovacao");
        }} />

        {activeTab === "Dados Pessoais" && (
          <>
            <SectionTitle>Dados gerais</SectionTitle>
            <InfoRows
              rows={[
                ["Nome civil", "Luiz Artur Martins Rocha", "Nome social", "-", "Estudante solicitou formalmente o uso do nome social nos documentos oficiais", "Não"],
                ["Nascimento", "11/07/2006 (19 anos)", "Estado civil", "Solteiro", "Sexo", "Masculino"],
                ["Etnia", "Branca", "Tipo sanguíneo", "-", "", ""],
                ["Naturalidade", "Campina Grande - PB", "Nacionalidade", "Brasileira", "", ""],
              ]}
            />
          </>
        )}
        {activeTab === "Histórico" && <HistoricoContent />}
        {activeTab === "Boletins" && <BoletinsContent />}
        {activeTab.startsWith("Pedidos de Renovação") && <RenovacaoMatriculaContent />}
      </div>
    </div>
  );
}

export function SUAPCaracterizacaoScreen({ changed, onRendaChange, onAction }: { changed?: boolean; onRendaChange?: (value: string) => void; onAction?: (action: string) => void }) {
  return (
    <div className="flex h-full w-full text-[13px]" style={{ fontFamily: "'Open Sans', Arial, sans-serif" }}>
      <StudentSidebar />
      <div style={{ flex: 1, background: "#fff", overflowY: "auto", padding: "42px 50px 84px", position: "relative" }}>
        <TopIcons />
        <div style={{ fontSize: 11, color: "#777", marginBottom: 4 }}>
          <span style={{ color: "#666" }}>Início</span> » <span>Aluno</span> » <span>Meus Dados</span> » Editar Caracterização
        </div>
        <h1 style={{ fontSize: 25, fontWeight: 700, margin: "0 0 28px", color: "#111" }}>Editar Caracterização Socioeconômica</h1>

        <FormBlock title="Composição Familiar">
          <FormGrid>
            <Field label="A área em que sua família mora é:" required>
              <select style={inputStyle} defaultValue="Urbana"><option>Urbana</option><option>Rural</option></select>
              <Hint>Tipo da área residencial onde sua família mora.</Hint>
            </Field>
            <Field label="A moradia da sua família é:" required>
              <select style={inputStyle} defaultValue="Alugada"><option>Alugada</option><option>Própria</option><option>Cedida</option></select>
              <Hint>Tipo da residência que sua família mora.</Hint>
            </Field>
            <Field label="Nível de escolaridade do seu pai." required>
              <select style={{ ...inputStyle, width: 220 }} defaultValue="Ensino médio incompleto"><option>Ensino médio incompleto</option></select>
            </Field>
            <Field label="Nível de escolaridade da sua mãe." required>
              <select style={{ ...inputStyle, width: 220 }} defaultValue="Ensino médio incompleto"><option>Ensino médio incompleto</option></select>
            </Field>
            <Field label="Quantas pessoas fazem parte do seu grupo familiar, incluindo você?" required>
              <input type="number" style={{ ...inputStyle, width: 184 }} defaultValue={4} />
              <Hint>Número de pessoas que moram com você.</Hint>
            </Field>
            <Field label="Qual a renda bruta mensal de seu grupo familiar? R$:" required>
              <input
                style={{ ...inputStyle, width: 118, borderColor: changed ? "#5cb85c" : "#ddd", boxShadow: changed ? "0 0 0 2px rgba(92,184,92,0.12)" : "none" }}
                value={changed ? "2.650,00" : "2.500,00"}
                onChange={event => onRendaChange?.(event.target.value)}
              />
              <Hint>Considerar a soma de todos os ganhos mensais da família, sem os descontos.</Hint>
            </Field>
          </FormGrid>
          <WideField label="Familiares com Doenças Crônicas/Degenerativas, caso existam:">
            <input style={{ ...inputStyle, width: 600 }} />
            <Hint>Informe o parentesco do familiar e respectivas doenças crônicas/degenerativas.</Hint>
          </WideField>
          <WideField label="Familiares com Medicamentos de uso contínuo, caso existam:">
            <input style={{ ...inputStyle, width: 600 }} />
            <Hint>Informe o parentesco do familiar e respectivos medicamentos de uso contínuo.</Hint>
          </WideField>
          <CheckboxRow label="Marque os Programas Sociais do Governo Federal dos quais você ou algum membro de sua família seja beneficiário:" items={["Bolsa Família", "Minha Casa Minha Vida", "Ciência sem Fronteiras", "Pronatec", "FIES", "IES", "ProUni", "Financiamento Agrícola", "Financiamento estudantil - Governo Estadual", "Financiamento estudantil - Governo Municipal"]} />
        </FormBlock>

        <FormBlock title="Acesso às Tecnologias da Informação e Comunicação">
          <WideField label="Conhecimento em Informática:">
            <label style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><input type="checkbox" defaultChecked /> </label>
            <Hint>Marque caso possua conhecimento em informática.</Hint>
          </WideField>
          <FormGrid>
            <Field label="Quantidade de Computadores que você possui:" required><input type="number" style={{ ...inputStyle, width: 184 }} defaultValue={1} /></Field>
            <Field label="Quantidade de Celulares que você possui:" required><input type="number" style={{ ...inputStyle, width: 184 }} defaultValue={1} /></Field>
            <Field label="Acesso à Internet:" required>
              <select style={{ ...inputStyle, width: 174 }} defaultValue="Estou sempre conectado"><option>Estou sempre conectado</option></select>
              <Hint>Informe a frequência com que você acessa à Internet.</Hint>
            </Field>
          </FormGrid>
          <CheckboxRow label="Locais/formas de acesso à Internet:" items={["Em Casa", "Na Escola", "Casa de Parentes", "Casa de Amigos", "Lan-house", "Celular", "Trabalho", "Wifi Aberto"]} checkedFirst />
        </FormBlock>

        <button
          onClick={() => onAction?.("salvar-caracterizacao")}
          style={{ background: "#5cb85c", color: "#fff", border: "none", borderRadius: 20, padding: "9px 18px", fontSize: 14, cursor: "pointer", marginTop: 20 }}
        >
          Salvar
        </button>
      </div>
    </div>
  );
}

function StudentSidebar() {
  const items = ["INÍCIO", "ADMINISTRAÇÃO", "ATIVIDADES ESTUDANTIS", "CENTRAL DE SERVIÇOS", "ENSINO", "EXTENSÃO", "GESTÃO DE PESSOAS", "PESQUISA", "SAÚDE"];
  return (
    <div style={{ width: 240, minWidth: 240, background: "#282828", color: "#ddd", display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "20px 14px", color: "#cfcfcf", fontSize: 32, lineHeight: 1, letterSpacing: -1 }}>suap</div>
      <div style={{ margin: "12px 14px 26px", background: "#111", borderRadius: 9, height: 40, display: "flex", alignItems: "center", gap: 12, padding: "0 12px" }}>
        <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#e6e6e6", color: "#333", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700 }}>LR</div>
        <span style={{ color: "#aaa", fontSize: 13 }}>Luiz Rocha</span>
      </div>
      <div style={{ padding: "0 14px 10px", borderBottom: "1px solid #666" }}>
        <span style={{ color: "#aaa", marginRight: 8 }}>⌕</span>
        <input placeholder="Buscar Item de Menu" style={{ background: "transparent", border: "none", color: "#aaa", outline: "none", fontSize: 12, width: 160 }} />
      </div>
      <div style={{ paddingTop: 8 }}>
        {items.map(item => (
          <div key={item} style={{ padding: "9px 14px", fontSize: 14, color: item === "INÍCIO" ? "#fff" : "#eee", display: "flex", gap: 8, alignItems: "center" }}>
            <span style={{ width: 12, color: "#fff" }}>●</span>{item}
          </div>
        ))}
        <div style={{ padding: "9px 14px", fontSize: 14, color: "#f24a3d" }}>⏻ SAIR</div>
      </div>
    </div>
  );
}

function TopIcons() {
  return (
    <div style={{ position: "absolute", top: 26, right: 24, display: "flex", gap: 18, color: "#777", fontSize: 18 }}>
      <span>▦</span>
      <span style={{ position: "relative" }}>♟<span style={{ position: "absolute", top: -8, right: -10, background: "#dc3545", color: "#fff", borderRadius: 10, fontSize: 10, padding: "1px 5px" }}>32</span></span>
    </div>
  );
}

const pillButton: React.CSSProperties = {
  background: "#1f1f1f",
  color: "#fff",
  border: "none",
  borderRadius: 22,
  padding: "10px 15px",
  fontSize: 13,
  cursor: "pointer",
};

const inputStyle: React.CSSProperties = {
  border: "1px solid #ddd",
  borderRadius: 3,
  padding: "7px 8px",
  fontSize: 13,
  color: "#333",
  background: "#fff",
};

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ borderBottom: "1px solid #e5e5e5", marginBottom: 20, paddingBottom: 12, display: "flex", alignItems: "center", gap: 16 }}>
      <span style={{ fontSize: 18 }}>-</span>
      <span style={{ fontSize: 20, color: "#222" }}>{children}</span>
    </div>
  );
}

function InfoTable() {
  return (
    <div style={{ fontSize: 13 }}>
      <InfoRows rows={[
        ["Nome", "Luiz Artur Martins Rocha", "CPF", "181.922.224-11", "Matrícula", "202412110028"],
        ["Situação", "Matriculado", "Último período", "Matriculado (2026/1)", "Vínculo", "Regular"],
        ["Ingresso", "2024/1", "Período de referência", "1º", "CRE", "73,61"],
        ["Curso", "211 - Tecnologia em Análise e Desenvolvimento de Sistemas - Esperança (CAMPUS ESPERANÇA)", "", "", "", ""],
        ["Matriz", "601 - Tecnologia em Análise e Desenvolvimento de Sistemas - Esperança (Criação: 2023)", "", "", "", ""],
        ["Situação sistêmica", "Matriculado no SUAP", "Data e período da migração", "- (-/-)", "Migração forçada", "Não"],
        ["Adaptação curricular", "Não", "", "", "", ""],
        ["Diploma emitido", "Não", "", "", "", ""],
      ]} />
    </div>
  );
}

function InfoRows({ rows }: { rows: string[][] }) {
  return (
    <div>
      {rows.map((row, index) => (
        <div key={index} style={{ display: "grid", gridTemplateColumns: "140px 1fr 170px 1fr 170px 1fr", background: index % 2 === 0 ? "#f3f3f3" : "#fff", minHeight: 30, alignItems: "center", columnGap: 12, padding: "0 10px" }}>
          {row.map((cell, cellIndex) => (
            <div key={cellIndex} style={{ fontWeight: cellIndex % 2 === 0 ? 700 : 400, color: "#444", textAlign: cellIndex % 2 === 0 ? "right" : "left" }}>
              {cell}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function Tabs({ activeTab, onTabClick }: { activeTab: string; onTabClick?: (tab: string) => void }) {
  const tabs = ["Dados Pessoais", "Dados Acadêmicos", "Requisitos de Conclusão 5", "Atividades Complementares 1", "Solicitações de aproveitamento de estudo 0", "ENADE 0", "Diplomas/Certificados 0", "Pedidos de Renovação de Matrícula 4", "Procedimentos de Matrícula 0", "Estágios e Afins 0", "Boletins", "Histórico", "Caracterização Socioeconômica", "Atividades Estudantis", "Justificativa de Faltas 0"];
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 4, borderBottom: "1px solid #888", marginBottom: 28 }}>
      {tabs.map(tab => {
        const isActive = tab === activeTab;
        return (
        <div
          key={tab}
          onClick={() => onTabClick?.(tab)}
          style={{ padding: "10px 15px", border: isActive ? "1px solid #888" : "none", borderBottom: "none", borderRadius: "8px 8px 0 0", background: isActive ? "#fff" : "#f4f4f4", color: isActive ? "#333" : "#888", fontSize: 13, cursor: "pointer" }}
        >
          {tab}
        </div>
        );
      })}
    </div>
  );
}

function HistoricoContent() {
  return (
    <>
      <SectionTitle>Histórico escolar</SectionTitle>
      <InfoRows rows={[
        ["Matrícula", "202412110028", "Curso", "Tecnologia em Análise e Desenvolvimento de Sistemas", "Situação", "Matriculado"],
        ["Ingresso", "2024/1", "Último período", "Matriculado (2026/1)", "CRE", "73,61"],
      ]} />
      <AcademicTable
        columns={["Período", "Disciplina", "Carga horária", "Nota", "Faltas", "Situação"]}
        rows={[
          ["2024.1", "Algoritmos e Lógica de Programação", "80h", "86", "2", "Aprovado"],
          ["2024.1", "Fundamentos de Sistemas Web", "67h", "91", "0", "Aprovado"],
          ["2024.2", "Banco de Dados I", "80h", "78", "4", "Aprovado"],
          ["2025.1", "Programação Orientada a Objetos", "80h", "82", "2", "Aprovado"],
          ["2026.1", "Engenharia de Software", "67h", "-", "-", "Matriculado"],
        ]}
      />
    </>
  );
}

function BoletinsContent() {
  return (
    <>
      <SectionTitle>Boletim (2026.1)</SectionTitle>
      <AcademicTable
        columns={["Disciplina", "1ª nota", "2ª nota", "Média", "Faltas", "Situação"]}
        rows={[
          ["Engenharia de Software", "8,5", "8,0", "8,25", "2", "Cursando"],
          ["Redes de Computadores", "7,4", "8,2", "7,80", "0", "Cursando"],
          ["Desenvolvimento Web II", "9,1", "8,7", "8,90", "1", "Cursando"],
          ["Projeto Integrador", "8,0", "9,0", "8,50", "0", "Cursando"],
        ]}
      />
    </>
  );
}

function RenovacaoMatriculaContent() {
  return (
    <>
      <SectionTitle>Pedidos de Renovação de Matrícula</SectionTitle>
      <AcademicTable
        columns={["Período letivo", "Data do pedido", "Situação", "Processado em", "Observação"]}
        rows={[
          ["2026.1", "10/02/2026", "Confirmado", "11/02/2026", "Matrícula renovada"],
          ["2025.2", "28/07/2025", "Confirmado", "29/07/2025", "Matrícula renovada"],
          ["2025.1", "03/02/2025", "Confirmado", "04/02/2025", "Matrícula renovada"],
          ["2024.2", "22/07/2024", "Confirmado", "23/07/2024", "Matrícula renovada"],
        ]}
      />
    </>
  );
}

function AcademicTable({ columns, rows }: { columns: string[]; rows: string[][] }) {
  return (
    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, marginTop: 12 }}>
      <thead>
        <tr>
          {columns.map(column => (
            <th key={column} style={{ background: "#e9e9e9", color: "#444", textAlign: "left", padding: "9px 10px", border: "1px solid #ddd" }}>{column}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, rowIndex) => (
          <tr key={row.join("-")} style={{ background: rowIndex % 2 === 0 ? "#fff" : "#f7f7f7" }}>
            {row.map((cell, cellIndex) => (
              <td key={`${cell}-${cellIndex}`} style={{ padding: "9px 10px", border: "1px solid #e2e2e2", color: cell === "Confirmado" || cell === "Aprovado" || cell === "Matriculado" ? "#1f7a3a" : "#333", fontWeight: cellIndex === 0 ? 700 : 400 }}>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function FormBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ border: "1px solid #e5e5e5", borderRadius: 3, marginBottom: 10, overflow: "hidden" }}>
      <div style={{ background: "#e9e9e9", color: "#555", padding: "11px 12px", fontWeight: 700, fontSize: 15 }}>{title}</div>
      <div>{children}</div>
    </div>
  );
}

function FormGrid({ children }: { children: React.ReactNode }) {
  return <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", borderBottom: "1px solid #eee" }}>{children}</div>;
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "160px 1fr", gap: 10, padding: "6px 12px", alignItems: "start" }}>
      <label style={{ textAlign: "right", fontWeight: 700, color: "#333", fontSize: 13 }}>{label}{required && <span style={{ color: "#d9534f" }}> *</span>}</label>
      <div>{children}</div>
    </div>
  );
}

function WideField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "155px 1fr", gap: 10, padding: "6px 12px", borderBottom: "1px solid #eee" }}>
      <label style={{ textAlign: "right", color: "#333", fontSize: 13 }}>{label}</label>
      <div>{children}</div>
    </div>
  );
}

function CheckboxRow({ label, items, checkedFirst }: { label: string; items: string[]; checkedFirst?: boolean }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "155px 1fr", gap: 10, padding: "12px", borderBottom: "1px solid #eee" }}>
      <label style={{ textAlign: "right", color: "#333", fontSize: 13 }}>{label}</label>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(8, minmax(90px, 1fr))", gap: "10px 22px" }}>
        {items.map((item, index) => (
          <label key={item} style={{ display: "flex", alignItems: "flex-start", gap: 6, fontSize: 13, color: "#333" }}>
            <input type="checkbox" defaultChecked={checkedFirst && index === 0} />
            <span>{item}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

function Hint({ children }: { children: React.ReactNode }) {
  return <div style={{ color: "#777", fontSize: 12, marginTop: 6 }}>{children}</div>;
}
