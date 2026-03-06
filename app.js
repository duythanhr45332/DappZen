let provider
let signer
let contract
let user

let spins=0
let totalReward=0

const rewards=[

0,
5,
10,
20,
50,
100,
200,
500

]

const canvas=document.getElementById("wheel")

const ctx=canvas.getContext("2d")

const segments=rewards.length

const angle=2*Math.PI/segments

function drawWheel(){

for(let i=0;i<segments;i++){

const start=i*angle

ctx.beginPath()

ctx.moveTo(180,180)

ctx.arc(180,180,180,start,start+angle)

ctx.fillStyle=i%2?"#0284c7":"#0ea5e9"

ctx.fill()

ctx.save()

ctx.translate(180,180)

ctx.rotate(start+angle/2)

ctx.fillStyle="white"

ctx.font="bold 14px Arial"

ctx.fillText(rewards[i]+" ZTC",80,5)

ctx.restore()

}

}

drawWheel()

let rotation=0

async function connectWallet(){

if(!window.ethereum){

alert("Install MetaMask")

return

}

await ethereum.request({method:"eth_requestAccounts"})

provider=new ethers.providers.Web3Provider(window.ethereum)

signer=provider.getSigner()

user=await signer.getAddress()

document.getElementById("wallet").innerText=user

loadBalance()

contract=new ethers.Contract(

contractAddress,
contractABI,
signer

)

}

async function loadBalance(){

const balance=await provider.getBalance(user)

document.getElementById("balance").innerText=

ethers.utils.formatEther(balance)

}

async function spin(){

if(!contract){

alert("Connect wallet first")

return

}

const rand=Math.floor(Math.random()*segments)

const spinDeg=360*5+(rand*(360/segments))

rotation+=spinDeg

canvas.style.transform="rotate("+rotation+"deg)"

const tx=await contract.spin()

await tx.wait()

setTimeout(()=>{

const reward=rewards[rand]

spins++

totalReward+=reward

document.getElementById("spins").innerText=spins

document.getElementById("reward").innerText=totalReward

document.getElementById("result").innerText=

"🎉 You won "+reward+" ZTC"

},5000)

}