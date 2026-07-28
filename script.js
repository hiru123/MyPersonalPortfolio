/* set current year in footer */
const  yearSpan= document.getElementById('year');
yearSpan.textContent = new Date().getFullYear();

/* say hello */

const sayHello = document.getElementById('hireButton');
sayHello.addEventListener("click",() =>{
    alert("Hello! Thank you for visiting my portfolio. I am excited to connect with you and discuss potential opportunities. Please feel free to reach out to me via email or through the contact form on this website. I look forward to hearing from you!");
});

/*project popup window*/
/*const teaButton=document.getElementById('tea');
const viewBtn = document.getElementById('view');*/
document.getElementById('mybtn1').addEventListener('click',function(){
     window.open(window.location.href, "_blank");
});
document.getElementById('mybtn2').addEventListener('click',function(){
    window.open("https://hiru123.github.io/BeautyCompany/","_blank");
});

document.getElementById('mybtn3').addEventListener('click',function(){
    window.open("https://hiru123.github.io/TeaCozy/","_blank");
})

/*contact form */
const contactForm=document.getElementById('contactForm');
const formStatus=document.getElementById('formStatus');
contactForm.addEventListener("submit",(event) =>{
    event.preventDefault();

    const name=document.getElementById("name").value.trim();
    const email=document.getElementById("email").value.trim();
    const message=document.getElementById("message").value.trim();

    if(name==="" || email==="" || message===""){
        document.getElementById("formStatus").textContent="Please fill in all fields.";
        formStatus.style.color="red";
        return;
    }
    document.getElementById("formStatus").textContent="Form submitted successfully!";
    formStatus.style.color="green";
    formStatus.textContent='';
    contactForm.reset();
});
/*Toggle Menu */

const toggleMenu=document.getElementById('toggleMenu');
const navLink=document.getElementById('nav_Link');

toggleMenu.addEventListener('click',() =>{
    if(navLink.style.display === "block"){
        navLink.style.display ="none";
    }
    else{
        navLink.style.display ="block";
    }
});
/*beauty project  */

const beauty=document.getElementById('view');
beauty.addEventListener('click',() => {
    alert('My Fashion beauty project');
});