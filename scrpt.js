function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({
        behavior: 'smooth'
    });
}

document.querySelector("form").addEventListener("submit", function(e){
    e.preventDefault();
    alert("تم إرسال الرسالة بنجاح 🚀");
});