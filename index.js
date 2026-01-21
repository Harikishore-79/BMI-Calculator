function calculateBMI(){
    var height=document.getElementById("height").value;
    var weight=document.getElementById("weight").value;

    if(height===""||weight===""){
        alert("Please enter both height and weight.");
        return;
    }

    var bmi=(weight/((height/100)*  (height/100))).toFixed(2);
    let resultText="Your BMI is"+ bmi +"  .";

    if(bmi <18.6){
        resultText +="You are Underweight.";
    }else if(bmi>=18.6&& bmi<= 24.9){
        resultText +="You are in Normal range.";
    }else{
        resultText +="You are Overweight.";
    }

    document.getElementById("result").innerText=resultText;
}