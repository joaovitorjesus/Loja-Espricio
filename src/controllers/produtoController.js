const {produtoModel} = require("../models/produtoModel");

const produtoController = {

  
listarProdutos: async (req, res) => {
      try {
        const produtos = await produtoModel.buscarTodos();
        
        res.status(200).json(produtos);
      
    } catch (error) {
        console.error('erro ao listar produtos:', error);
        res.status(500).json({message: 'erro ao buscar produtos'});
      }

    },


    criarProduto: async (req, res) => {
        try {
          
        const { nome, preco, descricao } = req.body;

        if(nomeProduto == undefined || precoProduto == undefined || isNan (precoProduto)){
            return res.status(400).json({erro: 'campos obrigatorio nao preenchidos'});
        }
        
      await produtoModel.inserirProdutoProduto(nomeProduto, precoProduto);

      res.status(201).json({message: 'produto cadrastado com sucesso!'});
      
      } catch (error) {
          
        console.error('erro ao cadastrar produto:', error);
        res.status(500).json({erro: 'erro no servidor ao cadastrar produto'});

        }
    }
}

module.exports = {produtoController}