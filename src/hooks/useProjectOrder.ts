import {useEffect, useState} from "react";
import type {IProject} from "../types/IProject";

const STORAGE_KEY = "portfolio-project-order";

//Loads the order saved in localStorage, ignoring ids that no longer exist and adding any new projects at the end
function loadOrder(projects: IProject[]): string[]{
    const defaultOrder = projects.map((p) => p.id);
    try{
        const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
        if(!Array.isArray(saved)){
            return defaultOrder;
        }
        const known = saved.filter((id) => defaultOrder.includes(id));
        return [...known, ...defaultOrder.filter((id) => !known.includes(id))];
    }catch{
        return defaultOrder;
    }
}

//Keeps track of the order the visitor dragged the projects into
export function useProjectOrder(projects: IProject[]){
    const [order, setOrder] = useState(() => loadOrder(projects));
    const isCustom = order.some((id, i) => id !== projects[i]?.id);

    //Only save when the order differs from the original
    useEffect(() => {
        if(isCustom){
            localStorage.setItem(STORAGE_KEY, JSON.stringify(order));
        }else{
            localStorage.removeItem(STORAGE_KEY);
        }
    }, [order, isCustom]);

    //Moves one project to a new position, the index is clamped so it can't go off either end
    function move(id: string, toIndex: number){
        setOrder((current) => {
            const from = current.indexOf(id);
            const to = Math.max(0, Math.min(toIndex, current.length - 1));
            if(from === -1 || from === to){
                return current;
            }
            const next = [...current];
            next.splice(from, 1);
            next.splice(to, 0, id);
            return next;
        });
    }

    function reset(){
        setOrder(projects.map((p) => p.id));
    }

    const ordered = order
        .map((id) => projects.find((p) => p.id === id))
        .filter((p) => p !== undefined);

    return {ordered, move, reset, isCustom};
}
