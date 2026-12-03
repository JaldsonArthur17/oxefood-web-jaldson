import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from 'react-toastify';
import BackButton from "../../../shared/components/BackButton";
import Breadcrumbs from "../../../shared/components/Breadcrumbs";
import Footer from "../../../shared/components/Footer";
import Menu from "../../../shared/components/Menu";
import SaveButton from "../../../shared/components/SaveButton";
import { atualizarPorId, buscarPorId, cadastrar, listar } from "../../../shared/services/crudService";
import { MAPPING_CONTROLLER_CATEGORIA_PRODUTO } from "../../produto/service/categoriaProdutoService";
import { MAPPING_CONTROLLER_PRODUTO, saveImage } from "../service/produtoService";

export default function ProdutoForm() {

    const { idProduto } = useParams();
    const [listaCategoria, setListaCategoria] = useState([]);
    const [imagem, setImagem] = useState(null);
    const [preview, setPreview] = useState(null);
    const [produto, setProduto] = useState({
        codigo: "",
        idCategoria: "",
        titulo: "",
        descricao: "",
        valorUnitario: 0,
        tempoEntregaMinimo: 0,
        tempoEntregaMaximo: 0,
        imagem: ""
    });

    useEffect(() => {
        if (idProduto) {
            carregarProduto();
        }
        carregarCategoriasProduto();
    }, [idProduto]);

    async function carregarProduto() {
        try {
            const data = await buscarPorId(MAPPING_CONTROLLER_PRODUTO, idProduto);
            setProduto({
                codigo: data.codigo ?? "",
                idCategoria: data.categoria?.id ?? "",
                titulo: data.titulo ?? "",
                descricao: data.descricao ?? "",
                valorUnitario: data.valorUnitario ?? 0,
                tempoEntregaMinimo: data.tempoEntregaMinimo ?? 0,
                tempoEntregaMaximo: data.tempoEntregaMaximo ?? 0,
                imagem: data.imagem ?? ""
            });
        } catch (erro) {
            toast.error("Erro ao carregar produto.");
        }
    }

    const handleImagemChange = (event) => {
        const file = event.target.files[0];
        setImagem(file);

        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result);
            };
            reader.readAsDataURL(file);
        } else {
            setPreview(null);
        }
    };

    async function atualizaImagem(idProdutoParam) {
        try {
            let formData = new FormData();
            formData.append('imagem', imagem);
            await saveImage(idProdutoParam, formData);
            toast.success("Imagem cadastrada com sucesso!");
        } catch (erro) {
            console.log(erro);
            toast.error("Erro ao tentar salvar a imagem do produto.");
        }
    }

    async function salvar() {
        try {
            if (idProduto) {
                await atualizarPorId(MAPPING_CONTROLLER_PRODUTO, idProduto, produto);
                toast.success("Produto alterado com sucesso!");
                if (imagem) {
                    await atualizaImagem(idProduto);
                }
            } else {
                const produtoCadastrado = await cadastrar(MAPPING_CONTROLLER_PRODUTO, produto);
                toast.success("Produto cadastrado com sucesso!");
                if (imagem) {
                    await atualizaImagem(produtoCadastrado.id);
                }
            }
        } catch (erro) {
            toast.error("Erro ao salvar produto.");
        }
    }

    async function carregarCategoriasProduto() {
        try {
            const data = await listar(MAPPING_CONTROLLER_CATEGORIA_PRODUTO);
            setListaCategoria(data);
        } catch (erro) {
            console.log(erro);
            toast.error("Erro ao carregar as categorias de produto.");
        }
    }

    return (
        <div>
            <Menu />

            {idProduto ?
                <Breadcrumbs items={[{ label: "Produto" }, { label: "Alterar" }]} />
                :
                <Breadcrumbs items={[{ label: "Produto" }, { label: "Cadastrar" }]} />
            }
            <div style={{ marginTop: '40px', marginLeft: '10%', marginRight: '10%' }}>

                <div className="overflow-x-auto shadow-sm">

                    <div className="flex items-center justify-between mb-6" style={{ marginTop: '20px', marginLeft: '10px', marginRight: '10px' }}>
                        <h1 className="text-3xl font-bold text-gray-800">
                            {idProduto ? "Alterar Produto" : "Novo Produto"}
                        </h1>
                    </div>

                    <div className="divider divider-info" />

                    <div className="overflow-x-auto" style={{ padding: '30px' }}>
                        <form onSubmit={(e) => e.preventDefault()}>

                            <div className="flex w-full">
                                <div className="card rounded-box grid grow p-8" style={{ padding: '30px' }}>
                                    <fieldset className="fieldset w-full">
                                        <label className="fieldset-legend" htmlFor="codigo">Código</label>
                                        <input
                                            type="text"
                                            id="codigo"
                                            className="input input-bordered w-full"
                                            value={produto.codigo}
                                            onChange={(e) =>
                                                setProduto({ ...produto, codigo: e.target.value })
                                            }
                                        />
                                    </fieldset>
                                </div>
                                <div className="card rounded-box grid grow p-8" style={{ padding: '30px' }}>
                                    <fieldset className="fieldset w-full">
                                        <label className="fieldset-legend" htmlFor="titulo">Título</label>
                                        <input
                                            type="text"
                                            id="titulo"
                                            className="input input-bordered w-full"
                                            value={produto.titulo}
                                            onChange={(e) =>
                                                setProduto({ ...produto, titulo: e.target.value })
                                            }
                                        />
                                    </fieldset>
                                </div>
                            </div>

                            <div className="flex w-full">
                                <div className="card rounded-box grid grow p-8" style={{ padding: '30px' }}>
                                    <fieldset className="fieldset w-full">
                                        <label className="fieldset-legend" htmlFor="idCategoria">Categoria</label>
                                        <select
                                            id="idCategoria"
                                            className="select select-bordered w-full"
                                            value={produto.idCategoria}
                                            onChange={(e) =>
                                                setProduto({ ...produto, idCategoria: e.target.value })
                                            }
                                        >
                                            <option value="">Selecione a Categoria</option>
                                            {listaCategoria.map((cat) => (
                                                <option key={cat.id} value={cat.id}>
                                                    {cat.descricao}
                                                </option>
                                            ))}
                                        </select>
                                    </fieldset>
                                </div>
                            </div>

                            <div className="flex w-full">
                                <div className="card rounded-box grid grow p-8" style={{ padding: '30px' }}>
                                    <fieldset className="fieldset w-full">
                                        <label className="fieldset-legend" htmlFor="descricao">Descrição</label>
                                        <textarea
                                            id="descricao"
                                            className="textarea textarea-bordered w-full"
                                            rows={4}
                                            value={produto.descricao}
                                            onChange={(e) =>
                                                setProduto({ ...produto, descricao: e.target.value })
                                            }
                                        />
                                    </fieldset>
                                </div>
                                <div className="card rounded-box grid grow p-8" style={{ padding: '30px' }}>
                                    <fieldset className="fieldset w-full">
                                        <label className="fieldset-legend" htmlFor="valorUnitario">Valor Unitário</label>
                                        <input
                                            type="number"
                                            id="valorUnitario"
                                            min="0"
                                            step="1"
                                            className="input input-bordered w-full"
                                            value={produto.valorUnitario}
                                            onChange={(e) =>
                                                setProduto({ ...produto, valorUnitario: Number(e.target.value) })
                                            }
                                        />
                                    </fieldset>
                                </div>
                                <div className="card rounded-box grid grow p-8" style={{ padding: '30px' }}>
                                    <fieldset className="fieldset w-full">
                                        <label className="fieldset-legend" htmlFor="tempoEntregaMinimo">Tempo de Entrega Mínimo</label>
                                        <input
                                            type="number"
                                            id="tempoEntregaMinimo"
                                            min="0"
                                            step="1"
                                            className="input input-bordered w-full"
                                            value={produto.tempoEntregaMinimo}
                                            onChange={(e) =>
                                                setProduto({ ...produto, tempoEntregaMinimo: Number(e.target.value) })
                                            }
                                        />
                                    </fieldset>
                                    <fieldset className="fieldset w-full" style={{ marginTop: '15px' }}>
                                        <label className="fieldset-legend" htmlFor="tempoEntregaMaximo">Tempo de Entrega Máximo</label>
                                        <input
                                            type="number"
                                            id="tempoEntregaMaximo"
                                            min="0"
                                            step="1"
                                            className="input input-bordered w-full"
                                            value={produto.tempoEntregaMaximo}
                                            onChange={(e) =>
                                                setProduto({ ...produto, tempoEntregaMaximo: Number(e.target.value) })
                                            }
                                        />
                                    </fieldset>
                                </div>
                            </div>

                            {/* Seção de Imagem do Produto */}
                            <div className="flex w-full">
                                <div className="card rounded-box grid grow p-8" style={{ padding: '30px' }}>
                                    <fieldset className="fieldset w-full">
                                        <label className="fieldset-legend" htmlFor="imagem">
                                            Imagem do Produto
                                        </label>
                                        <input
                                            type="file"
                                            id="imagem"
                                            accept="image/*"
                                            onChange={handleImagemChange}
                                            className="file-input file-input-bordered w-full"
                                        />
                                    </fieldset>

                                    {/* Visualização da imagem selecionada (local) */}
                                    {preview && (
                                        <div className="mt-4">
                                            <p className="text-sm font-semibold text-gray-600 mb-2">
                                                Pré-visualização da imagem:
                                            </p>
                                            <img
                                                src={preview}
                                                alt="Pré-visualização do produto"
                                                className="w-40 h-40 object-contain border border-gray-300 rounded-lg p-2"
                                            />
                                        </div>
                                    )}

                                    {/* Visualização da imagem já existente no servidor */}
                                    {!preview && produto.imagem && (
                                        <div className="mt-4">
                                            <p className="text-sm font-semibold text-gray-600 mb-2">
                                                Imagem cadastrada:
                                            </p>
                                            <img
                                                src={`/imagens_cadastradas/${produto.imagem}`}
                                                alt="Imagem do produto"
                                                className="w-40 h-40 object-contain border border-gray-300 rounded-lg p-2"
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="flex w-full">
                                <div className="card rounded-box grid grow p-8" style={{ padding: '30px' }}>
                                    <div style={{ marginTop: '50px', textAlign: 'left' }}>
                                        <BackButton destino="/produto" />
                                    </div>
                                </div>
                                <div className="card rounded-box grid grow p-8" style={{ padding: '30px' }}>
                                    <div style={{ marginTop: '50px', textAlign: 'right' }}>
                                        <SaveButton save={() => salvar()} />
                                    </div>
                                </div>
                            </div>

                        </form>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
}