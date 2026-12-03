import { api } from "../../../shared/services/api";

export const MAPPING_CONTROLLER_EMPRESA = '/empresa';

export async function filtrar(param) {
    const response = await api.post(MAPPING_CONTROLLER_EMPRESA + "/filtrar", param);
    return response.data;
}

export async function saveLogo(idEmpresa, formData) {
    const response = await api.post(MAPPING_CONTROLLER_EMPRESA + "/logo/" + idEmpresa, formData);
    return response.data;
}