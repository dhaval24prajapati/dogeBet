$(document).ready(function() {

    //header dropdown

    $(function() {
      $('.mini-photo-wrapper').click(function() { $(this).next('.menu-container').slideToggle();
      });
      
      $(document).click(function(e) 
      { 
      var target = e.target; 
      if (!$(target).is('.mini-photo-wrapper') && !$(target).parents().is('.mini-photo-wrapper')) 
      //{ $('.dropdown').hide(); }
        { $('.menu-container').slideUp(); }
      });
    });

    //banner slider


    $('.home-slider').slick({
        dots: true,
        infinite: true,
        cssEase: 'linear',
        autoplay: false,
        speed: 500,
        slidesToShow: 1,
        fade: true,
        cssEase: 'linear'
    });

    $('.card-slider').slick({
      dots: true,
      autoplay: false,
      speed: 500,
      slidesToShow: 1,
      arrows:false,
  });

  function sliderCradShow() {
    CardSlider.slick({
      lazyLoad: 'ondemand',
      slidesToShow: 11,
      slidesToScroll: 1,
      responsive: [
        {
          breakpoint: 1200,
          settings: {
            centerPadding: '0',
            slidesToShow: 9,
            slidesToScroll: 3,
            infinite: false
          }
        },
        {
          breakpoint: 840,
          settings: {
            centerPadding: '0',
            slidesToShow: 8,
            slidesToScroll: 2,
            infinite: false
          }
        },
        {
          breakpoint: 767,
          settings: {
            centerPadding: '0',
            slidesToShow: 7,
            slidesToScroll: 1,
            infinite: false
          }
        },
        {
          breakpoint: 540,
          settings: {
            centerPadding: '0',
            slidesToShow: 4,
            slidesToScroll: 1,
            infinite: false
          }
        }
      ]
    });
  
  
  }

      $('.rein').on('click', function() {
        $('.doge-slide').slick({
          centerMode: true,
          // centerPadding: '40px',
          slidesToShow: 3,
          loop:true,
          infinite:true,
          responsive: [
            {
              breakpoint: 1200,
              settings: {
                centerPadding: '0',
                slidesToShow: 2
              }
            },
            {
              breakpoint: 540,
              settings: {
                centerPadding: '0',
                slidesToShow: 1
              }
            },
          ]
        });
      });
    // tabpanel script

    // $('.home-tab .tab-menu li a').on('click', function() {
    //     var target = $(this).attr('data-rel');
    //     $('.home-tab .tab-menu li a').removeClass('active');
    //     $(this).addClass('active');
    //     $("#" + target).fadeIn('slow').siblings(".tab-box").hide();
    //     return false;
    // });

    $('#register .tab-menu li a').on('click', function() {
      var target = $(this).attr('data-rel');
      $('#register .tab-menu li a').removeClass('show');
      $(this).addClass('show');
      $("#" + target).fadeIn('slow').siblings(".tab-box").hide();
      return false;
  });

  $('.user-data .tab-menu li a').on('click', function() {
    var target = $(this).attr('data-rel');
    $('.user-data .tab-menu li a').removeClass('chat-o');
    $(this).addClass('chat-o');
    $("#" + target).fadeIn('slow').siblings(".tab-box").hide();
    return false;
});

  $('#login-head .tab-menu li a').on('click', function() {
    var target = $(this).attr('data-rel');
    $('#login-head .tab-menu li a').removeClass('view');
    $(this).addClass('view');
    $("#" + target).fadeIn('slow').siblings(".tab-box").hide();
    return false;
});

    $('#settings .tab-menu ul li a').on('click', function() {
      var target = $(this).attr('data-rel');
      $('#settings .tab-menu ul li a').removeClass('show');
      $(this).addClass('show');
      $("#" + target).fadeIn('slow').siblings(".tab-box").hide();
      return false;
  });

  $('#cashier .tab-menu ul li a').on('click', function() {
    var target = $(this).attr('data-rel');
    $('#cashier .tab-menu ul li a').removeClass('view');
    $(this).addClass('view');
    $("#" + target).fadeIn('slow').siblings(".tab-box").hide();
    return false;
});

$('#transaction .tab-menu ul li a').on('click', function() {
  var target = $(this).attr('data-rel');
  $('#transaction .tab-menu ul li a').removeClass('tr-show');
  $(this).addClass('tr-show');
  $("#" + target).fadeIn('slow').siblings(".tab-box").hide();
  return false;
});



$('.manual_auto').on('click', function() {
  var target = $(this).attr('data-rel');
  $('.manual_auto').removeClass('active');
  $(this).addClass('active');
  $("#" + target).fadeIn('slow').siblings(".tab-box").hide();
  return false;
});


    //chatbar open

    $("#showRightPush").click(function() {
        $(".live-chat").toggleClass('open-chat');
        $("body").toggleClass('chat');
    });

    $(".close-btn").click(function() {
        $(".live-chat").toggleClass('open-chat');
        $("body").toggleClass('chat');
    });

    // popup open

    $('.inline-popups').magnificPopup({
        delegate: 'a',
        removalDelay: 500, //delay removal by X to allow out-animation
        callbacks: {
            beforeOpen: function() {
                this.st.mainClass = this.st.el.attr('data-effect');
            }
        },
        midClick: true
    });

//     $(".inline-popups").click(function() {
//       $("body").addClass('scroll');
//   });

//   $(".live-chat ul li a").click(function() {
//     $("body").removeClass('scroll');
// });
// $(".mfp-close").click(function() {
//   $("body").addClass('scroll-hide');
// });


// accordian

$(document).ready(function() {
    $(".set > a").on("click", function() {
        if ($(this).hasClass("active")) {
            $(this).removeClass("active");
            $(this)
                .siblings(".content")
                .slideUp(200);
            $(".set > a i")
                .removeClass("fa-chevron-up")
                .addClass("fa-chevron-down");
        } else {
            $(".set > a i")
                .removeClass("fa-chevron-up")
                .addClass("fa-chevron-down");
            $(this)
                .find("i")
                .removeClass("fa-chevron-down")
                .addClass("fa-chevron-up");
            $(".set > a").removeClass("active");
            $(this).addClass("active");
            $(".content").slideUp(200);
            $(this)
                .siblings(".content")
                .slideDown(200);
        }
    });
});

// dice page setting icon open close div


$(".bet-setting").click(function (e) {
  e.stopPropagation();
  $(".bet-setting").toggleClass('result_hover');
});

$(document).click(function (e) {
  if(!$(e.target).closest('.bet-setting').length){
      $(".bet-setting").removeClass('result_hover');
  }
});


// dice page setting icon inner

$('.dropdown-content a').on('click', function () {
    $(this).toggleClass('disable')
});

// hilo page setting icon inner

$('.hilo-social ul li a').on('click', function () {
    $(this).toggleClass('disable')
});

// on click form disable

$('form input.button').on('click', function () {
    $(this).toggleClass('disable')
});

});

// user modal dropdown

$('nav.tabs ul li a').on('click', function() {
    var target = $(this).attr('data-rel');
    $('.tabs ul li a').removeClass('active');
    $(this).addClass('active');
    $("#" + target).fadeIn('slow').siblings(".tab-cont-main .item").hide();
    return false;
});


$('.pro-left a').on('click', function() {
    $('#promotion').addClass('display');
});
$('.back').on('click', function() {
    $('#promotion').removeClass('display');
});



tabControl();

/*
We also apply the switch when a viewport change is detected on the fly
(e.g. when you resize the browser window or flip your device from 
portrait mode to landscape). We set a timer with a small delay to run 
it only once when the resizing ends. It's not perfect, but it's better
than have it running constantly during the action of resizing.
*/
var resizeTimer;
$(window).on('resize', function(e) {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(function() {
    tabControl();
  }, 250);
});


function tabControl() {
  var tabs = $('.tabbed-content').find('.tabs');
  if(tabs.is(':visible')) {
    tabs.find('a').on('click', function(event) {
      event.preventDefault();
      var target = $(this).attr('href'),
          tabs = $(this).parents('.tabs'),
          buttons = tabs.find('a'),
          item = tabs.parents('.tabbed-content').find('.item');
      buttons.removeClass('active');
      item.removeClass('active');
      $(this).addClass('active');
      $(target).addClass('active');
    });
  } else {
    
    $('.item').on('click', function() {
      
      var container = $(this).parents('.tabbed-content'),
          currId = $(this).attr('id'),
          items = container.find('.item');
      container.find('.tabs a').removeClass('active');
      
      if($(this).hasClass('active')){
        items.removeClass('active');
      }else{
        items.removeClass('active');
        $(this).addClass('active');
      }
      
      container.find('.tabs a[href$="#'+ currId +'"]').addClass('active');
    });
  } 
}

hide = true;
$('body').on("click", function () {
    if (hide) $('.user-menu-wrap').removeClass('active');
    hide = true;
});

// popup tab for mobile

$('body').on('click','.user-menu-link , .tab-data' , function() {
  let currId = $(this).attr('data-rel');
  $( 'a[ data-rel!=' + currId + ']' ).removeClass( 'active' );
  $( 'a[ data-rel=' + currId + ']' ).addClass( 'active' );
  $('.item').removeClass('active');
  $('.item').css('display','none');
  $("#"+currId).show();
  $("#"+currId).addClass('active');
});


// add and remove .active
$('body').on('click', '.user-menu-wrap', function () {

    var self = $(this);

    if (self.hasClass('active')) {
        $('.user-menu-wrap').removeClass('active');
        return false;
    }

    $('.user-menu-wrap').removeClass('active');

    self.toggleClass('active');
    hide = false;
});



/* Pre-document load */ 
	/* Preload */ 
	$("#tabs > ul > li > a.home").parent( "li" ).addClass("active"); 

/* Post-document load */ 
	$(document).ready(function(){ 
		/* Events */ 
			$("#tabs > ul > li > a").click(function(event){ 
				$(this).parent( "li" ).addClass("active"); 
				$("#tabs > ul > li > a").not(this).each(function(){ 
					$(this).parent( "li" ).removeClass("active"); 
				}); 
				event.preventDefault(); 
			}); 
	}); 

  // global chat open js

  $(document).ready(function(){
    $('.contact-part ul li a.global-chat').on('click', function () {
       $('.online-chat').addClass('friends-open');
       $('.public-rooms').addClass('varification-hide');
       $('.goto-main').addClass('goto-home');
       $('.contact-part.globe').addClass('move-right');
    });

    $('.goto-main').on('click', function () {
      $('.online-chat').removeClass('friends-open');
      $('.goto-main').removeClass('goto-home');
      $('.contact-part.globe').removeClass('move-right');
   });

    $('.contact-part ul li a.text-message').on('click', function () {
      $('.online-chat').toggleClass('message-open');
  });

    // for global chat tab

    $('.global-chat .tab-menu li a').on('click', function() {
      var target = $(this).attr('data-rel');
      $('.global-chat .tab-menu li a').removeClass('chat-o');
      $(this).addClass('chat-o');
      $("#" + target).fadeIn('slow').siblings(".tab-box").hide();
      return false;
  });
 });

       // bits varification btn hide and show
       $(document).ready(function(){
        $('.varification-btn a').on('click', function () {
           $('.varification-inner').addClass('varification-show');
           $('.varification-btn').addClass('varification-hide');
        });
        $('.fl-table td').on('click', function () {
           $('.varification-inner').removeClass('varification-show');
           $('.varification-btn').removeClass('varification-hide');
        });

     });


    //  home page tab

    $('.home-tab .tab-menu li a ').on('click', function() {
      var target = $(this).attr('data-rel');
      $('.home-tab .tab-menu li a').removeClass('home-tab-in');
      $(this).addClass('home-tab-in');
      $("#" + target).fadeIn('slow').siblings(".tab-box").hide();
      return false;
  });
