let stocks=[
{name:"TechNova",price:100,vol:2,history:[]},
{name:"GreenEnergy",price:80,vol:1.5,history:[]},
{name:"AutoCorp",price:60,vol:1.2,history:[]},
{name:"CryptoX",price:200,vol:4,history:[]}
]

let money=Number(localStorage.getItem("money")||10000)

let shares=JSON.parse(localStorage.getItem("shares")||"[0,0,0,0]")

let limitOrders=JSON.parse(localStorage.getItem("limitOrders")||"[null,null,null,null]")

let stopOrders=JSON.parse(localStorage.getItem("stopOrders")||"[null,null,null,null]")

let playerName=localStorage.getItem("playerName")

if(!playerName){

playerName=prompt("Enter Player Name")

localStorage.setItem("playerName",playerName)

}

let newsEvents=[

"AI boom boosts tech stocks",

"Green energy demand rises",

"Auto industry slowdown",

"Crypto market rally",

"Global market crash"

]

let currentNews="Market stable"

function save(){

localStorage.setItem("money",money)

localStorage.setItem("shares",JSON.stringify(shares))

localStorage.setItem("limitOrders",JSON.stringify(limitOrders))

localStorage.setItem("stopOrders",JSON.stringify(stopOrders))

}

function updateMarket(){

if(Math.random()<0.1){

currentNews=newsEvents[Math.floor(Math.random()*newsEvents.length)]

}

stocks.forEach((s,i)=>{

let change=(Math.random()-0.5)*s.vol

if(currentNews.includes("boom") && i==0) change+=2
if(currentNews.includes("energy") && i==1) change+=1.5
if(currentNews.includes("slowdown") && i==2) change-=1
if(currentNews.includes("Crypto") && i==3) change+=3
if(currentNews.includes("crash")) change-=3

let volatility=Math.random()

if(volatility<0.02) change*=5

s.price+=change

if(s.price<1)s.price=1

s.history.push(s.price)

if(s.history.length>30)s.history.shift()

if(limitOrders[i]!=null && s.price<=limitOrders[i]){

if(money>=s.price){

money-=s.price
shares[i]++
limitOrders[i]=null

}

}

if(stopOrders[i]!=null && s.price<=stopOrders[i]){

if(shares[i]>0){

money+=s.price
shares[i]--
stopOrders[i]=null

}

}

})

updateUI()

save()

}

function updateUI(){

if(document.getElementById("money"))
document.getElementById("money").innerText=money.toFixed(2)

if(document.getElementById("playerName"))
document.getElementById("playerName").innerText=playerName

if(document.getElementById("news"))
document.getElementById("news").innerText=currentNews

let market=document.getElementById("market")

if(market){

market.innerHTML=""

stocks.forEach((s,i)=>{

let div=document.createElement("div")

div.className="stock"

div.innerHTML="<h3>"+s.name+"</h3>Price: $"+s.price.toFixed(2)

div.onclick=()=>{

localStorage.setItem("currentStock",i)

location="stock.html"

}

market.appendChild(div)

})

}

let portfolio=document.getElementById("portfolio")

if(portfolio){

portfolio.innerHTML=""

stocks.forEach((s,i)=>{

let div=document.createElement("div")

div.innerHTML=s.name+" — "+shares[i]+" shares"

portfolio.appendChild(div)

})

}

}

function buy(){

let i=localStorage.getItem("currentStock")

let s=stocks[i]

if(money>=s.price){

money-=s.price

shares[i]++

save()

}

}

function sell(){

let i=localStorage.getItem("currentStock")

let s=stocks[i]

if(shares[i]>0){

money+=s.price

shares[i]--

save()

}

}

function setLimit(){

let i=localStorage.getItem("currentStock")

limitOrders[i]=Number(document.getElementById("limitPrice").value)

save()

}

function setStop(){

let i=localStorage.getItem("currentStock")

stopOrders[i]=Number(document.getElementById("stopPrice").value)

save()

}

function loadStockPage(){

let i=localStorage.getItem("currentStock")

if(i==null)return

let s=stocks[i]

document.getElementById("stockName").innerText=s.name

let ctx=document.getElementById("chart")

if(!ctx)return

let chart=new Chart(ctx,{

type:'line',

data:{

labels:[],

datasets:[{

label:"Price",

data:[],

borderColor:"cyan",

fill:false

}]

},

options:{responsive:true,animation:false}

})

setInterval(()=>{

document.getElementById("price").innerText=s.price.toFixed(2)

document.getElementById("shares").innerText=shares[i]

chart.data.labels.push("")

chart.data.datasets[0].data.push(s.price)

if(chart.data.labels.length>30){

chart.data.labels.shift()
chart.data.datasets[0].data.shift()

}

chart.update()

},1000)

}

setInterval(updateMarket,1000)

updateUI()

loadStockPage()