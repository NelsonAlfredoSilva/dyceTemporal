import { useFiltroCategorias } from "./useFiltroCategoria.js";
import "./FiltroCategoriasMenu.css";

export const FiltroRubro = ({
    nombrerubro = [],
    seleccionados = [],
    onFiltrar
}) => {
    const { toggleSubcategoria } = useFiltroCategorias(seleccionados, onFiltrar);
    //verifica que el array no venga vacio o con cosas que no correspondan (ej:objetos o string)
    //Array.isArray(nombrerubro) --> si no es array  no muestra nada
    //nombrerubro.length === 0 --> si el array viene vacio no muestra nada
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