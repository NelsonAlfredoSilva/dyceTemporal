import { useEffect, useState } from "react";
import "./SubirFloat.css";

export const SubirFloat = () => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const manejarScroll = () => {
            setVisible(window.scrollY > 400);
        };

        window.addEventListener("scroll", manejarScroll);
        return () => window.removeEventListener("scroll", manejarScroll);
    }, []);

    const irArriba = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    if (!visible) return null;

    return (
        <button
            type="button"
            className="subirFloat"
            onClick={irArriba}
            aria-label="Subir al inicio"
        >
            <ion-icon name="arrow-up-outline"></ion-icon>
        </button>
    );
};