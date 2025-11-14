// ...existing code...
const inputValue = document.getElementById('user-input');
const number = document.querySelectorAll('.numbers');
const calculate = document.querySelectorAll('.operations');

number.forEach((item)=>{
    item.addEventListener('click',(e)=>{
        if(inputValue.innerText === 'NaN'){
            inputValue.innerText = '';
        }
        if(inputValue.innerText === '0'){
            inputValue.innerText ='';
        }

        inputValue.innerText += e.target.innerHTML.trim();
    })
})

calculate.forEach((item) => {
    item.addEventListener('click',(e)=>{
        const btn = e.target.innerText.trim();
        const lastValue = inputValue.innerText.slice(-1);

        if(!isNaN(lastValue) && btn === '='){
            try {
                inputValue.innerText = eval(inputValue.innerText);
            } catch {
                inputValue.innerText = 'NaN';
            }

        } else if(btn === 'AC') {
            inputValue.innerText = 0;
        } else if(btn === 'DEL'){
            inputValue.innerText = inputValue.innerText.substring(0,inputValue.innerText.length-1);

            if(inputValue.innerText.length==0){
                inputValue.innerText = 0;
            }
        } else{
            if(!isNaN(lastValue)){
                inputValue.innerText += btn;
            }
        }
    })
})
// ...existing code...