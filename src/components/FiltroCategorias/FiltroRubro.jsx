import { useFiltroCategorias } from "./useFiltroCategoria.js";
import "./FiltroCategoriasMenu.css";

export const FiltroRubro = ({
    rubros,
    seleccionados,
    onFiltrar
}) => {
    const { toggleSubcategoria } = useFiltroCategorias(seleccionados, onFiltrar);

    if (!rubros.length) return null;

    return (
        <div className="menuCategorias">
            <h3 className="tituloFiltros">
                Rubros
            </h3>

            <div className="menuCategoriasLista">
                <div className="menuSubcategorias">
                    {rubros.map((rubro) => (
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