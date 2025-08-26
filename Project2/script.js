const form=document.querySelector("form")
form.addEventListener("submit",function(e){
    e.preventDefault()
    const hight=parseInt(document.querySelector("#height").value);
    const weight=parseInt(document.querySelector("#weight").value);
    const result=document.querySelector('#result')
    if(hight==="" || hight<0 || isNaN(hight)){
    result.innerHTML=`Please give a valid hight ${hight}`;    
    }
    else if(weight=="" || weight<0 || isNaN(weight)){
        result.innerHTML=`Please give a valid weight ${weight}`;    
    }
    else{
        const bmi=((weight/((hight*hight)/10000)).toFixed(2));
        result.innerHTML=  `<span>${bmi}</span>`;
    }
    
})

