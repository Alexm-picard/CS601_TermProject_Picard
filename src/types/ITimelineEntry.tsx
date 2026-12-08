//One job or degree on the About timeline
export interface ITimelineEntry{
    kind: string; //"education" or "work", decides the icon
    duration: string;
    title: string;
    organization: string;
    description: string;
}
