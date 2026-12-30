function openNav() {
    (document.getElementById("myNav").style.width = "220px"), (document.getElementById("body-overlay").style.display = "block"), $("#myNav").removeClass("width"), $("#body-overlay").removeClass("opacity");
}
function closeNav() {
    (document.getElementById("myNav").style.width = "0"), (document.getElementById("body-overlay").style.display = "none");
}
$(document).ready(function () {
    new WOW().init(),
        $(window).on("load", function () {
            $(".reviews_slider").owlCarousel({
                autoplay: !0,
                autoplayTimeout: 3e3,
                autoplayHoverPause: !0,
                dots: !1,
                loop: !0,
                lazyLoad: !1,
                rtl: !0,
                nav: !0,
                navText: ["<i class='fa fa-arrow-left'></i>", "<i class='fa fa-arrow-right '></i>"],
                smartSpeed: 1e3,
                margin: 15,
                responsive: { 0: { items: 1 } },
            });
        }),
        $(document).mouseup(function (e) {
            var t = $(".sub-menu"),
                o = $("#myNav, .clicker");
            t.is(e.target) || 0 !== t.has(e.target).length || t.removeClass("show"), o.is(e.target) || 0 !== o.has(e.target).length || (o.addClass("width"), $("#body-overlay").addClass("opacity"));
        });

        mybutton = document.getElementById("totop");

        // When the user scrolls down 20px from the top of the document, show the button
        window.onscroll = function() {scrollFunction()};

        function scrollFunction() {
          if (document.body.scrollTop > 500 || document.documentElement.scrollTop > 500) {
            mybutton.style.display = "block";
          } else {
            mybutton.style.display = "none";
          }
        }

        // When the user clicks on the button, scroll to the top of the document
        function topFunction() {
          document.body.scrollTop = 0; // For Safari
          document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE and Opera
        }
});
