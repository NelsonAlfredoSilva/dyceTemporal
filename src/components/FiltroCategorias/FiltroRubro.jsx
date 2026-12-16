import { useFiltroCategorias } from "./useFiltroCategoria.js";
import "./FiltroCategoriasMenu.css";

export const FiltroRubro = ({
    nombrerubro = [],
    seleccionados = [],
    onFiltrar
}) => {
    const { toggleSubcategoria } = useFiltroCategorias(seleccionados, onFiltrar);

    if (!Array.isArray(nombrerubro) || nombrerubro.length === 0) {
        return null;
    }

    return (
        <div className="menuCategorias">
            <h3 className="tituloFiltros">
                Rubros
            </h3>

            <div className="menuCategoriasLista">
                <div className="menuSubcategorias">
                    {nombrerubro.map((rubro) => (
                        <div
                            className={`menuSubcategoria ${
                                seleccionados.includes(rubro)
                                    ? "menuSubcategoriaSeleccionada"
                                    : ""
                            }`}
                            key={rubro}
                            onClick={() => toggleSubcategoria(rubro, false)}
                        >
                            {rubro}
                            
                        </div>
                        
                    ))}
                </div>
            </div>
        </div>
    );
};