import { useState } from "react";
import Produto from "./components/Produto";
import './App.css';

interface ProdutoInfo {
    id: number;
    descricao: string;
    preco: number;
    disponivel: boolean;
}

const novosProdutos: ProdutoInfo[] = [
    {id: 1, descricao: "Impressora Epson", preco: 234, disponivel: true},
    {id: 2, descricao: "Impressora Brother", preco: 367, disponivel: false},
    {id: 3, descricao: "Impressora HP", preco: 180, disponivel: true},
    {id: 4, descricao: "Impressora Samsung", preco: 400, disponivel: false},
];

function App(): React.JSX.Element {
    const [produtos] = useState<ProdutoInfo[]>(novosProdutos);
    const [produto, setProduto] = useState<ProdutoInfo | null>(null);

    function selecionarProduto(id: number): void {
        const produto2 = produtos.find(p => p.id === id);
        if(produto2 && produto2.disponivel){
            setProduto(produto2);
        }
    }

    function addToCart(id: number): void {
        alert(`Produto com o id ${id} adicionado ao carrinho`);
        setProduto(null);
    }

    return (
        <>
            <h2>Loja Bytedance - Produtos informáticos</h2>
            <br />
            <div className="divtable">
                <table className="table">
                    <thead>
                        <tr>
                            <th scope="col">Id</th>
                            <th scope="col">Descrição</th>
                            <th scope="col">Preço</th>
                            <th scope="col"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {produtos.map((produto) => (
                            <tr key={produto.id}>
                                <td>{produto.id}</td>
                                <td>{produto.descricao}</td>
                                <td>{produto.preco}</td>
                                <td>
                                    <button className="btn btn-success"
                                        disabled={!produto.disponivel}
                                        onClick={() => selecionarProduto(produto.id)}>
                                        Ver
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <br />
            {produto && (
                <Produto
                    id={produto.id}
                    descricao={produto.descricao}
                    preco={produto.preco}
                    disponivel={produto.disponivel}
                    addToCart={addToCart}
                />
            )}
        </>
    );
}

export default App;
