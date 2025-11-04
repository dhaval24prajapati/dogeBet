var bet = $(".dice-input input[name='betamount']");
var profit = $(".dice-input input[name='profit']");
var payout = $(".dice-input input[name='payout']");
var winchance = $(".dice-input input[name='winchance']");
var rollBtnTxt = $(".dice-input input[name='roletype']");
var buttonRoll = $(".dice-btn");
var betDivideBtn = $(".dice-pos-btn");
var betMulBtn = $(".dice-pos-btx");

var rollerLine = $("input[name='range']");
var showDiceStopNo = $(".dice-tooltips-show");
var rangeslider__handle = $(".rangeslider__handle");
var rollerLineTooltip = $("body").find("#tool-range");

var dicinputBtn = $(".btn-input-dice")
var rollName = $(".rolllbl")
var rollType = "under";
var lasttype = "";




$(document).ready(function () {
    $('#dgs-slide').slider({
        formatter: function (value) {
            return ' ' + value;
        }
    });
    function beeLeft() {
        $("#moving-div").animate({ left: "-=100%" }, 4000, "swing", beeRight);
    }
    function beeRight() {
        $("#moving-div").animate({ left: "+=100%" }, 4000, "swing", beeLeft);
    }
    $('.slider-selection').css('background-color', '#b3b3b3');
    $('.slider-track-high').css('background-color', '#0071bc');
    $("#moving-div").hide();
});


$(document).ready(function () {
    rollerLine.slider('setValue', diceUnderOver);
    onLoadandLine(diceUnderOver);
});


$(".rangeslider__handle").on('click', function () {
    $(".range").toggleClass("open-tooltip");
});

bet.keyup(function () {
    if (bet.val()) {
        if (parseFloat(bet.val()) > parseFloat(diceMaxBet)) {
            bet.val(diceMaxBet)
        }
        if (parseFloat(bet.val()) < 0) {
            bet.val(parseFloat(diceMinBet).toFixed(8))
        }
        if (parseFloat(bet.val()) > parseFloat(diceMaxBet)) {
            bet.val(parseFloat(diceMaxBet).toFixed(8))
        }
        profit.val(parseFloat(parseFloat(payout.val() * bet.val()) - bet.val()).toFixed(8))
    }
});

betDivideBtn.click(function () {
    if (!bet.val()) {
        $.toast({ heading: '', text: "Please enter bet amount", position: 'top-right', icon: 'error', stack: false });
    }
    if (parseFloat(bet.val()) <= 0) {
        $.toast({ heading: '', text: "Please enter bet amount greater then zero.", position: 'top-right', icon: 'error', stack: false });
    }
    if (parseFloat(bet.val()) <= parseFloat(diceMinBet)) {
        bet.val(diceMinBet)
        $.toast({ heading: '', text: "Minimum bet amount is " + parseFloat(diceMinBet).toFixed(8) + ".", position: 'top-right', icon: 'error', stack: false });
    }
    bet.val(parseFloat(bet.val() / 2).toFixed(8))
    profit.val(parseFloat(parseFloat(payout.val() * bet.val()) - bet.val()).toFixed(8))
});
betMulBtn.click(function () {
    if (!bet.val()) {
        $.toast({ heading: '', text: "Please enter bet amount", position: 'top-right', icon: 'error', stack: false });
    }
    if (parseFloat(bet.val()) <= 0) {
        $.toast({ heading: '', text: "Please enter bet amount greater then zero.", position: 'top-right', icon: 'error', stack: false });
    }
    bet.val(parseFloat(bet.val() * 2).toFixed(8))
    if (parseFloat(bet.val()) > parseFloat(diceMaxBet)) {
        bet.val(diceMaxBet);
        $.toast({ heading: '', text: "Maximum bet amount is " + parseFloat(diceMaxBet).toFixed(8) + ".", position: 'top-right', icon: 'error', stack: false });
    }
    profit.val(parseFloat(parseFloat(payout.val() * bet.val()) - bet.val()).toFixed(8))
});

dicinputBtn.keydown(function (e) {
    if ($.inArray(e.keyCode, [46, 8, 9, 27, 13, 110, 190]) !== -1 ||
        (e.keyCode === 65 && (e.ctrlKey === true || e.metaKey === true)) ||
        (e.keyCode >= 35 && e.keyCode <= 40)) {
        return;
    }
    if ((e.shiftKey || (e.keyCode < 48 || e.keyCode > 57)) && (e.keyCode < 96 || e.keyCode > 105)) {
        e.preventDefault();
    }
});
buttonRoll.click(function (e) {
    let btnama = rollBtnTxt.val();
    if (rollType == "under") {
        rollType = "over"
        rollName.text("Roll over");
        rolleDiceUnderOver(btnama);
    } else {
        rollType = "under"
        rollName.text("Roll under");
        rolleDiceUnderOver(btnama);
    }
});

payout.change(function () {
    var paybet = parseFloat($(this).val()).toFixed(4);
    if (paybet < diceMultipler) {
        paybet = diceMultipler;
    }
    if (paybet > diceMaxMultipler) {
        paybet = diceMaxMultipler;
    }
    if (rollType == "under") {
        winchance.val(parseFloat(diceWinChance / paybet).toFixed(2));
        rollBtnTxt.val(parseFloat(winchance.val()).toFixed(2));
        rollerLine.slider('setValue', parseInt(rollBtnTxt.val()));
        if (bet.val()) {
            profit.val(parseFloat(parseFloat(paybet * bet.val()) - bet.val()).toFixed(8))
        }
        payout.val(parseFloat(diceWinChance / winchance.val()).toFixed(4));
    } else {
        winchance.val(parseFloat(diceWinChance / paybet).toFixed(2));
        rollBtnTxt.val(parseFloat(diceNumber - parseFloat(winchance.val())).toFixed(2));
        rollerLine.slider('setValue', parseInt(rollBtnTxt.val()));
        if (bet.val()) {
            profit.val(parseFloat(parseFloat(paybet * bet.val()) - bet.val()).toFixed(8))
        }
        payout.val(parseFloat(diceWinChance / winchance.val()).toFixed(4));
    }
});
winchance.change(function () {
    var winbet = parseFloat($(this).val()).toFixed(2);
    if (winbet < diceMinWinchance) {
        winchance.val(diceMinWinchance);
        winbet = diceMinWinchance;
    }
    if (winbet > diceMaxWinchance) {
        winchance.val(diceMaxWinchance);
        winbet = diceMaxWinchance;
    }
    if (rollType == "under") {
        payout.val(parseFloat(diceWinChance / winbet).toFixed(4));
        rollBtnTxt.val(winbet);
        rollerLine.slider('setValue', parseInt(rollBtnTxt.val()));
        if (bet.val()) {
            profit.val(parseFloat(parseFloat(payout.val() * bet.val()) - bet.val()).toFixed(8))
        }
    } else {
        payout.val(parseFloat(diceWinChance / winbet).toFixed(4));
        rollBtnTxt.val(parseFloat(diceNumber - winbet).toFixed(2));
        rollerLine.slider('setValue', parseInt(rollBtnTxt.val()));
        if (bet.val()) {
            profit.val(parseFloat(parseFloat(payout.val() * bet.val()) - bet.val()).toFixed(8))
        }
    }
});

$(".bet-btn li.bet").click(function () {
    if (!userId) {
        $.toast({ heading: '', text: "Please login", position: 'top-right', icon: 'error', stack: false });
    }
    $(".bet-btn").addClass("blockdiv");
    let data = {
        rollType: rollType,
        rollpoint: rollerLine.val(),
        betamount: bet.val(),
        payout: payout.val(),
        winchance: winchance.val(),
        rolloverUnder: rollBtnTxt.val(),
        profit: profit.val(),
        userId: userId
    }

    socket.emit("playerRollDice", data, (res) => {
        $(".bet-btn").removeClass("blockdiv");
        if (res.status == "success") {
            $(".mainbalance").text(res.data.mainBalance);
            $(".moving-left-right").show();
            $('#moving-div .value').text(parseFloat(res.data.diceStopNo).toFixed(2));
            //$("#moving-div").animate({left: "+=0.1%"},0,"swing");
            $("#moving-div").show();
            $("#moving-div").animate({ left: res.data.diceStopNo + '%' }, 200, 'linear');

            setTimeout(function () {
                $("#moving-div").hide();
            }, 2200);
            if (res.data.isWin == true) {
                $.toast({ heading: '', text: "You have won!", position: 'top-right', icon: 'success', stack: false });
            } else {
                $.toast({ heading: '', text: "You have lost!", position: 'top-right', icon: 'error', stack: false });
            }
        } else if (res.status == "info") {
            $.toast({ heading: '', text: res.message, position: 'top-right', icon: 'info', stack: false });
        } else {
            $.toast({ heading: '', text: res.message, position: 'top-right', icon: 'error', stack: false });
        }
    });
});

rollerLine.change(function () {
    onLoadandLine(rollerLine.val());
});

/*Dice Bet */

function onLoadandLine(temproll) {
    if (rollType == "under") {
        winchance.val(parseFloat(temproll).toFixed(4));
        payout.val(parseFloat(diceWinChance / temproll).toFixed(4));
        rollBtnTxt.val(parseFloat(temproll).toFixed(2));
        if (bet.val()) {
            profit.val(parseFloat(parseFloat(payout.val() * bet.val()) - bet.val()).toFixed(8))
        }
    } else {
        winchance.val(parseFloat(diceNumber - temproll).toFixed(4));
        payout.val(parseFloat(parseFloat(diceWinChance / winchance.val())).toFixed(4));
        rollBtnTxt.val(parseFloat(temproll).toFixed(2));
        if (bet.val()) {
            profit.val(parseFloat(parseFloat(payout.val() * bet.val()) - bet.val()).toFixed(8))
        }
    }
}

function rolleDiceUnderOver(temproll) {
    if (rollType == "under") {
        rollerLine.slider('setValue', parseInt(diceNumber - temproll));
        rollBtnTxt.val(parseFloat(diceNumber - parseFloat(temproll)).toFixed(2));
        if (bet.val()) {
            profit.val(parseFloat(parseFloat(payout.val() * bet.val()) - bet.val()).toFixed(8))
        }
    } else {
        rollerLine.slider('setValue', parseInt(diceNumber - temproll));
        rollBtnTxt.val(parseFloat(diceNumber - parseFloat(temproll)).toFixed(2));
        if (bet.val()) {
            profit.val(parseFloat(parseFloat(payout.val() * bet.val()) - bet.val()).toFixed(8))
        }
    }
}


function resetGame() {

}