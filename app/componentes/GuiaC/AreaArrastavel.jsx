"use client";

import { useRef, useState } from "react";

const LIMITE_ARRASTE = 5;

export default function AreaArrastavel({
    children,
    className = "",
    viewportRef,
    onRolar,
}) {
    const interno = useRef(null);
    const ref = viewportRef ?? interno;
    const arraste = useRef({ ativo: false, moveu: false, inicioY: 0, topoInicial: 0 });
    const [arrastando, setArrastando] = useState(false);

    function aoPressionar(e) {
        // Só mouse: no toque a rolagem nativa já funciona
        if (e.pointerType !== "mouse" || e.button !== 0) return;
        arraste.current = {
            ativo: true,
            moveu: false,
            inicioY: e.clientY,
            topoInicial: ref.current.scrollTop,
        };
    }

    function aoMover(e) {
        const a = arraste.current;
        if (!a.ativo) return;

        const delta = e.clientY - a.inicioY;
        if (!a.moveu && Math.abs(delta) < LIMITE_ARRASTE) return;

        if (!a.moveu) {
            a.moveu = true;
            setArrastando(true);
            ref.current.setPointerCapture(e.pointerId);
        }
        ref.current.scrollTop = a.topoInicial - delta;
    }

    function aoSoltar(e) {
        const a = arraste.current;
        if (!a.ativo) return;
        a.ativo = false;

        if (a.moveu && ref.current.hasPointerCapture(e.pointerId)) {
            ref.current.releasePointerCapture(e.pointerId);
        }
        setArrastando(false);
    }

    function bloquearCliqueAposArraste(e) {
        if (arraste.current.moveu) {
            e.stopPropagation();
            e.preventDefault();
            arraste.current.moveu = false;
        }
    }

    return (
        <div
            ref={ref}
            onPointerDown={aoPressionar}
            onPointerMove={aoMover}
            onPointerUp={aoSoltar}
            onPointerCancel={aoSoltar}
            onClickCapture={bloquearCliqueAposArraste}
            onScroll={(e) => onRolar?.(e.currentTarget.scrollTop)}
            className={`select-none overflow-y-auto overflow-x-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${arrastando ? "cursor-grabbing" : "cursor-grab"
                } ${className}`}
        >
            {children}
        </div>
    );
}