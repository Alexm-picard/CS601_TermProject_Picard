//One row of contact info, href is only set when the text is a link
export interface IContactItem{
    label: string;
    icon: string;
    text: string;
    href?: string;
}
