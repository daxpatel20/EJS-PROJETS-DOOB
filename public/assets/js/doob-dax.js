AOS.init();

$(document).ready(function () {
            var $grid = $('.grid').isotope({
                
                itemSelector: '.all',
                layoutMode: 'fitRows'
            });

            $(".list-menu .list-item").on("click", function () {
                var filterValue = $(this).attr('data-filter');
                $grid.isotope({ filter: filterValue });
            })

            $(window).scroll(function () {
                if (scrollY > 100) {
                    $('.head').addClass('header-white')
                } else {
                    $('.head').removeClass('header-white')
                }
            })
        })
        $(window).on('load', function () {
            $('.preloader').delay(1000).fadeOut();
            
        })

var swiper = new Swiper(".mySwiper", {
            slidesPerView: 3,
            spaceBetween: 30,
            freeMode: true,
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
            },
        });

        var swiper = new Swiper(".mySwiper1", {
            pagination: {
                el: ".swiper-pagination",
                type: "fraction",
            },
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
            },
        });
