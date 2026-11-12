import { BrowserRouter, Route, Routes } from "react-router-dom";
import AuthenticationForm from "../features/authentication/page/AuthenticationForm";
import ClienteForm from "../features/cliente/page/ClienteForm";
import ClientePage from "../features/cliente/page/ClientePage";
import EmpresaForm from "../features/empresa/page/EmpresaForm";
import EmpresaPage from "../features/empresa/page/empresaPage";
import { default as HomePage } from "../features/home/page/Home";
import ProdutoForm from "../features/produto/page/ProdutoForm";
import ProdutoPage from "../features/produto/page/ProdutoPage";
import VotoForm from "../features/voto/page/VotoForm";
import VotoPage from "../features/voto/page/VotoPage";
import ProtectedRoute from "../shared/util/ProtectedRoute";


export default function Router() {

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<AuthenticationForm />} />
                <Route path="/home" element={<ProtectedRoute><HomePage /></ProtectedRoute>}/>
                <Route path="/auth" element={<AuthenticationForm />} />
                <Route path="/cliente" element={<ProtectedRoute><ClientePage /></ProtectedRoute>} />
                <Route path="/produto" element={<ProdutoPage />} />
                <Route path="/empresa" element={<EmpresaPage />} />
                <Route path="/voto" element={<VotoPage />} />
                <Route path="/cliente-form/:idCliente?" element={<ClienteForm />} />
                <Route path="/produto-form/:idProduto?" element={<ProdutoForm />} />
                <Route path="/empresa-form/:idEmpresa?" element={<EmpresaForm />} />
                <Route path="/voto-form/:idVoto?" element={<VotoForm />} />
            </Routes>
        </BrowserRouter>
    );
}