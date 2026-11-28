import { data } from "./data.js";

const content = document.querySelector("main-content");
let subject = ""

Object.keys(data).forEach(key => {
    const params = new URLSearchParams({
        key : key
    });

    subject = 
`<main-subject-container 
    onclick="window.location.href = 'subject.html?${params}'">
    <main-subject-image>
        <img src="Assets/Logos/${key}.png">
    </main-subject-image>
    <main-subject-title>${key}</main-subject-title>
    
</main-subject-container>`;
    console.log(subject);
    
    content.innerHTML += subject;
});

const subject_expand = (title, expander, body) =>{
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
    
document.querySelectorAll("subject-title").forEach(title =>{
    title.setAttribute("onclick", `subject_expand(
        this, 
        this.querySelector('subject-expander'),
        this.parentElement.querySelector('subject-body'),
        )`);

    title.click();
}
)