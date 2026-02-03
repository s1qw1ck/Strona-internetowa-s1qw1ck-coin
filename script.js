const elementyAnimacji = document.querySelectorAll('.animate');

const obserwatorAnimacji = new IntersectionObserver(function(wpisy){
    wpisy.forEach(function(wpis){
        if(wpis.isIntersecting){
            wpis.target.classList.add('show');
        }
    });
},{ threshold:0.15 });

elementyAnimacji.forEach(function(el){
    obserwatorAnimacji.observe(el);
});


const elementyParalaksy = document.querySelectorAll('.hero-logo, .token-split-image img');

window.addEventListener('scroll', function(){

    const scroll = window.scrollY;

    elementyParalaksy.forEach(function(el){

        let predkosc = 0.08;

        if(el.classList.contains('hero-logo')){
            predkosc = 0.15;
        }

        el.style.transform = "translateY(" + (scroll * predkosc * -1) + "px)";
    });

});


const kule = document.querySelectorAll('.orb');

window.addEventListener('scroll', function(){

    const scroll = window.scrollY;

    kule.forEach(function(kula, index){

        let predkosc = 0.04 + index * 0.02;

        kula.style.transform = "translateY(" + (scroll * predkosc * -1) + "px)";
    });

});


const sekcje = document.querySelectorAll('.section, .hero');

const obserwatorKul = new IntersectionObserver(function(wpisy){

    wpisy.forEach(function(wpis){

        if(wpis.isIntersecting){

            let jasnosc = 0.14;

            if(wpis.target.classList.contains('hero')){
                jasnosc = 0.22;
            }

            kule.forEach(function(kula){
                kula.style.opacity = jasnosc;
            });

        }

    });

},{ threshold:0.3 });

sekcje.forEach(function(sekcja){
    obserwatorKul.observe(sekcja);
});


const linkiMenu = document.querySelectorAll('.nav a');
const sekcjeMenu = document.querySelectorAll('section[id]');

window.addEventListener('scroll', function(){

    let aktualnaSekcja = "";

    sekcjeMenu.forEach(function(sekcja){

        const gora = sekcja.offsetTop - 160;
        const wysokosc = sekcja.offsetHeight;

        if(window.scrollY >= gora && window.scrollY < gora + wysokosc){
            aktualnaSekcja = sekcja.getAttribute('id');
        }

    });

    linkiMenu.forEach(function(link){

        link.classList.remove('active');

        if(link.getAttribute('href') === "#" + aktualnaSekcja){
            link.classList.add('active');
        }

    });

});


const przyciskKup = document.getElementById('buyBtn');

if(przyciskKup){

    przyciskKup.addEventListener('click', async function(){

        if(typeof window.ethereum === 'undefined'){
            alert('MetaMask nie jest zainstalowany');
            return;
        }

        try{

            const konta = await window.ethereum.request({
                method:'eth_requestAccounts'
            });

            alert("Połączono z portfelem:\n" + konta[0]);

        }
        catch(err){

            console.error(err);
            alert('Połączenie z MetaMask anulowane');

        }

    });

}
