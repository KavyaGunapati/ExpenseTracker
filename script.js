const balance=document.getElementById('balance');
const income=document.getElementById('income');
const expense=document.getElementById('expense');
const list=document.getElementById('list');
const text=document.getElementById('text');
const amount=document.getElementById('amount');

let transactions=JSON.parse(localStorage.getItem('transactions')) || [];

function updateValues(){
    let amounts=transactions.map(t=>t.amount);
    let total=amounts.reduce((acc,val)=>acc+val,0);
    let totalIncome=amounts.filter(val=>val>0).reduce((acc,val)=>acc+val,0).toFixed(2);
    let totalExpanse=amounts.filter(val=>val<0).reduce((acc,val)=>acc+val,0).toFixed(2);
    income.textContent=`₹${totalIncome}`;
    expense.textContent=`₹${Math.abs(totalExpanse)}`;
    balance.textContent=`₹${total}`;
}
function addTransaction(transaction){
    const li=document.createElement('li');
    li.classList.add(transaction.amount<0?'minus':'plus');
    li.innerHTML=`${transaction.text} <span>₹${transaction.amount}</span>
    <button onclick="deleteTransaction(${transaction.id})">Remove Transaction</button>`;
    list.appendChild(li);


}
function deleteTransaction(id){
    transactions=transactions.filter(t=>t.id!==id);
    updateLocalStorage();
    init();

}
function updateLocalStorage(){
    localStorage.setItem('transactions',JSON.stringify(transactions));
}

function init(){
    list.innerHTML='';
    transactions.forEach(addTransaction);
    updateValues();

}
document.getElementById('search').addEventListener('input',()=>{
    const query=document.getElementById('search').value.toLowerCase();
    list.innerHTML='';
    transactions.filter(t=>t.text.toLowerCase().includes(query)).forEach(addTransaction);
})
function getMonthlySummary(){
    const currentMonth=new Date().getMonth();
    const currentYear=new Date().getFullYear();
    const monthlytransactions=transactions.filter(t=>{
        const date=new Date(t.id);
        return date.getMonth()===currentMonth && date.getFullYear()===currentYear;
    })
    const monthlyamount=monthlytransactions.map(t=>t.amount);
    const monthlyIncome=monthlyamount.filter(m=>m>0).reduce((acc,val)=>acc+val,0).toFixed(2);
    const monthlyExpense=monthlyamount.filter(m=>m<0).reduce((acc,val)=>acc+val,0).toFixed(2);
   
   alert(`This Month's Summary:\nIncome: ₹${monthlyIncome}\nExpense: ₹${Math.abs(monthlyExpense)}`);
}

document.getElementById('form').addEventListener('submit',function(e){
    e.preventDefault();
    if(text.value==='' || amount.value===''){
        alert(`Please enter both text and amount`);
        return;
    }
    const transaction={
        id:Date.now(),
        text:text.value,
        amount:+amount.value
    }
    transactions.push(transaction);
    updateLocalStorage();
    init();
    text.value='';
    amount.value='';
})
init();