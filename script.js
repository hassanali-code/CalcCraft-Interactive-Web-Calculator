


let screen = document.querySelector(".screen");



let btn = document.querySelectorAll(".btn");

let firstNo = "";
let secondNo = "";
let val = "";
let operation = "";
let ans=0;

btn.forEach(function (bt) {
    bt.addEventListener("click", function () {
        // console.log("button is clicked");
        // console.log(this.innerText);
        // console.log(this);
        val = this.innerText;
        if (!(val === "")) {
            if ((val >= "0" && val<="9"  && operation=="") || val == "." ) {
                screen.innerText += val;
                firstNo += val;
                console.log(firstNo);

            }
             else if (val == "+" || val == "-" || val == "*" || val == "/" || val == "%") {
                screen.innerText += val;
                operation = val;

            }
            else{
                 screen.innerText += val;
                    secondNo += val;
            }   
        }

    });


});

    let clear = document.querySelector(".clear");
            clear.addEventListener("click", () => {
                firstNo = "";
                secondNo = "";
                val = "";
                operation = "";
                screen.innerText = "";
            });

              
          let get_res = document.querySelector(".result");
            get_res.addEventListener("click", () => {
                // firstNo = parseInt(firstNo);
                // secondNo = parseInt(secondNo);

              ans=eval(screen.innerText);
              screen.innerText=ans;
            });











