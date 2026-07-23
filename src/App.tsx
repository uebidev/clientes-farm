import { useState } from "react";

import "./App.css";
type Status = "Ativo" | "Inativo" | "Pendente" | "Bloqueado";

interface Cliente {
  id: number;
  nome: string;
  idade: number;
  cidade: string;
  status: Status;
  totalGasto: number;
}

const clientesIniciais: Cliente[] = [
  {
    id: 1,
    nome: "Luana Silva",
    idade: 27,
    cidade: "São Paulo",
    status: "Ativo",
    totalGasto: 2450,
  },
  {
    id: 2,
    nome: "Mario Souza",
    idade: 34,
    cidade: "Rio de Janeiro",
    status: "Inativo",
    totalGasto: 890,
  },
  {
    id: 3,
    nome: "Ana Costa",
    idade: 22,
    cidade: "Belo Horizonte",
    status: "Pendente",
    totalGasto: 1560,
  },
  {
    id: 4,
    nome: "Carlos Mendes",
    idade: 41,
    cidade: "Curitiba",
    status: "Ativo",
    totalGasto: 3200,
  },
  {
    id: 5,
    nome: "Fernanda Lima",
    idade: 29,
    cidade: "São Paulo",
    status: "Bloqueado",
    totalGasto: 450,
  },
  {
    id: 6,
    nome: "Pedro Alves",
    idade: 38,
    cidade: "Porto Alegre",
    status: "Ativo",
    totalGasto: 1890,
  },
  {
    id: 7,
    nome: "Juliana Rocha",
    idade: 25,
    cidade: "Recife",
    status: "Pendente",
    totalGasto: 720,
  },
  {
    id: 8,
    nome: "Ricardo Dias",
    idade: 45,
    cidade: "Salvador",
    status: "Inativo",
    totalGasto: 1100,
  },
  {
    id: 9,
    nome: "Beatriz Nunes",
    idade: 31,
    cidade: "Fortaleza",
    status: "Ativo",
    totalGasto: 2750,
  },
  {
    id: 10,
    nome: "Lucas Martins",
    idade: 28,
    cidade: "Brasília",
    status: "Bloqueado",
    totalGasto: 300,
  },
];

function Filters({
  busca,
  setBusca,
  statusFiltro,
  setStatusFiltro,
  filtrados,
}: {
  busca: string;
  setBusca: (value: string) => void;
  statusFiltro: Status | "Todos";
  setStatusFiltro: (value: Status | "Todos") => void;
  filtrados: Cliente[];
}) {
  return (
    <>
      <div className="toolbar">
        <div className="toolbar-controls">
          <input
            className="input"
            type="text"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Filtrar por nome"
          />
          <select
            className="select"
            value={statusFiltro}
            onChange={(e) =>
              setStatusFiltro(e.target.value as Status | "Todos")
            }
          >
            <option value="Todos">Todos os status</option>
            <option value="Ativo">Ativo</option>
            <option value="Inativo">Inativo</option>
            <option value="Pendente">Pendente</option>
            <option value="Bloqueado">Bloqueado</option>
          </select>
        </div>
        <div className="toolbar-count">
          Mostrando <strong>{filtrados.length}</strong> de{" "}
          {clientesIniciais.length} clientes
        </div>
      </div>
    </>
  );
}
function App() {
  const statusClass: Record<Status, string> = {
    Ativo: "badge badge-ativo",
    Inativo: "badge badge-inativo",
    Pendente: "badge badge-pendente",
    Bloqueado: "badge badge-bloqueado",
  };
  const [busca, setBusca] = useState("");
  const [statusFiltro, setStatusFiltro] = useState<Status | "Todos">("Todos");
  const filtrados = clientesIniciais.filter((cliente) => {
    const nomeMatch = cliente.nome.toLowerCase().includes(busca.toLowerCase());
    const statusMatch =
      statusFiltro === "Todos" || cliente.status === statusFiltro;
    return nomeMatch && statusMatch;
  });
  return (
    <>
      <div className="page">
        <header>
          <h1>Sistema de Clientes</h1>
          <p className="subtitle">Treinando listas e filtros</p>
        </header>
        <Filters
          busca={busca}
          setBusca={setBusca}
          statusFiltro={statusFiltro}
          setStatusFiltro={setStatusFiltro}
          filtrados={filtrados}
        />
        <div className="table-card">
          <table className="clients-table">
            <thead>
              <tr>
                <th>Id</th>
                <th>Nome</th>
                <th>Idade</th>
                <th>Cidade</th>
                <th>Status</th>
                <th>Total de Gasto</th>
              </tr>
            </thead>
            <tbody>
              {filtrados.map((cliente) => (
                <tr key={cliente.id}>
                  <td>{cliente.id}</td>
                  <td>{cliente.nome}</td>
                  <td>{cliente.idade}</td>
                  <td>{cliente.cidade}</td>
                  <td>
                    <span className={statusClass[cliente.status]}>
                      {cliente.status}
                    </span>
                  </td>
                  <td>R$ {cliente.totalGasto.toFixed(2).replace(".", ",")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default App;
