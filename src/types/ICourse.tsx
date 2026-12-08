//Matches the shape of each class in data/courses.json
export interface ICourse{
    code: string;
    name: string;
    image: string; //Path to the class image in /public
    alt: string;
    fit?: boolean; //Show the whole image instead of cropping it
    grade?: string; //Completed classes have a grade
    required?: string; //Current classes say if they are required instead
    why?: string;
    description?: string;
}

//A heading with the classes under it, e.g. Math Classes
export interface ICourseGroup{
    heading: string;
    courses: ICourse[];
}
