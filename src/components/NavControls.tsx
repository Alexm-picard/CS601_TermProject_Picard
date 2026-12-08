import type {INavItem} from "../types/INavItem";

interface INavControlsProps{
    items: INavItem[];
    active: string;
    onNavigate: (id: string) => void;
}

//Round buttons on the side of the page (bottom bar on phones) that switch sections
function NavControls({items, active, onNavigate}: INavControlsProps){
    return (
        <nav className="controlls" aria-label="Sections">
            {items.map((item) => (
                <button
                    key={item.id}
                    type="button"
                    className={item.id === active ? "control active-btn" : "control"}
                    aria-label={item.label}
                    title={item.label}
                    aria-current={item.id === active ? "page" : undefined}
                    onClick={() => onNavigate(item.id)}
                >
                    <i className={item.icon} aria-hidden="true" />
                </button>
            ))}
        </nav>
    );
}

export default NavControls;
