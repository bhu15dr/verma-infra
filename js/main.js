//header sticky js
 $(window).scroll(function() {
if ($(this).scrollTop() > 1){  
    $('header').addClass("sticky");
  }
  else{
    $('header').removeClass("sticky");
  }
});




//home banner slider js
$('#owl-carousel').owlCarousel({
    loop: true,
    margin: 30,
	autoplay:true,
    dots: true,
    nav: true,
    items: 1,
})




jQuery('document').ready(function($) {
    $('#tmo-short-btn').click(function() {
        $('.consultWrap').toggle("slide", {
            direction: "left"
        }, "fast", function() {
        });
      
        $(this).text(this.text == "Hide Key" ? "open" : "Close");
    });
});




//fixed form


  $(window).scroll(function() {
if ($(this).scrollTop() > 1){  
    $('.fixed-form').addClass("fixed");
  }
  else{
    $('.fixed-form').removeClass("fixed");
  }
});

$(window).scroll(function() {
  if ($(window).scrollTop() > 768) {
      $(".BannerFormSticky").addClass("BannerFormStickyShow");
      $(".BannerFormFix").addClass("BannerFormFixHide");
  } else {
      $(".BannerFormSticky").removeClass("BannerFormStickyShow");
      $(".BannerFormFix").removeClass("BannerFormFixHide");
  }
});
