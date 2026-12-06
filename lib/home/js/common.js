
//mobile side menu
$(function(){
	// drawer menu show hide
	var movePs = $("#naviMenu").outerWidth();
	$("#naviMenu").css('right', -1000).hide();

	function navClose() {
		$('#naviMenu').removeClass('open').css('top',0).find('>div').addBack().css('height',$(window).height());
		//$(".headerCom").removeClass("naviOpen");
		if (!$('#fullpage').length) {
			$("html, body").css({'overflow':'auto'});
		}
		$(window).css({'overflow':'auto'});
		$(".wrap").css({'height':'auto', 'overflow':'auto'}).stop().animate({"right": 0}, 200);
		$("#naviMenu").css('top',0).stop().animate({'top':0, "right": -1000}, 200,function(){$(this).hide();});
		$(".dmm").remove();

		if($('#container').find('div').hasClass('lnbWrap')){
			//$('.lnbWrap, .prdList').css({'position':'fixed'});
		} else {
			//$('#lnb, .prdList').css({'position':'fixed'});
		}
	}

	function navOpen() {
		$('#naviMenu').css('top',0).find('>div').addBack().css('height',$(window).height());
		//$(".headerCom").addClass("naviOpen");
		$("html, body").css({'overflow':'hidden'});
		$(window).css({'overflow':'hidden'});
		$("body").append('<div class="dmm"></div>');
		$(".wrap").css({'height':$(window).height(), 'overflow':'hidden'}).stop().animate({"right": movePs}, 200);
		$("#naviMenu").addClass('open').css('top',0).show().stop().animate({'top':0, "right": 0}, 200);

		if($('#container').find('div').hasClass('lnbWrap')){
			//$('.lnbWrap, .prdList').css({'position':'fixed'});
		} else {
			//$('#lnb, .prdList').css({'position':'absolute'});
		}
		$('.dmm').click(function(){
			navClose();
		});

		setTimeout( gnbPostionSet, 200 );
	}

	function gnbPostionSet()
	{
		var arrTop = [56,133,210,287,364,441];
		var arrTopPos = [0,-75,-150,-225,-300,-375];

		$(".gnb").each( function ( i ) {
			var t = arrTop[i];
			$(this).css("top", t );
			$(this).find("a").css("background-position", "0px " + arrTopPos[i] + "px");
		});
	}

	$(window).resize(function(){
		if($('#naviMenu').hasClass('open')){
			$('#naviMenu').css({'top':0, 'right':0}).find('>div').addBack().css('height',$(window).height());
		} else {
			$('#naviMenu').css({'top':0, 'right':-1000}).find('>div').addBack().css('height',$(window).height());
		}
	});


	$(".btnCtg").click(function() {
		navOpen();
	});
	$("#naviMenu .close").click(function() {
		navClose();
	});


	// drawer menu click

	$(".menuCtg .gnb").click(function(){
		$("li").has($(this)).siblings("li").removeClass("on");
		$("li").has($(this)).addClass("on");
	});

	$(".menuCtg span.arrow").click(function(){
		$(this).parent().parent().siblings("li").removeClass("on");
		if ($(this).parent().find("ul").css('display') == 'block') {
			$(this).parent().removeClass("on");
		}else {
			$(this).parent().parent().toggleClass("on");
		}
	});

	$(".menuCtg .subTit").click(function(){
		$(this).parent().siblings("li").removeClass("on");
		if ($(this).parent().find(".sub").css('display') == 'block') {
			$(this).parent().removeClass("on");
		}else {
			$(this).parent().addClass("on");
		}
	});

	$(".menuCtg .subTit").each(function() {
		if ($(this).parent().find(".sub").length < 1) {
			$(this).parent().addClass("subNo");
		}
	});

	$(".sideMn").addClass("mn1");
	$(".menuCtg .gnb").bind("click", function (e) {
		var i = $("li").has($(this)).index();
		$(".sideMn").attr('class', 'sideMn');
		$(".sideMn").addClass("mn" + i);
	});
	
});


$(document).ready(function(){

	//visual video random	
	/*const $video = $('.section1, .sub_visual').find('video');

	if ($video.length) {
		let randomNumber = Math.floor(Math.random() * 3);
		let imgName = ['BG_MOV_LOOP01', 'BG_MOV_LOOP02', 'BG_MOV_LOOP03'];

		$video.closest('.section1, .sub_visual').find('source').attr('src', '/video/' + imgName[randomNumber] + '.mp4');

		const video = $video.get(0);
		video.load();
		video.addEventListener('loadeddata', function() {
			video.play();
		}, { once: true });
	}*/

	$(".all_menu").on("click", function(){
		if($(".allMenu").css("display") == "none"){
			$(".allMenu").fadeIn(300);
			if(!$('#fullpage').length) {
				$('body, html').css('overflow', 'hidden');
			}
		} else {
			$(".allMenu").fadeOut();
			if(!$('#fullpage').length) {
				$('body, html').css('overflow', 'visible');
			}
		}
	});

	$(".allmenu_close").on("click", function(){
		if($(".allMenu").css("display") == "block"){
			$(".allMenu").fadeOut();
			if(!$('#fullpage').length) {
				$('body, html').css('overflow', 'visible');
			}
		}
	});

	$(".dim_layer").on("click", function(){  
		if($(".allMenu").css("display") == "block"){
			$(".allMenu").fadeOut();
		} 
	});
	  
	$("a.allmenu_close").on("mouseenter click",function(){
		$(".allMenu_btn a").focus();
	});	
	
	
	//all menu 3depth
	$(".menu_list .sitemap > ol > li .list > li").each(function () {
		if ($(this).children("ol").find("li").length > 0) {
			$(this).children("a").addClass("has_sub");
		}
	});
	$(".has_sub").next("ol").css("display","none");

	$(".has_sub").on("click",function(e){
		e.preventDefault()
		$(this).toggleClass("active").next("ol").slideToggle();
	});

	$('.menuCtg > li').each(function () {
		var $li = $(this);
		var $sub = $li.children('.side_sub');

		if ($sub.length && $sub.find('li').length === 0) {
			$li.find('> .t_a_line .arrow').remove();
			$sub.remove();
		}
	});
	
});

var lastWidth = $(window).width();
var resizeTimer;

$(window).resize(function() {
	var currentWidth = $(window).width();

	clearTimeout(resizeTimer);
	resizeTimer = setTimeout(function() {

		// PC → 모바일 또는 모바일 → PC 경계 넘을 때 새로고침
		if ((lastWidth > 767 && currentWidth <= 767) ||
			(lastWidth <= 767 && currentWidth > 767)) {
			location.reload();
		}

		lastWidth = currentWidth;

		// 기존 슬라이드 코드
		if (currentWidth > 767) {
			// m_slider.slick('unslick');
		} else {
			m_slider.not('.slick-initialized').slick(slickOptions);
		}

	}, 300);
});
