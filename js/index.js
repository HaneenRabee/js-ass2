var input=document.getElementsByTagName('input');
var button=document.getElementsByTagName('button');

function print(num){
   input[0].value +=num
}


function del(){
    input[0].value=input[0].value.slice(0,0)
}


