import { useState } from "react";

export default function Contratos() {
  const [contratos, setContratos] = useState([]);
  const [form, setForm] = useState({
    empresa: "",
    orgao: "",
    valor: ""
  });

  function adicionar() {
    if (!form.empresa || !form.orgao || !form.valor) {
      alert("Preencha todos os campos");
      return;
    }

    setContratos([...contratos, form]);
    setForm({ empresa: "", orgao: "", valor: "" });
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Cadastro de Contratos</h1>

      <input
        placeholder="Empresa"
        value={form.empresa}
        onChange={(e) =>
          setForm({ ...form, empresa: e.target.value })
        }
      />
      <br /><br />

      <input
        placeholder="Órgão"
        value={form.orgao}
        onChange={(e) =>
          setForm({ ...form, orgao: e.target.value })
        }
      />
      <br /><br />

      <input
        placeholder="Valor"
        value={form.valor}
        onChange={(e) =>
          setForm({ ...form, valor: e.target.value })
        }
      />
      <br /><br />

      <button onClick={adicionar}>Adicionar</button>

      <h2>Lista de Contratos</h2>

      {contratos.length === 0 && <p>Nenhum contrato cadastrado</p>}

      {contratos.map((c, i) => (
        <div key={i} style={{ border: "1px solid #ccc", margin: 10, padding: 10 }}>
          <strong>{c.empresa}</strong>
          <p>Órgão: {c.orgao}</p>
          <p>Valor: R$ {c.valor}</p>
        </div>
      ))}
    </div>
  );
}