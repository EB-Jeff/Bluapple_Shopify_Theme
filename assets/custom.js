 let items = document.querySelector(".header__inline-menu").querySelectorAll("details.nav");
  //console.log(items)
  items.forEach(item => {
    item.addEventListener("mouseover", () => {
      item.setAttribute("open", 'open');
      item.querySelector("ul").addEventListener("mouseleave", () => {
        item.removeAttribute("open");
      });

    item.addEventListener("mouseleave", () => {
      item.removeAttribute("open");
    });
  });
  });

$(document).ready(function () {
$('.collection-list-slider').slick({
    dots: false,
    infinite: true,
    speed: 300,
    slidesToShow: 4,
    slidesToScroll: 1,
    prevArrow: '<button title="Previous Slide" class="slick-prev pull-left carousel-btns"><svg width="18" height="18" viewBox="0 0 9 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 15L1 8L8 1" stroke="#000" stroke-width="0.83" stroke-linecap="round" stroke-linejoin="round"/></svg></span>',
    nextArrow: '<button title="Next Slide" class="slick-next pull-right carousel-btns"><svg width="18" height="18" viewBox="0 0 9 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L8 8L1 15" stroke="#000" stroke-width="0.83" stroke-linecap="round" stroke-linejoin="round"/></svg></span>',
      responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1
      }
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2
      }
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1
      }
    }
  ]
});

$('.customer_review_slider').slick({
    dots: false,
  	arrows : false,
    infinite: true,
    speed: 300,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow:2,
        slidesToScroll: 1
      }
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2
      }
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1
      }
    }
  ]
});
  
   if (window.location.href.indexOf("?contact%5Btags%5D=newsletter&form_type=customer") > -1) {
      $('input#NewsletterForm--footer').val('');
     $('.all_ready_subcribe').show();
    }
    else {
   $('.all_ready_subcribe').hide();
    }

});




 
    
 

