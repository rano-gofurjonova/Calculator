
const calc = document.querySelector('.calc');
const result = document.querySelector('#result');

calc.addEventListener('click', function(event){
    const value = event.target.innerText;
    
    if(!event.target.classList.contains('calc__btn')) return
    
    switch(value){
        case 'C':
        result.innerText = '';
        break;
        
        case '=':
        result.innerText = eval(result.innerText).toFixed(1);
        break;
        
        default:
        result.innerText += value;
    }
})