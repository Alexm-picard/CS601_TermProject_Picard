import {useAnimatedNumber} from "../hooks/useAnimatedNumber";
import type {IStat} from "../types/IStat";

const SIZE = 120;
const STROKE = 10;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

interface IStatRingProps{
    stat: IStat;
    animate: boolean;
}

//SVG progress ring, stats with a max (the GPAs) fill to value / max
//Plain counts like credit hours draw a full ring while the number counts up
function StatRing({stat, animate}: IStatRingProps){
    const progress = useAnimatedNumber(1, animate);
    const decimals = stat.decimals ?? 0;
    const fraction = stat.max ? stat.value / stat.max : 1;

    //strokeDashoffset hides part of the circle's outline, so a smaller offset shows more of the ring
    const dashOffset = CIRCUMFERENCE * (1 - fraction * progress);
    const [firstWord, ...rest] = stat.label.split(" ");
    const description = stat.max
        ? `${stat.label}: ${stat.value.toFixed(decimals)} out of ${stat.max.toFixed(1)}`
        : `${stat.label}: ${stat.value.toFixed(decimals)}`;

    return (
        <div className="about-item">
            <div className="abt-text stat-ring">
                <svg viewBox={`0 0 ${SIZE} ${SIZE}`} width={SIZE} height={SIZE} role="img" aria-label={description}>
                    <circle className="ring-track" cx={SIZE / 2} cy={SIZE / 2} r={RADIUS} strokeWidth={STROKE} fill="none" />
                    {/*Rotated -90 degrees so the ring starts filling from the top*/}
                    <circle
                        className="ring-fill"
                        cx={SIZE / 2}
                        cy={SIZE / 2}
                        r={RADIUS}
                        strokeWidth={STROKE}
                        fill="none"
                        strokeLinecap="round"
                        strokeDasharray={CIRCUMFERENCE}
                        strokeDashoffset={dashOffset}
                        transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
                    />
                    <text className="ring-value" x="50%" y="50%" dominantBaseline="central" textAnchor="middle">
                        {(stat.value * progress).toFixed(decimals)}
                    </text>
                </svg>
                <p className="small-text">
                    {firstWord}
                    <br /> {rest.join(" ")}
                </p>
            </div>
        </div>
    );
}

export default StatRing;
