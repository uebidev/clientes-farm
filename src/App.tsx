import { useState } from "react";
import { X, SaveCheck, Plus, Edit2, Trash, Save } from "lucide-react";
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
  totalClientes,
  setStatusFiltro,
  filtrados,
}: {
  busca: string;
  setBusca: (value: string) => void;
  statusFiltro: Status | "Todos";
  totalClientes: number;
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
          <strong>{totalClientes}</strong> clientes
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
  //a ideia aqui vai ser: undefined = fechado, null = aberto para criar um novo cliente, cliente = editando cliente existente
  const [editing, setEditing] = useState<Cliente | null | undefined>(undefined);
  const [formData, setFormData] = useState<Partial<Cliente>>({});
  const [clientes, setClientes] = useState<Cliente[]>(clientesIniciais);

  const isModalOpen = editing !== undefined;

  const [deleting, setToDelete] = useState<Cliente | null>(null);

  const handleOpenCreate = () => {
    setFormData({});
    setEditing(null);
  };
  const handleOpenEdit = (cliente: Cliente) => {
    setFormData(cliente);
    setEditing(cliente);
  };
  const handleCloseModal = () => {
    setEditing(undefined);
    setFormData({});
    setToDelete(null);
  };

  const handleDelete = (clienteParaDeletar: Cliente) => {
    setClientes(clientes.filter((c) => c.id !== clienteParaDeletar.id));
    setToDelete(null);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.nome || !formData.cidade || !formData.status) {
      alert("preencha pelo menos nome, cidade e status");
      return;
    }

    if (editing == null) {
      const novo: Cliente = {
        id: Math.max(0, ...clientesIniciais.map((a) => a.id)) + 1,
        nome: formData.nome,
        idade: formData.idade || 18,
        cidade: formData.cidade,
        status: formData.status as Status,
        totalGasto: formData.totalGasto || 0,
      };  

      setClientes([...clientes, novo]);
      console.log("novo cliente criado:", novo.nome);
    } else {
      const atualizado: Cliente = {
        ...editing,
        nome: formData.nome,
        idade: formData.idade || editing.idade,
        cidade: formData.cidade,
        status: formData.status as Status,
        totalGasto: formData.totalGasto || editing.totalGasto,
      };

      setClientes(
        clientes.map((cliente) =>
          cliente.id === atualizado.id ? atualizado : cliente,
        ),
      );
      console.log("cliente editado...");
    }
    handleCloseModal();
  };

  const [statusFiltro, setStatusFiltro] = useState<Status | "Todos">("Todos");
  const filtrados = clientes?.filter((cliente) => {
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
        <div className="header-controls">
          <Filters
            busca={busca}
            setBusca={setBusca}
            statusFiltro={statusFiltro}
            setStatusFiltro={setStatusFiltro}
            filtrados={filtrados}
            totalClientes={clientes.length}
          />
          <button className="btn btn-novo" onClick={handleOpenCreate}>
            <Plus />
            <span>Novo Cliente</span>
          </button>
        </div>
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
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {filtrados?.map((cliente) => (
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
                  <td>
                    <div className="actions">
                      <button
                        onClick={() => handleOpenEdit(cliente)}
                        className="btn btn-editar"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        className="btn btn-excluir"
                        onClick={() => setToDelete(cliente)}
                      >
                        <Trash size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {isModalOpen && (
          <div className="modal-overlay">
            <div className="modal-content">
              delete
              <div className="header-modal">
                <h2>
                  {editing === null
                    ? "Novo Cliente"
                    : `Editar: ${editing?.nome}`}
                </h2>
                <button className="btn-close-top" onClick={handleCloseModal}>
                  <X size={20} />
                </button>
              </div>
              <form className="form" onSubmit={handleSave}>
                <div className="form-content">
                  <input
                    type="text"
                    placeholder="Nome"
                    value={formData.nome || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, nome: e.target.value })
                    }
                    required
                  />
                  <input
                    type="number"
                    placeholder="Idade"
                    value={formData.idade || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        idade: parseInt(e.target.value) || undefined,
                      })
                    }
                  />
                  <input
                    type="text"
                    placeholder="Cidade"
                    value={formData.cidade || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, cidade: e.target.value })
                    }
                    required
                  />

                  <select
                    value={formData.status || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        status: e.target.value as Status,
                      })
                    }
                    required
                  >
                    <option value="">Selecione o status</option>
                    <option value="Ativo">Ativo</option>
                    <option value="Inativo">Inativo</option>
                    <option value="Pendente">Pendente</option>
                    <option value="Bloqueado">Bloqueado</option>
                  </select>

                  <input
                    type="number"
                    placeholder="Total Gasto (R$)"
                    value={formData.totalGasto || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        totalGasto: parseFloat(e.target.value) || undefined,
                      })
                    }
                  />

                  <div className="form-buttons">
                    <button
                      type="button"
                      className="btn btn-cancel"
                      onClick={handleCloseModal}
                    >
                      <X size={14} /> Cancelar
                    </button>
                    <button
                      type="submit"
                      onClick={handleSave}
                      className="btn btn-save"
                    >
                      <SaveCheck size={14} /> Salvar
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        )}

        {deleting != null && (
          <div className="modal-overlay ">
            <div className="modal-content modal-delete">
              <div className="header-modal">
                <h2>Confirmar Exclusão</h2>
                <button className="btn-close-top" onClick={handleCloseModal}>
                  <X size={20} />
                </button>
              </div>

              <p>Tem certeza que deseja excluir o cliente "{deleting.nome}"?</p>

              <div className="form-buttons">
                <button
                  type="button"
                  className="btn btn-cancel"
                  onClick={handleCloseModal}
                >
                  <X size={14} /> Cancelar
                </button>
                <button
                  type="submit"
                  onClick={() => handleDelete(deleting)}
                  className="btn btn-excluir"
                >
                  <Trash size={14} /> Excluir
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default App;
