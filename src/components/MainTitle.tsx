interface IMainTitleProps{
    lead: string;
    highlight: string;
    background: string;
}

//Big section heading with a highlighted word and faded text behind it
function MainTitle({lead, highlight, background}: IMainTitleProps){
    return (
        <div className="main-title">
            <h2>
                {lead} <span>{highlight}</span>
                <span className="bg-text" aria-hidden="true">{background}</span>
            </h2>
        </div>
    );
}

export default MainTitle;
