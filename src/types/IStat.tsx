//A number shown in an SVG ring in the About section
export interface IStat{
    label: string;
    value: number;
    max?: number; //When set the ring fills to value / max, e.g. a GPA out of 4.0
    decimals?: number;
}
