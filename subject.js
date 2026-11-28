import { data, subject_headers } from "./data.js";

const title = document.querySelector("subject-title");
const logo = document.querySelector("subject-logo").querySelector("img");
const body = document.querySelector("subject-body");
let body_text = ""
const expand_off = "∇";
const expand_on  = "∆";


const subject_header_content = (element, header) =>{
    console.log(element);
    console.log(header);
    
    if (Object.hasOwn(element, "link")) {
        let keys = Object.keys(element);
        console.log(keys);
        
        if (keys.length == 2 && keys.includes("caption")) {
            return `<a href='${element.link}'>${element.caption}</a>`;
        }
    } else {
        return `${element.caption} : ${element.text}`
    }
}



const params = new URLSearchParams(window.location.search);

const key = params.get("key");
const display = () =>{
    title.textContent = key;
    logo.src = `Assets/Logos/${key}.png`;
    subject_headers.forEach(header => {
        if (Object.hasOwn(data[key], header)) {
            body_text += `<subject-section>
        <subject-section-title>
            <subject-expander data-state="on">
                ${expand_on}
            </subject-expander>
            ${header}
        </subject-section-title>`;
        
        data[key][header].forEach(element => {
            body_text += "<subject-section-body>" + subject_header_content(element, header) + 
            "</subject-section-body>" + "</subject-section>"
        });
               
        }
    });
    console.log(body_text);
    body.innerHTML += body_text;
    expand_clic();
}
    

const subject_expand = (title, expander, body) =>{
    console.log(body);
    
    if (expander.dataset.state == "off") {
        console.log(title.textContent.substring(0, 1) + " to on");
        
        expander.innerHTML = expand_on;
        expander.dataset.state = "on";
        body.style.display = "block";
        title.style.borderBottom = "2px solid";
        
    } else {
        console.log(title.innerText.substring(0, title.innerText.indexOf(" ")) + " to off");
        expander.innerHTML = expand_off;
        expander.dataset.state = "off";
        body.style.display = "none";
        title.style.borderBottom = "none";
        
    }
}

const expand_clic = () =>{
    document.querySelectorAll("subject-section-title").forEach(title =>{
        title.addEventListener("click", () =>{ 
            subject_expand(
                title, 
                title.querySelector('subject-expander'),
                title.parentElement.querySelector('subject-section-body'),
            )
        });
        title.click();
    }
    )
}

window.onload =  display();