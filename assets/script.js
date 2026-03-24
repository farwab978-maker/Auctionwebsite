function scrollauction(){
document.getElementById("auction").scrollIntoView({behavior:"smooth"});
}
let bids = [ 210000, 210000, 210000 ,210000, 210000, 210000  ,478000];

function bid(i){
    bids[i-1] += 5000;
    document.getElementById("bid"+i).innerText ="$" + bids [i-1];
}

function timer (id, seconds){
    let t = seconds;
    let interval = setInterval(()=>{
    if(t <= 0){
        document.getElementById(id).innerText = "Auction Closed";
        clearInterval(interval);
        return;
    }
        let m= Math.floor(t/60);
        let s = t%60;
        document.getElementById(id).innerText =
        `Ends in ${m}:${s<10?'0':''}${s}`;
        t--;
},1000);
    }

timer("time1",600);
timer("time2",900);
timer("time3",1200);
timer("time4",1500);
timer("time5",1800);
timer("time6",2100);
timer("time7",2400);


let subtotal = 0;

const buttons = document.querySelectorAll(".place-bid");

buttons.forEach(button => {

    button.addEventListener("click", function(){

        const item = this.parentElement;

        const bidInput = item.querySelector(".bid-input");

        const bidValue = parseFloat(bidInput.value);

        if(!isNaN(bidValue)){

            subtotal += bidValue;

            item.querySelector(".current-bid").textContent = bidValue;

            document.getElementById("subtotal").textContent = subtotal;

            bidInput.value = "";

        }

    });

});
