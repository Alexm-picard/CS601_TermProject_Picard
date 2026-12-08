//A link shown on a project card
export interface IProjectLink{
    href: string;
    kind: string; //"site" or "github", decides the icon
    label?: string;
}

//Matches the shape of each object in data/projects.json
export interface IProject{
    id: string;
    title: string;
    image: string; //Path to the project image in /public
    alt: string;
    description: string;
    links: IProjectLink[];
}
