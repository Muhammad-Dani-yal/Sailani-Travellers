var slideIndex = 1;
showSlides(slideIndex);

function plusSlides(n) {
    showSlides(slideIndex += n);
}

function currentSlide(n) {
    showSlides(slideIndex = n);
}

function showSlides(n) {
    var i;
    var slides = document.getElementsByClassName("mySlides");
    var dots = document.getElementsByClassName("dot");

    if (n > slides.length) { slideIndex = 1 }
    if (n < 1) { slideIndex = slides.length }

    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    // CHANGED: safe check added
    if (dots.length > 0) {
        for (i = 0; i < dots.length; i++) {
            dots[i].className = dots[i].className.replace(" active", "");
        }
        dots[slideIndex - 1].className += " active";
    }

    slides[slideIndex - 1].style.display = "block";
}

function submitForm() {

    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var phone = document.getElementById("phone").value;
    var type = document.getElementById("type").value;
    var packageType = document.getElementById("package").value;
    var date = document.getElementById("date").value;

    var valid = true;

    document.getElementById("nameErr").style.display = "none";
    document.getElementById("emailErr").style.display = "none";
    document.getElementById("phoneErr").style.display = "none";
    document.getElementById("typeErr").style.display = "none";
    document.getElementById("packErr").style.display = "none";
    document.getElementById("dateErr").style.display = "none";

    if (name == "") {
        document.getElementById("nameErr").style.display = "block";
        valid = false;
    }

    if (email == "" || email.indexOf("@") == -1) {
        document.getElementById("emailErr").style.display = "block";
        valid = false;
    }

    if (phone == "") {
        document.getElementById("phoneErr").style.display = "block";
        valid = false;
    }

    if (type == "") {
        document.getElementById("typeErr").style.display = "block";
        valid = false;
    }

    if (packageType == "") {
        document.getElementById("packErr").style.display = "block";
        valid = false;
    }

    if (date == "") {
        document.getElementById("dateErr").style.display = "block";
        valid = false;
    }

    if (valid) {
        document.getElementById("successMsg").style.display = "block";

        document.getElementById("name").value = "";
        document.getElementById("email").value = "";
        document.getElementById("phone").value = "";
        document.getElementById("type").value = "";
        document.getElementById("package").value = "";
        document.getElementById("date").value = "";
        document.getElementById("message").value = "";
    }
}