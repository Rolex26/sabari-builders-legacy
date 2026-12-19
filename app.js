window.addEventListener('scroll', reveal);

function reveal() {
    var reveals = document.querySelectorAll('.reveal');

    for(var i = 0; i < reveals.length; i++ ){

        var windowheight = window.innerHeight;
        var revealtop = reveals[i].getBoundingClientRect().top;
        var revealpoint = 150;

        if(revealtop < windowheight - revealpoint){
            reveals[i].classList.add('active');
        }
        else{
            reveals[i].classList.remove('active');
        }
    }
    
}





/* start : Home page first hero section */

window.addEventListener('scroll', topherosections);

function topherosections() {
    var reveals = document.querySelectorAll('.topherosections');

    for(var i = 0; i < reveals.length; i++ ){

        var windowheight = window.innerHeight;
        var topherosectionstop = reveals[i].getBoundingClientRect().top;
        var topherosectionspoint = 150;

        if(topherosectionstop < windowheight - topherosectionspoint){
            reveals[i].classList.add('active');
        }
        else{
            reveals[i].classList.remove('active');
        }
    }
    
}

window.addEventListener('scroll', bbcc);

function bbcc() {
    var reveals = document.querySelectorAll('.bbcc');

    for(var i = 0; i < reveals.length; i++ ){

        var windowheight = window.innerHeight;
        var bbcctop = reveals[i].getBoundingClientRect().top;
        var bbccpoint = 150;

        if(bbcctop < windowheight - bbccpoint){
            reveals[i].classList.add('active');
        }
        else{
            reveals[i].classList.remove('active');
        }
    }
    
}

/* End : Home page first hero section */

/* Start : Home page 3rd requirement section */

window.addEventListener('scroll', abtss);

function abtss() {
    var reveals = document.querySelectorAll('.abtss');

    for(var i = 0; i < reveals.length; i++ ){

        var windowheight = window.innerHeight;
        var abtsstop = reveals[i].getBoundingClientRect().top;
        var abtsspoint = 150;

        if(abtsstop < windowheight - abtsspoint){
            reveals[i].classList.add('active');
        }
        else{
            reveals[i].classList.remove('active');
        }
    }
    
}

/* End : Home page 3rd requirement section */

/* Start : Home page 4rd our services section */
window.addEventListener('scroll', mmmn);

function mmmn() {
    var reveals = document.querySelectorAll('.mmmn');

    for(var i = 0; i < reveals.length; i++ ){

        var windowheight = window.innerHeight;
        var mmmntop = reveals[i].getBoundingClientRect().top;
        var mmmnpoint = 150;

        if(mmmntop < windowheight - mmmnpoint){
            reveals[i].classList.add('active');
        }
        else{
            reveals[i].classList.remove('active');
        }
    }
    
}
window.addEventListener('scroll',bs);

function bs() {
    var reveals = document.querySelectorAll('.bs');

    for(var i = 0; i < reveals.length; i++ ){

        var windowheight = window.innerHeight;
        var bstop = reveals[i].getBoundingClientRect().top;
        var bspoint = 150;

        if(bstop < windowheight - bspoint){
            reveals[i].classList.add('active');
        }
        else{
            reveals[i].classList.remove('active');
        }
    }
    
}
/*  End : Home page 4rd our services section */