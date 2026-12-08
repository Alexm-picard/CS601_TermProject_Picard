import {useState, type ChangeEvent, type FormEvent} from "react";
import Section from "./Section";
import MainTitle from "./MainTitle";
import type {IContactItem} from "../types/IContactItem";
import type {ISocialLink} from "../types/ISocialLink";

//The fields of the contact form
interface IFormValues{
    name: string;
    email: string;
    subject: string;
    message: string;
}

type FieldName = keyof IFormValues;

interface IContactProps{
    active: boolean;
    email: string;
    contactItems: IContactItem[];
    socialLinks: ISocialLink[];
}

const EMPTY_FORM: IFormValues = {name: "", email: "", subject: "", message: ""};
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

//Returns the names of the fields that are not filled in correctly
function validate(values: IFormValues): FieldName[]{
    const invalid: FieldName[] = [];
    if(values.name.trim().length < 2){
        invalid.push("name");
    }
    if(!EMAIL_PATTERN.test(values.email.trim())){
        invalid.push("email");
    }
    if(values.subject.trim().length < 2){
        invalid.push("subject");
    }
    if(values.message.trim().length < 10){
        invalid.push("message");
    }
    return invalid;
}

//Contact page: my contact info on the left and a web form on the right
//The form is sent with fetch to FormSubmit, which emails it to me (the /ajax/ URL returns JSON instead of redirecting)
function Contact({active, email, contactItems, socialLinks}: IContactProps){
    const [values, setValues] = useState(EMPTY_FORM);
    const [invalid, setInvalid] = useState<FieldName[]>([]);
    const [honey, setHoney] = useState("");
    const [status, setStatus] = useState("idle"); //idle, sending, success, or error
    const [statusMessage, setStatusMessage] = useState("");

    //Update the field that changed and clear its error highlight
    function handleChange(ev: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>){
        const name = ev.target.name as FieldName;
        setValues({...values, [name]: ev.target.value});
        setInvalid(invalid.filter((field) => field !== name));
    }

    async function handleSubmit(ev: FormEvent<HTMLFormElement>){
        ev.preventDefault();

        const errors = validate(values);
        setInvalid(errors);
        if(errors.length > 0){
            setStatus("error");
            setStatusMessage("Please enter your name, a valid email, a subject, and a message of at least 10 characters.");
            document.getElementById(`cf-${errors[0]}`)?.focus();
            return;
        }

        setStatus("sending");
        setStatusMessage("Sending...");
        try{
            const response = await fetch(`https://formsubmit.co/ajax/${email}`, {
                method: "POST",
                headers: {"Content-Type": "application/json", Accept: "application/json"},
                body: JSON.stringify({
                    ...values,
                    _subject: `Portfolio contact: ${values.subject}`,
                    _honey: honey,
                    _captcha: "false",
                    _template: "table"
                })
            });
            const result = await response.json().catch(() => ({}));
            if(!response.ok || String(result.success) === "false"){
                throw new Error(result.message ?? "Request failed");
            }
            setValues(EMPTY_FORM);
            setStatus("success");
            setStatusMessage("Thanks! Your message has been sent. I'll get back to you soon.");
        }catch{
            setStatus("error");
            setStatusMessage(`Sorry, your message could not be sent. Please email me directly at ${email}.`);
        }
    }

    //Props every field shares
    function fieldProps(name: FieldName){
        return {
            id: `cf-${name}`,
            name: name,
            value: values[name],
            onChange: handleChange,
            required: true,
            className: invalid.includes(name) ? "invalid" : undefined,
            "aria-invalid": invalid.includes(name)
        };
    }

    return (
        <Section id="contact" className="sec5 contact" active={active}>
            <div className="contact-container">
                <MainTitle lead="Contact" highlight="me" background="Contact Info" />
                <div className="contact-content-con">
                    <div className="left-contact">
                        <h4>Contact Info</h4>
                        <p>Information</p>
                        <div className="contact-info">
                            {contactItems.map((item) => (
                                <div className="contact-item" key={item.label}>
                                    <div className="icon">
                                        <i className={item.icon} aria-hidden="true" />
                                        {item.label}
                                    </div>
                                    <p>
                                        :{" "}
                                        {item.href ? (
                                            <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                                                {item.text}
                                            </a>
                                        ) : (
                                            item.text
                                        )}
                                    </p>
                                </div>
                            ))}
                        </div>
                        <div className="contact-icons">
                            <div className="contact-icon">
                                {socialLinks.map((link) => (
                                    <a key={link.href} href={link.href} target="_blank" rel="noreferrer" aria-label={link.label}>
                                        <i className={link.icon} aria-hidden="true" />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="right-contact">
                        {/*noValidate turns off the browser's popups so validate() can show its own messages*/}
                        <form className="contact-form" onSubmit={handleSubmit} noValidate>
                            <div className="input-control i-c-2">
                                <label htmlFor="cf-name" className="sr-only">Your name</label>
                                <input type="text" placeholder="Your Name" autoComplete="name" maxLength={100} {...fieldProps("name")} />
                                <label htmlFor="cf-email" className="sr-only">Your email</label>
                                <input type="email" placeholder="Your Email" autoComplete="email" maxLength={254} {...fieldProps("email")} />
                            </div>
                            <div className="input-control">
                                <label htmlFor="cf-subject" className="sr-only">Subject</label>
                                <input type="text" placeholder="Subject" maxLength={150} {...fieldProps("subject")} />
                            </div>
                            <div className="input-control">
                                <label htmlFor="cf-message" className="sr-only">Message</label>
                                <textarea rows={10} placeholder="Message here..." maxLength={5000} {...fieldProps("message")} />
                            </div>
                            {/*Spam trap: hidden from people, so only bots fill it in*/}
                            <input
                                type="text"
                                name="_honey"
                                className="hp-field"
                                tabIndex={-1}
                                autoComplete="off"
                                aria-hidden="true"
                                value={honey}
                                onChange={(ev) => setHoney(ev.target.value)}
                            />
                            <div className="submit-btn">
                                <button type="submit" className="main-btn" disabled={status === "sending"}>
                                    <span className="btn-text">Send Message</span>
                                    <span className="btn-icon"><i className="fa-solid fa-paper-plane" aria-hidden="true" /></span>
                                </button>
                            </div>
                            <p
                                className={status === "success" || status === "error" ? `form-status ${status}` : "form-status"}
                                role="status"
                                aria-live="polite"
                            >
                                {statusMessage}
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </Section>
    );
}

export default Contact;
