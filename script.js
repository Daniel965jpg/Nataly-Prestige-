/* --- 1. BARRA DE NAVEGACIÓN INTELIGENTE --- */
window.addEventListener("scroll", function() {
    var navbar = document.querySelector(".navbar");
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

/* --- 2. ANIMACIÓN SCROLL (REVEAL) --- */
window.addEventListener('scroll', reveal);
function reveal(){
    var reveals = document.querySelectorAll('.reveal');
    for(var i = 0; i < reveals.length; i++){
        var windowheight = window.innerHeight;
        var revealtop = reveals[i].getBoundingClientRect().top;
        var revealpoint = 150;
        if(revealtop < windowheight - revealpoint){
            reveals[i].classList.add('active');
        }
    }
}

/* --- 3. LÓGICA DEL CONSTRUCTOR DE CITAS --- */
let serviciosSeleccionados = [];

function toggleService(btn, servicio) {
    btn.classList.toggle('selected');
    if (serviciosSeleccionados.includes(servicio)) {
        serviciosSeleccionados = serviciosSeleccionados.filter(s => s !== servicio);
    } else {
        serviciosSeleccionados.push(servicio);
    }
}

function enviarWhatsApp() {
    let fecha = document.getElementById('fecha-cita').value;
    
    let codigoInput = document.getElementById('codigo-dto');
    let codigo = codigoInput ? codigoInput.value.trim() : ""; 
    
    // NÚMERO DE TELÉFONO CORREGIDO (Sin el 6 extra)
    let telefonoMadre = "34640642555"; 

    if (serviciosSeleccionados.length === 0) {
        alert("Por favor, selecciona al menos un tratamiento 😊");
        return;
    }

    let listaServicios = serviciosSeleccionados.join(", ");
    let mensaje = `Hola Nataly, me gustaría reservar cita para: *${listaServicios}*. Preferiblemente para *${fecha}*.`;

    if (codigo !== "") {
        mensaje += ` Tengo el código de descuento: *${codigo}*`;
    }

    let url = `https://wa.me/${telefonoMadre}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank');
}

/* --- 4. LÓGICA DEL ACORDEÓN (FAQ) --- */
var acc = document.getElementsByClassName("faq-question");
for (var i = 0; i < acc.length; i++) {
    acc[i].addEventListener("click", function() {
        this.classList.toggle("active");
        var panel = this.nextElementSibling;
        if (panel.style.maxHeight) {
            panel.style.maxHeight = null;
        } else {
            panel.style.maxHeight = panel.scrollHeight + "px";
        } 
    });
}

/* --- 5. APARICIÓN DEL TOAST (OFERTA) --- */
window.addEventListener('load', function() {
    setTimeout(function() {
        var toast = document.getElementById("oferta-toast");
        if(toast) toast.classList.add("show");
    }, 3000);
});

function cerrarToast() {
    document.getElementById("oferta-toast").classList.remove("show");
}