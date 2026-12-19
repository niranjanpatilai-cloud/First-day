let i=1;
let fact=1
while(i<=5)
{
    fact=fact*i;
    i++
}
console.log("factorial of number",fact)

let num=153
let sum=0
let rem=0
let temp=num
while(num !=0){
    rem=num%10;
    sum=sum+rem*rem
    num=Math.floor(num/10)
}
if(sum==temp){
    console.log("Armstrong number")
}
else{
    console.log("Not Armstrong number")
}