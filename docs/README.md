## API Reference

### produtos

#### GET /produtos
- **Descriçao**: obtem uma lista de produtos
- **Response**: array de produtos

#### POST /produtos
- **Descriçao**: cria um produto
- **Body**:
```
{
    "nomeproduto": "produtoExemplo",
    "precoProduto": 0.00
}

```
- **Response**: 
```
{
    "message": "produto cadastrado com sucesso!"
}
```

## API Reference

### clientes

#### GET /clientes
- **Descriçao**: obtem uma lista de clientes
- **Response**: array de clientes

#### POST /produtos
- **Descriçao**: cria um cliente
- **Body**:
```
{
    "nomeCliente": "clienteExemplo",
    "cpfCliente": 0.00
}

```
- **Response**: 
```
{
    "message": "cliente cadastrado com sucesso!"
}
```