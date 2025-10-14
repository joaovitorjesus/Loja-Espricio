const { clienteModel } = require("../models/clienteModel");

const clienteController = {
    //------------------------
    // GET /clientes
    //------------------------
    listarClientes: async (req, res) => {
        try {
            const clientes = await clienteModel.buscarTodos();
            res.status(200).json(clientes);
        } catch (error) {
            console.error("Erro ao listar clientes:", error);
            res.status(500).json({ message: "Erro ao buscar clientes" });
        }
    },

    //------------------------
    // POST /clientes
    //------------------------
    criarCliente: async (req, res) => {
        try {
            const { nomeCliente, cpfCliente } = req.body;

            if (!nomeCliente || !cpfCliente) {
                return res.status(400).json({ erro: "Campos obrigatórios não preenchidos." });
            }

            // Verificar se CPF já existe
            const clienteExistente = await clienteModel.buscarPorCpf(cpfCliente);
            if (clienteExistente) {
                return res.status(409).json({ message: "CPF já cadastrado." });
            }

            await clienteModel.inserirCliente(nomeCliente, cpfCliente);
            res.status(201).json({ message: "Cliente cadastrado com sucesso!" });

        } catch (error) {
            console.error("Erro ao cadastrar cliente:", error);
            res.status(500).json({ erro: "Erro no servidor ao cadastrar cliente" });
        }
    }
};

module.exports = { clienteController };
