import {useState, type DragEvent} from "react";
import Section from "./Section";
import MainTitle from "./MainTitle";
import ProjectCard from "./ProjectCard";
import {useProjectOrder} from "../hooks/useProjectOrder";
import type {IProject} from "../types/IProject";

//Custom data type so the drop only accepts project cards, not dragged text or files
const DRAG_TYPE = "text/x-project-id";

interface IPortfolioProps{
    active: boolean;
    projects: IProject[];
}

//Portfolio page, visitors can reorder the projects with the HTML5 Drag and Drop API
function Portfolio({active, projects}: IPortfolioProps){
    const {ordered, move, reset, isCustom} = useProjectOrder(projects);
    const [draggingId, setDraggingId] = useState<string | null>(null);
    const [overId, setOverId] = useState<string | null>(null);
    const [announcement, setAnnouncement] = useState("");

    //Screen readers read this message out after each move
    function announceMove(id: string, toIndex: number){
        const title = projects.find((p) => p.id === id)?.title ?? "Project";
        const position = Math.max(1, Math.min(toIndex + 1, projects.length));
        setAnnouncement(`${title} moved to position ${position} of ${projects.length}.`);
    }

    function dragstartHandler(ev: DragEvent<HTMLDivElement>, id: string){
        ev.dataTransfer.setData(DRAG_TYPE, id);
        ev.dataTransfer.effectAllowed = "move";
        setDraggingId(id);
    }

    //preventDefault is what allows a drop on this card
    function dragoverHandler(ev: DragEvent<HTMLDivElement>, id: string){
        if(!ev.dataTransfer.types.includes(DRAG_TYPE)){
            return;
        }
        ev.preventDefault();
        ev.dataTransfer.dropEffect = "move";
        if(overId !== id){
            setOverId(id);
        }
    }

    function dropHandler(ev: DragEvent<HTMLDivElement>, toIndex: number){
        ev.preventDefault();
        const id = ev.dataTransfer.getData(DRAG_TYPE);
        if(id){
            move(id, toIndex);
            announceMove(id, toIndex);
        }
        dragendHandler();
    }

    function dragendHandler(){
        setDraggingId(null);
        setOverId(null);
    }

    function keyboardMove(id: string, toIndex: number){
        move(id, toIndex);
        announceMove(id, toIndex);
    }

    function resetOrder(){
        reset();
        setAnnouncement("Original project order restored.");
    }

    return (
        <Section id="portfolio" className="sec3" active={active}>
            <MainTitle lead="My" highlight="Portfolio" background="My Work" />
            <p className="port-text">
                Some work and projects I have done. I classify technical projects as thing that I have spent over ten hours on,
                or if it is a team project averages more than ten hours a person.
            </p>
            <div className="reorder-bar">
                <p>
                    <i className="fa-solid fa-arrows-up-down-left-right" aria-hidden="true" /> Drag the projects to arrange them
                    in your own order. It is saved in this browser.
                </p>
                {isCustom && (
                    <button type="button" className="reset-order" onClick={resetOrder}>
                        <i className="fa-solid fa-rotate-left" aria-hidden="true" /> Reset order
                    </button>
                )}
            </div>
            <p className="sr-only" role="status" aria-live="polite">{announcement}</p>
            <div className="portfolios">
                {ordered.map((project, index) => (
                    <ProjectCard
                        key={project.id}
                        project={project}
                        index={index}
                        total={ordered.length}
                        isDragging={draggingId === project.id}
                        isDropTarget={overId === project.id && draggingId !== project.id}
                        onDragStart={dragstartHandler}
                        onDragOver={dragoverHandler}
                        onDrop={dropHandler}
                        onDragEnd={dragendHandler}
                        onMove={keyboardMove}
                    />
                ))}
            </div>
        </Section>
    );
}

export default Portfolio;
