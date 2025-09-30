const {sql, getConnection} = require("../config/db");

const produtoModel = {
    buscarTodos: async ()=>{
     try {

     const pool = await getConnection(); // cria a conexao com o bd

     let sql = 'SELECT * FROM Produtos';

     const resultado = await pool.request().query(sql);

        return resultado.recordset;
    
    } catch (error) {

        console.error('erro ao buscar produtos:', error);
        throw error; // passa o erro para o controller tratar
    }
     
   }

    }

module.exports = {produtoModel}