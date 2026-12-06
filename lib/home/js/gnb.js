jQuery(function($){

	
	// style2 일부메뉴 펼치기
	$("#lnb > ul > li").on("mouseenter",function(){
		var lnb_bg = "<div class='lnb_bg'></div>";
		var lnb_bg_ht = $(this).find(".lnb_sub").height();
		$(".lnb_bg").remove();
		$("#header").prepend(lnb_bg);
		$(".lnb_bg").css({"height":lnb_bg_ht+60});
		$(this).addClass("active");
		$("#lnb > ul > li").children(".lnb_sub").hide();
		$(this).children(".lnb_sub").show();
	});
	$("#lnb > ul > li").on("mouseleave",function(){
		$(".lnb_bg").remove();
		$("#lnb ul > li").removeClass("active");
		$("#lnb ul > li").children(".lnb_sub").hide();
	});
	$("#lnb > ul > li > a").on("focusin",function(){
		var lnb_bg = "<div class='lnb_bg'></div>";
		var lnb_bg_ht = $(this).siblings(".lnb_sub").height();
		$(".lnb_bg").remove();
		$("#header").prepend(lnb_bg);
		$(".lnb_bg").css({"height":lnb_bg_ht+60});
		$("#lnb > ul > li").children(".lnb_sub").hide();
		$(this).parent("active");
		$(this).siblings(".lnb_sub").css("display","block");
		// $(this).siblings(".lnb_sub").children("ul").children("li").last().children("ul").children("li").last().children("a").addClass("la");
	});

	function updateViewSen01Top() {
		var $header = $('header');
		var $sen01 = $('.view_cont_sen .view_sen.view_sen01');

		if ($sen01.hasClass('scroll')) {
			$sen01.css('top', $header.outerHeight() + 'px');
		} else {
			$sen01.css('top', '0');
		}
	}

	if (!$('.view_cont_sen').length) {
		windowW = window.innerWidth;

		if (windowW > 1024) {
			var lastScrollTop = 0;

			function checkScroll() {
				var Wscroll = $(window).scrollTop();

				if (Wscroll > 6) {
					$('header').addClass('scroll');
					$('.view_cont_sen .view_sen.view_sen01').removeClass('scroll');
				} else {
					$('header').removeClass('scroll');
					$('.view_cont_sen .view_sen.view_sen01').addClass('scroll');
				}

				if (Wscroll > 106) {
					$('header').addClass('scroll');
					$('.view_cont_sen .view_sen.view_sen01').removeClass('scroll');
				}

				if (Wscroll < lastScrollTop) {
					$('header').removeClass('scroll');
					$('.view_cont_sen .view_sen.view_sen01').addClass('scroll');
				}

				updateViewSen01Top();

				lastScrollTop = Wscroll;
			}

			$(window).on('load', function () {
				$('header').addClass('scroll');
				checkScroll();
			});

			$(window).on('scroll', function () {
				checkScroll();
			});
		} else if (windowW < 1025) {
			var lastScrollTop = 0;

			function checkScroll() {
				var Wscroll = $(window).scrollTop();

				if (Wscroll > 6) {
					$('header').addClass('scroll');
					$('.view_cont_sen .view_sen.view_sen01').removeClass('scroll');
				} else {
					$('header').removeClass('scroll');
					$('.view_cont_sen .view_sen.view_sen01').addClass('scroll');
				}

				if (Wscroll > 106) {
					$('header').addClass('scroll');
					$('.view_cont_sen .view_sen.view_sen01').removeClass('scroll');
				}

				if (Wscroll < lastScrollTop) {
					$('header').removeClass('scroll');
					$('.view_cont_sen .view_sen.view_sen01').addClass('scroll');
				}

				updateViewSen01Top();

				lastScrollTop = Wscroll;
			}

			$(window).on('load', function () {
				$('header').addClass('scroll');
				checkScroll();
			});

			$(window).on('scroll', function () {
				checkScroll();
			});
		}
	}


});







