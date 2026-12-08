import type {DragEvent, KeyboardEvent} from "react";
import type {IProject} from "../types/IProject";

interface IProjectCardProps{
    project: IProject;
    index: number;
    total: number;
    isDragging: boolean;
    isDropTarget: boolean;
    onDragStart: (ev: DragEvent<HTMLDivElement>, id: string) => void;
    onDragOver: (ev: DragEvent<HTMLDivElement>, id: string) => void;
    onDrop: (ev: DragEvent<HTMLDivElement>, index: number) => void;
    onDragEnd: () => void;
    onMove: (id: string, toIndex: number) => void;
}

//Arrow keys move the card one spot back or forward
const KEY_STEPS: Record<string, number> = {ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1};

//A project card, the whole card is draggable and the details show on hover
function ProjectCard({project, index, total, isDragging, isDropTarget, onDragStart, onDragOver, onDrop, onDragEnd, onMove}: IProjectCardProps){
    //Keyboard alternative to dragging for people who don't use a mouse
    function handleKey(ev: KeyboardEvent<HTMLButtonElement>){
        const step = KEY_STEPS[ev.key];
        if(step === undefined){
            return;
        }
        ev.preventDefault();
        onMove(project.id, index + step);
    }

    let classes = "portfolio-item";
    if(isDragging){
        classes += " dragging";
    }
    if(isDropTarget){
        classes += " drop-target";
    }

    return (
        <div
            className={classes}
            draggable
            onDragStart={(ev) => onDragStart(ev, project.id)}
            onDragOver={(ev) => onDragOver(ev, project.id)}
            onDrop={(ev) => onDrop(ev, index)}
            onDragEnd={onDragEnd}
        >
            <button
                type="button"
                className="drag-handle"
                aria-label={`Reorder ${project.title}, position ${index + 1} of ${total}. Use arrow keys to move.`}
                title="Drag to reorder (or focus and use arrow keys)"
                onKeyDown={handleKey}
            >
                <i className="fa-solid fa-grip-vertical" aria-hidden="true" />
            </button>
            <div className="image">
                {/*draggable={false} so the browser drags the card, not just the picture*/}
                <img src={project.image} alt={project.alt} draggable={false} loading="lazy" />
            </div>
            <div className="hover-items">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="icons">
                    {project.links.map((link) => {
                        const isGithub = link.kind === "github";
                        const label = link.label ?? (isGithub ? "GitHub repository" : "Live site");
                        return (
                            <a
                                key={link.href}
                                href={link.href}
                                target="_blank"
                                rel="noreferrer"
                                className="icon"
                                draggable={false}
                                title={label}
                                aria-label={`${project.title}: ${label}`}
                            >
                                <i className={isGithub ? "fa-brands fa-github" : "fas fa-globe"} aria-hidden="true" />
                            </a>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

export default ProjectCard;
