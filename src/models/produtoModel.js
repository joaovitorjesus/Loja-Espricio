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
     
   }, 

   inserirProduto: async (nomeProduto, precoProduto)=>{
        try {
            
         const pool = await getConnection(); 

         let sql = 'INSERT INTO Produtos (nome, preco) VALUES (@nomeProduto, @precoProduto)';

         await pool.request()
         .input('nomeProduto', sql.VarChar(100), nomeProduto)
         .input('precoProduto', sql.Decimal(10,2), precoProduto)
         .query(querysql);
       
        } catch (error) {
            console.error('erro ao inserir produto:', error);
            throw error; // passa o erro para o controller tratar
        }
    }
}

module.exports = {produtoModel}