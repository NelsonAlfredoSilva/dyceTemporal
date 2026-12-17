import { useState } from "react";
import { useLocation } from "react-router-dom";
import { CardProduct } from "../../../components/CardProduct/CardProduct";
import { ListaProduct } from "../../../components/CardProduct/ListaProduct";
import { FiltroRubro } from "../../../components/FiltroCategorias/FiltroRubro";
import { Buscador } from "../../../components/Buscador/Buscador";
import { WspFloat } from "../../../components/WspFloat/WspFloat";
import { SubirFloat } from "../../../components/SubirFloat/SubirFloat";
import { useProductos } from "../../../context/ProductosContext";

import "./ListaCat.css";

export const ListaCat = () => {
    const location = useLocation();
    const { productos } = useProductos();
    const [orden, setOrden] = useState("");

    const [busqueda, setBusqueda] = useState('');
    const [subFiltradas, setSubFiltradas] = useState(
        location.state?.subFiltradas || []
    );
    const [mostrarFiltros, setMostrarFiltros] = useState(false);
    const [vista, setVista] = useState("list");

    // Rubros de la subcategoría activa y rubros seleccionados
    const [rubroSeleccionado, setRubroSeleccionado] = useState([]);

    const rubrosDisponibles = [...new Set(
        productos
            .filter(p => subFiltradas.length === 0 || subFiltradas.includes(p.subcategoria))
            .map(p => p.nombrerubro)
            .filter(Boolean)
    )];
    console.log({
    subFiltradas,
    rubrosDisponibles,
    muestraProducto: productos[0]
});

    const productosFiltrados = productos
        .filter(p =>
            subFiltradas.length === 0 ||
            subFiltradas.includes(p.subcategoria)
        )
        .filter(p =>
            rubroSeleccionado.length === 0 ||
            rubroSeleccionado.includes(p.nombrerubro)
        )
        .filter(p =>
            p.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
            p.descripcion.toLowerCase().includes(busqueda.toLowerCase())
        )
        .sort((a, b) => {
            switch (orden) {
                case "precio-asc": return a.prec - b.prec;
                case "precio-desc": return b.prec - a.prec;
                case "disponibilidad":
                    return (b.stock > 0) - (a.stock > 0);
                case "nombre-asc": return a.nombre.localeCompare(b.nombre, "es");
                case "nombre-desc": return b.nombre.localeCompare(a.nombre, "es");
                default: return 0;
            }
        });

    return (
        <>
            <WspFloat />
            <SubirFloat />
            <section className="catalogoFiltros">
                <Buscador onBuscar={setBusqueda} />
            </section>
            <section className="menuProd">

                {mostrarFiltros && (
                    <div
                        className="menuOverlayFiltros"
                        onClick={() => setMostrarFiltros(false)}
                    ></div>
                )}

                <aside className={`menuSidebar ${mostrarFiltros ? "menuSidebarAbierto" : ""}`}>

                    <div className="menuSidebarHeader">
                        <ion-icon
                            name="close-outline"
                            className="cerrarSidebar"
                            onClick={() => setMostrarFiltros(false)}
                        ></ion-icon>
                    </div>

                    <FiltroRubro
                        nombrerubro={rubrosDisponibles}
                        seleccionados={rubroSeleccionado}
                        onFiltrar={(rubros) => {
                            setRubroSeleccionado(rubros);
                            setMostrarFiltros(false);
                            
                        }}
                    />
                    
                    

                </aside>

                <div className="menuProductosContainer">

                    <div className="menuProductosOp">
                        <button
                            className="btnAbrirFiltros"
                            onClick={() => setMostrarFiltros(true)}
                        >
                            <ion-icon name="options-outline"></ion-icon>
                            Filtros
                        </button>
                        <div className="menuProductosOrdenamiento">
                            <select className="selectorOrdenamiento" value={orden} onChange={(e) => setOrden(e.target.value)}>
                                <option value="nombre-asc">Nombre (A-Z)</option>
                                <option value="nombre-desc">Nombre (Z-A)</option>
                                <option value="precio-asc">Menor precio</option>
                                <option value="precio-desc">Mayor precio</option>
                                <option value="disponibilidad">Stock</option>
                            </select>
                        </div>
                        <div className="menuProductosVistaContainer">
                            <ion-icon
                                name={vista === "grid" ? "list-outline" : "grid-outline"}
                                className="iconVista"
                                onClick={() => setVista(vista === "grid" ? "list" : "grid")}
                            ></ion-icon>
                        </div>
                    </div>

                    <div className="menuCategoriasActivas">
                        {subFiltradas.map(sub => (
                            <div className="menuCategoriaTag" key={sub}>
                                <span>{sub}</span>
                                <ion-icon
                                    name="close-outline"
                                    onClick={() =>
                                        setSubFiltradas(
                                            subFiltradas.filter(c => c !== sub)
                                        )
                                    }
                                ></ion-icon>
                            </div>
                        ))}
                        {rubroSeleccionado.map(rubro => (
                            <div className="menuCategoriaTag menuCategoriaRubro" key={rubro}>
                                <span>{rubro}</span>
                                <ion-icon
                                    name="close-outline"
                                    onClick={() =>
                                        setRubroSeleccionado(
                                            rubroSeleccionado.filter(r => r !== rubro)
                                        )
                                    }
                                ></ion-icon>
                            </div>
                        ))}
                    </div>

                    <div className={`menuCategoriasProd ${vista}`}>
                        {productosFiltrados.map(producto => (
                            vista === "grid" ? (
                                <CardProduct key={producto.id} {...producto} />
                            ) : (
                                <ListaProduct key={producto.id} {...producto} />
                            )
                        ))}
                    </div>

                </div>

            </section>
        </>
    );
};
/*-- CATALOGO*/