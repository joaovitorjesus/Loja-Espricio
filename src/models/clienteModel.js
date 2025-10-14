const { sql, getConnection } = require("../config/db");

const clienteModel = {
    // Buscar todos os clientes
    buscarTodos: async () => {
        try {
            const pool = await getConnection();
            const query = "SELECT * FROM Clientes";
            const resultado = await pool.request().query(query);
            return resultado.recordset;
        } catch (error) {
            console.error("Erro ao buscar clientes:", error);
            throw error;
        }
    },

    // Buscar cliente por CPF
    buscarPorCpf: async (cpfCliente) => {
        try {
            const pool = await getConnection();
            const query = "SELECT * FROM Clientes WHERE cpfCliente = @cpf";
            const resultado = await pool.request()
                .input("cpf", sql.VarChar(11), cpfCliente)
                .query(query);
            return resultado.recordset[0];
        } catch (error) {
            console.error("Erro ao buscar cliente por CPF:", error);
            throw error;
        }
    },

    // Inserir novo cliente
    inserirCliente: async (nomeCliente, cpfCliente) => {
        try {
            const pool = await getConnection();
            const query = "INSERT INTO Clientes (nomeCliente, cpfCliente) VALUES (@nome, @cpf)";
            await pool.request()
                .input("nome", sql.VarChar(100), nomeCliente)
                .input("cpf", sql.VarChar(14), cpfCliente)
                .query(query);
        } catch (error) {
            console.error("Erro ao inserir cliente:", error);
            throw error;
        }
    }
};

module.exports = { clienteModel };

