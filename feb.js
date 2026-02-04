const foto = document.querySelector('#imagen1');        // no siempre me sale xdd 
imagen1.style.transition = 'transform 1s';              // afuera del evento va la configuracion 

imagen1.addEventListener('mouseover', () => {
    imagen1.style.transform = 'rotate(360deg) scale(1.4)';  // el hover no interactua como tal
    imagen1.style.opacity = '1';
    imagen1.style.filter = 'blur (2px)';

});

imagen1.addEventListener('mouseout', () => {
    imagen1.style.transform =  'rotate(0deg) scale(1)';
    imagen1.style.opacity = '0.6';
});
/////////////////////////////////////////////////////////////////////////////////////////////////
// rotate(45deg)
// translateX(px) = mueve el elemento en x 
// translateY(-10px) = verticalmente 
// skew(10deg, 0deg) = se ve inclinado
// brightness(1.2)   /* más brillo */
// contrast(1.3)     /* más contraste */
// blur(2px)         /* desenfoque */
// grayscale(100%)   /* blanco y negro */
// drop-shadow(0 10px 20px rgba(0,0,0,0.4))
// transform 0.5s ease =  suaviza el cambio en transicion 
// filter: blur(2px); = siempre primero filter luego la propiedad en esta caso desenfoque 

///////////////////////////////////////////////////////////////////////////////////
const click = document.querySelector('#click');

click.style.transition = 'transition 0.5s';

click.addEventListener('mouseover',() =>{
click.style.transform = 'translateY(-5px)';

});

click.addEventListener('mouseout', () =>{
    click.style.transform = 'translate(0px)'
  
});

const cora = document.querySelector('#corazones');
cora.style.transition = 'transition';

cora.addEventListener('mouseover',() => {
    cora.style.transform = 'scale(1.2)';
    cora.style.opacity = '0.5';
});

cora.addEventListener('mouseout' , () =>{
    cora.style.transform = 'scale(1)';
    cora.style.opacity = '1'
    
});

////////////////////////////////////////////////////////////////////////////////////
const snoppy = document.querySelector('#snoppy1')
snoppy.style.transition = 'transition';

snoppy.addEventListener('mouseover', () =>{
    snoppy.style.opacity = '0.5';

});

snoppy.addEventListener('mouseout', () =>{
    snoppy.style.opacity = '1';

});

const snoppy2 = document.querySelector('#snoppy2')
snoppy2.style.transform = 'transition';

snoppy2.addEventListener('mouseover',() =>{
    snoppy2.style.opacity = '1';
});

snoppy2.addEventListener('mouseout', () =>{
    snoppy2.style.opacity = '0.5';
});

