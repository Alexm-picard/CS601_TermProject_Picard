import "./App.css";
import {useEffect, useState} from "react";
import Home from "./components/Home";
import About from "./components/About";
import Portfolio from "./components/Portfolio";
import Classes from "./components/Classes";
import Contact from "./components/Contact";
import NavControls from "./components/NavControls";
import ThemeToggle from "./components/ThemeToggle";
import siteData from "./data/site.json";
import projectData from "./data/projects.json";
import courseData from "./data/courses.json";
import type {INavItem} from "./types/INavItem";
import type {IProject} from "./types/IProject";
import type {ICourseGroup} from "./types/ICourse";
import type {IImageCredit} from "./types/IImageCredit";

//Site content loaded from the JSON files
const navItems: INavItem[] = siteData.navItems;
const projects: IProject[] = projectData.projects;
const courseGroups: ICourseGroup[] = courseData.courseGroups;
const imageCredits: IImageCredit[] = courseData.imageCredits;

//Reads the section id from the URL, e.g. #about, and falls back to home
function sectionFromHash(): string{
    const id = window.location.hash.slice(1);
    return navItems.some((item) => item.id === id) ? id : "home";
}

//Only one section is shown at a time, the URL hash decides which one so refresh and back/forward work
function App(){
    const [active, setActive] = useState(sectionFromHash);

    useEffect(() => {
        const onHashChange = () => setActive(sectionFromHash());
        window.addEventListener("hashchange", onHashChange);
        return () => window.removeEventListener("hashchange", onHashChange);
    }, []);

    //Start each section at the top of the page
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [active]);

    function navigate(id: string){
        if(id !== active){
            window.location.hash = id;
        }
    }

    return (
        <>
            <Home active={active === "home"} intro={siteData.intro} resume={siteData.resume} />
            <main>
                <About
                    active={active === "about"}
                    aboutText={siteData.aboutText}
                    resume={siteData.resume}
                    stats={siteData.stats}
                    skillGroups={siteData.skillGroups}
                    timeline={siteData.timeline}
                />
                <Portfolio active={active === "portfolio"} projects={projects} />
                <Classes
                    active={active === "blogs"}
                    courseGroups={courseGroups}
                    imageCredits={imageCredits}
                    transcripts={siteData.transcripts}
                />
                <Contact
                    active={active === "contact"}
                    email={siteData.contactEmail}
                    contactItems={siteData.contactItems}
                    socialLinks={siteData.socialLinks}
                />
            </main>
            <NavControls items={navItems} active={active} onNavigate={navigate} />
            <ThemeToggle />
        </>
    );
}

export default App;
