import type {ReactNode} from "react";
import Footer from "./Footer";

interface ISectionProps{
    id: string;
    className: string;
    active: boolean;
    isHeader?: boolean;
    children: ReactNode;
}

//One full screen page of the site, only the active one is displayed (see .active in App.css)
//The home page is a <header>, every other page is a <section>
function Section({id, className, active, isHeader = false, children}: ISectionProps){
    const classes = active ? `section ${className} active` : `section ${className}`;

    if(isHeader){
        return (
            <header id={id} className={classes}>
                {children}
                <Footer />
            </header>
        );
    }

    return (
        <section id={id} className={classes}>
            {children}
            <Footer />
        </section>
    );
}

export default Section;
