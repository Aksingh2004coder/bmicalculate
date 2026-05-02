
const form=document.querySelector('form')

form.addEventListener('submit',(e)=>{
    e.preventDefault()
    const weight=document.querySelector('#weight').value  
     const height=document.querySelector('#height').value
     const result=document.querySelector('#results')

     if(height=== '' || height<0||isNaN(height))
     {
        result.textContent='Please enter valid weight and height'
     }
     else if(weight==='' || weight<0||isNaN(weight))
     {
        result.textContent='Please enter valid weight and height'
     }
     else
     {
        const bmi=weight/((height*height)/10000)
        result.textContent=`Your BMI is ${bmi.toFixed(2)}`
     }
});
