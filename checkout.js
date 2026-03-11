const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);

function processData() {
    let username = PARAMS.get("username");
    document.getElementById("greetings").innerText =`Hello, ${username}!`;

    let juice = PARAMS.get("juice");
    document.getElementById("juice").innerText =`You bought ${juice} juice.`;

    let apple = PARAMS.get("apple");
    document.getElementById("apple").innerText =`You bought ${apple} apple.`;

    let payment = PARAMS.get("payment");
    document.getElementById("payment").innerText = `You payed ${payment}`;

    let totalCost = ((juice)*10) + ((apple)*15);
    let change = payment - totalCost;

    if (payment < totalCost){
        alert("You have low balance!");
    }
    
    document.getElementById("moneyOfUser").innerText =`Your total cost is ${totalCost} and you'll get a change of ${change}`;
}