import type {IDownloadLink} from "../types/IDownloadLink";

//Button that downloads a file, the file keeps its original name
function DownloadButton({label, href}: IDownloadLink){
    const fileName = href.split("/").pop();

    return (
        <a href={href} download={fileName} className="main-btn">
            <span className="btn-text">{label}</span>
            <span className="btn-icon"><i className="fas fa-download" aria-hidden="true" /></span>
        </a>
    );
}

export default DownloadButton;
