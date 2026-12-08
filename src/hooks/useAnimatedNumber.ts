import {useEffect, useState} from "react";

//Counts from 0 up to target (with an ease-out curve) every time run turns true
//Visitors who turn on reduced motion in their OS settings just see the final number
export function useAnimatedNumber(target: number, run: boolean, duration = 1200): number{
    const [value, setValue] = useState(0);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    useEffect(() => {
        if(!run || reduceMotion){
            return;
        }

        let frame = 0;
        const start = performance.now();

        //Runs once per animation frame until the duration is up
        const tick = (now: number) => {
            const t = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - t, 3);
            setValue(target * eased);
            if(t < 1){
                frame = requestAnimationFrame(tick);
            }
        };
        frame = requestAnimationFrame(tick);

        //Reset when leaving the section so the next visit starts from 0 again
        return () => {
            cancelAnimationFrame(frame);
            setValue(0);
        };
    }, [target, run, duration, reduceMotion]);

    if(!run){
        return 0;
    }
    return reduceMotion ? target : value;
}
