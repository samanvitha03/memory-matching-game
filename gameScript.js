var em = [
"💐","🌹","🌻","🏵️","🌺","🌈",
"🍓","🍒","🍎","🍉","🍊","🥭",
"🍍","🍋","🍏","🍐","🥝","🍇",
"🍔","🍕","🧁","🎂","🍩","🎈"
];

// Shuffle emojis
var tmp, c, p = em.length;

if(p){
    while(--p){

        c = Math.floor(Math.random() * (p + 1));

        tmp = em[c];
        em[c] = em[p];
        em[p] = tmp;
    }
}

var pre = "";
var pID;
var ppID = 0;
var turn = 0;

var t = "transform";
var flip = "rotateY(180deg)";
var flipBack = "rotateY(0deg)";

var time;

// Start Game

function start(r,l){

    clearInterval(time);

    min = 0;
    sec = 0;
    moves = 0;

    $("#moves").html("Moves: 0");
    $("#time").html("Time: 00:00");

    time = setInterval(function(){

        sec++;

        if(sec == 60){
            min++;
            sec = 0;
        }

        let s = sec < 10 ? "0"+sec : sec;

        $("#time").html("Time: 0"+min+":"+s);

    },1000);

    rem = r*l/2;

    var items = [];

    for(let i=0;i<rem;i++)
        items.push(em[i]);

    for(let i=0;i<rem;i++)
        items.push(em[i]);

    // Shuffle cards

    var tmp, c, p = items.length;

    if(p){
        while(--p){

            c = Math.floor(Math.random() * (p + 1));

            tmp = items[c];
            items[c] = items[p];
            items[p] = tmp;
        }
    }

    $("table").html("");

    var n = 1;

    for(let i=1;i<=r;i++){

        $("table").append("<tr>");

        for(let j=1;j<=l;j++){

            $("table").append(`
                <td id='${n}' onclick="change(${n})">

                    <div class='inner'>

                        <div class='front'></div>

                        <div class='back'>
                            ${items[n-1]}
                        </div>

                    </div>

                </td>
            `);

            n++;
        }

        $("table").append("</tr>");
    }
}

// Flip Cards

function change(x){

    let i = "#" + x + " .inner";
    let b = "#" + x + " .back";

    if(turn == 2 || $(i).attr("flip") == "block" || ppID == x){

    }

    else{

        $(i).css(t, flip);

        if(turn == 1){

            turn = 2;

            if(pre != $(b).text()){

                setTimeout(function(){

                    $(pID).css(t, flipBack);
                    $(i).css(t, flipBack);

                    ppID = 0;

                },800);

            }

            else{

                rem--;

                $(i).attr("flip","block");
                $(pID).attr("flip","block");
            }

            setTimeout(function(){

                turn = 0;

                moves++;

                $("#moves").html("Moves: " + moves);

            },900);

        }

        else{

            pre = $(b).text();

            ppID = x;

            pID = "#" + x + " .inner";

            turn = 1;
        }

        // Win

        if(rem == 0){

            clearInterval(time);

            setTimeout(function(){

                alert("🎉 Congratulations! You won in " + moves + " moves!");

            },500);
        }
    }
}