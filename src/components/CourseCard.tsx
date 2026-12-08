import type {KeyboardEvent} from "react";
import type {ICourse} from "../types/ICourse";

interface ICourseCardProps{
    course: ICourse;
    revealed: boolean;
    onToggle: () => void;
}

//Picture card for a class, clicking it (or Enter/Space) fades the picture to show the details underneath
function CourseCard({course, revealed, onToggle}: ICourseCardProps){
    function handleKey(ev: KeyboardEvent<HTMLDivElement>){
        if(ev.key === "Enter" || ev.key === " "){
            ev.preventDefault();
            onToggle();
        }
    }

    return (
        <div className="blogs">
            {/*Details side, only focusable while it is the side being shown*/}
            <div
                className={revealed ? "class" : "class concealed"}
                role="button"
                tabIndex={revealed ? 0 : -1}
                aria-hidden={!revealed}
                aria-label={`${course.code} details. Activate to show the picture again.`}
                onClick={onToggle}
                onKeyDown={handleKey}
            >
                <div className="blog-text">
                    <h4>{course.code}</h4>
                    {course.required && <p>Required?: {course.required}</p>}
                    {course.grade && <p>Grade: {course.grade}</p>}
                    {course.why && (
                        <p>{course.grade ? "Why I took this course" : "Why I'm taking this course"}: {course.why}</p>
                    )}
                    {course.description && <p>Description: {course.description}</p>}
                </div>
            </div>
            {/*Picture side*/}
            <div
                className={revealed ? "blog revealed" : "blog"}
                role="button"
                tabIndex={revealed ? -1 : 0}
                aria-hidden={revealed}
                aria-expanded={revealed}
                aria-label={`${course.code}, ${course.name}. Activate for grade and description.`}
                onClick={onToggle}
                onKeyDown={handleKey}
            >
                <img className={course.fit ? "fit" : undefined} src={course.image} alt={course.alt} loading="lazy" />
                <div className="blog-text">
                    <h4>{course.code}</h4>
                    <p>{course.name}</p>
                </div>
            </div>
        </div>
    );
}

export default CourseCard;
