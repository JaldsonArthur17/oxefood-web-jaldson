import { useEffect, useState } from "react";
import { IMaskInput } from 'react-imask';
import { useParams } from "react-router-dom";
import { toast } from 'react-toastify';
import BackButton from "../../../shared/components/BackButton";
import Breadcrumbs from "../../../shared/components/Breadcrumbs";
import Footer from "../../../shared/components/Footer";
import Menu from "../../../shared/components/Menu";
import SaveButton from "../../../shared/components/SaveButton";
import { atualizarPorId, buscarPorId, cadastrar } from "../../../shared/services/crudService";
import { MAPPING_CONTROLLER_EMPRESA, saveLogo } from "../service/empresaService";

export default function EmpresaForm() {

    const { idEmpresa } = useParams();
    const [logo, setLogo] = useState(null);
    const [preview, setPreview] = useState(null);
    const [empresa, setEmpresa] = useState({
        site: "",
        cnpj: "",
        inscricaoEstadual: "",
        nomeEmpresarial: "",
        nomeFantasia: "",
        fone: "",
        foneAlternativo: "",
        logo: ""
    });

    useEffect(() => {
        if (idEmpresa) {
            carregarEmpresa();
        }
    }, [idEmpresa]);

    async function carregarEmpresa() {
        try {
            const data = await buscarPorId(MAPPING_CONTROLLER_EMPRESA, idEmpresa);
            setEmpresa({
                site: data.site ?? "",
                cnpj: data.cnpj ?? "",
                inscricaoEstadual: data.inscricaoEstadual ?? "",
                nomeEmpresarial: data.nomeEmpresarial ?? "",
                nomeFantasia: data.nomeFantasia ?? "",
                fone: data.fone ?? "",
                foneAlternativo: data.foneAlternativo ?? "",
                logo: data.logo ?? ""
            });
        } catch (erro) {
            toast.error("Erro ao carregar empresa.");
        }
    }

    const handleLogoChange = (event) => {
        const file = event.target.files[0];
        setLogo(file);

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

    async function atualizaLogo(idEmpresaParam) {
        try {
            let formData = new FormData();
            formData.append('logo', logo);
            await saveLogo(idEmpresaParam, formData);
            toast.success("Logo cadastrada com sucesso!");
        } catch (erro) {
            console.log(erro);
            toast.error("Erro ao tentar salvar a logo da empresa.");
        }
    }

    async function salvar() {
        try {
            if (idEmpresa) {
                await atualizarPorId(MAPPING_CONTROLLER_EMPRESA, idEmpresa, empresa);
                toast.success("Empresa alterada com sucesso!");
                if (logo) {
                    await atualizaLogo(idEmpresa);
                }
            } else {
                const empresaCadastrada = await cadastrar(MAPPING_CONTROLLER_EMPRESA, empresa);
                toast.success("Empresa cadastrada com sucesso!");
                if (logo) {
                    await atualizaLogo(empresaCadastrada.id);
                }
            }
        } catch (erro) {
            toast.error("Erro ao salvar empresa.");
        }
    }

    return (
        <div>
            <Menu />

            {idEmpresa ?
                <Breadcrumbs items={[{ label: "Empresa" }, { label: "Alterar" }]} />
                :
                <Breadcrumbs items={[{ label: "Empresa" }, { label: "Cadastrar" }]} />
            }

            <div style={{ marginTop: '40px', marginLeft: '10%', marginRight: '10%' }}>
                <div className="overflow-x-auto shadow-sm">
                    <div className="flex items-center justify-between mb-6" style={{ marginTop: '20px', marginLeft: '10px', marginRight: '10px' }}>
                        <h1 className="text-3xl font-bold text-gray-800">
                            {idEmpresa ? "Alterar Empresa" : "Nova Empresa"}
                        </h1>
                    </div>
                    <div className="divider divider-info" />
                    <div className="overflow-x-auto" style={{ padding: '30px' }}>
                        <form onSubmit={(e) => e.preventDefault()}>
                            <div className="flex w-full">
                                <div className="card rounded-box grid grow p-8" style={{ padding: '30px' }}>
                                    <fieldset className="fieldset w-full">
                                        <label className="fieldset-legend" htmlFor="nomeEmpresarial">Nome Empresarial</label>
                                        <input type="text" id="nomeEmpresarial" className="input input-bordered w-full"
                                            value={empresa.nomeEmpresarial}
                                            onChange={(e) => setEmpresa({ ...empresa, nomeEmpresarial: e.target.value })} />
                                    </fieldset>
                                </div>
                                <div className="card rounded-box grid grow p-8" style={{ padding: '30px' }}>
                                    <fieldset className="fieldset w-full">
                                        <label className="fieldset-legend" htmlFor="nomeFantasia">Nome Fantasia</label>
                                        <input type="text" id="nomeFantasia" className="input input-bordered w-full"
                                            value={empresa.nomeFantasia}
                                            onChange={(e) => setEmpresa({ ...empresa, nomeFantasia: e.target.value })} />
                                    </fieldset>
                                </div>
                            </div>

                            <div className="flex w-full">
                                <div className="card rounded-box grid grow p-8" style={{ padding: '30px' }}>
                                    <fieldset className="fieldset w-full">
                                        <label className="fieldset-legend" htmlFor="cnpj">CNPJ</label>
                                        <IMaskInput mask="00.000.000/0000-00" value={empresa.cnpj}
                                            onAccept={(value) => setEmpresa({ ...empresa, cnpj: value })}
                                            className="input input-bordered w-full" id="cnpj" />
                                    </fieldset>
                                </div>
                                <div className="card rounded-box grid grow p-8" style={{ padding: '30px' }}>
                                    <fieldset className="fieldset w-full">
                                        <label className="fieldset-legend" htmlFor="inscricaoEstadual">Inscrição Estadual</label>
                                        <IMaskInput mask="000.000.000.000" value={empresa.inscricaoEstadual}
                                            onAccept={(value) => setEmpresa({ ...empresa, inscricaoEstadual: value })}
                                            className="input input-bordered w-full" id="inscricaoEstadual" />
                                    </fieldset>
                                </div>
                                <div className="card rounded-box grid grow p-8" style={{ padding: '30px' }}>
                                    <fieldset className="fieldset w-full">
                                        <label className="fieldset-legend" htmlFor="site">Site</label>
                                        <input type="text" id="site" placeholder="https://www.exemplo.com.br"
                                            className="input input-bordered w-full"
                                            value={empresa.site}
                                            onChange={(e) => setEmpresa({ ...empresa, site: e.target.value })} />
                                    </fieldset>
                                </div>
                            </div>

                            <div className="flex w-full">
                                <div className="card rounded-box grid grow p-8" style={{ padding: '30px' }}>
                                    <fieldset className="fieldset w-full">
                                        <label className="fieldset-legend" htmlFor="fone">Fone</label>
                                        <IMaskInput mask="(00) 0000-0000" value={empresa.fone}
                                            onAccept={(value) => setEmpresa({ ...empresa, fone: value })}
                                            className="input input-bordered w-full" id="fone" />
                                    </fieldset>
                                </div>
                                <div className="card rounded-box grid grow p-8" style={{ padding: '30px' }}>
                                    <fieldset className="fieldset w-full">
                                        <label className="fieldset-legend" htmlFor="foneAlternativo">Fone Alternativo</label>
                                        <IMaskInput mask="(00) 00000-0000" value={empresa.foneAlternativo}
                                            onAccept={(value) => setEmpresa({ ...empresa, foneAlternativo: value })}
                                            className="input input-bordered w-full" id="foneAlternativo" />
                                    </fieldset>
                                </div>
                            </div>

                            {/* Seção delogo*/}
                            <div className="flex w-full">
                                <div className="card rounded-box grid grow p-8" style={{ padding: '30px' }}>
                                    <fieldset className="fieldset w-full">
                                        <label className="fieldset-legend" htmlFor="logo">
                                            Logo da Empresa
                                        </label>
                                        <input
                                            type="file"
                                            id="logo"
                                            accept="image/*"
                                            onChange={handleLogoChange}
                                            className="file-input file-input-bordered w-full"
                                        />
                                    </fieldset>

                                    {preview && (
                                        <div className="mt-4">
                                            <p className="text-sm font-semibold text-gray-600 mb-2">
                                                Pré-visualização da logo:
                                            </p>
                                            <img
                                                src={preview}
                                                alt="Pré-visualização da logo"
                                                className="w-40 h-40 object-contain border border-gray-300 rounded-lg p-2"
                                            />
                                        </div>
                                    )}

                                    {!preview && empresa.logo && (
                                        <div className="mt-4">
                                            <p className="text-sm font-semibold text-gray-600 mb-2">
                                                Logo cadastrada:
                                            </p>
                                            <img
                                                src={`/imagens_cadastradas/${empresa.logo}`}
                                                alt="Logo da empresa"
                                                className="w-40 h-40 object-contain border border-gray-300 rounded-lg p-2"
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="flex w-full">
                                <div className="card rounded-box grid grow p-8" style={{ padding: '30px' }}>
                                    <div style={{ marginTop: '50px', textAlign: 'left' }}>
                                        <BackButton destino="/empresa" />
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