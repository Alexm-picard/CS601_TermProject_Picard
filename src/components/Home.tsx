import Section from "./Section";
import DownloadButton from "./DownloadButton";
import type {IDownloadLink} from "../types/IDownloadLink";

interface IHomeProps{
    active: boolean;
    intro: string;
    resume: IDownloadLink;
}

//Landing page with my photo, a short introduction, and the resume download
function Home({active, intro, resume}: IHomeProps){
    return (
        <Section id="home" className="sec1 header" active={active} isHeader>
            <div className="header-content">
                <div className="left-header">
                    <div className="h-shape" />
                    <div className="image">
                        <img src="img/IMG_3499.jpeg" alt="Portrait of Alex Picard" />
                    </div>
                </div>
                <div className="right-header">
                    <h1 className="name">
                        Hi, my name is <span>Alex Picard,</span> and I'm a Software Development Graduate Student.
                    </h1>
                    <p>{intro}</p>
                    <div className="btn-con">
                        <DownloadButton {...resume} />
                    </div>
                </div>
            </div>
        </Section>
    );
}

export default Home;
