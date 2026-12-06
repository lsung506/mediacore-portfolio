$(document).ready(function(){

	//의미적으로 활성화 표기를 위해 true로 설정된 aria-selected 속성 추가
	//시각적인 활성화/비활성화는 .active 클래스이용 css로 조정
	$(".tab:first-of-type, .tab_content:first-of-type").addClass("active");
	$(".tab:first-of-type").attr("aria-selected", "true");
	$(".tab:first-of-type").attr("tabindex", "0");
	$(".tab").on("keydown", function(event){
		event = event || window.event;
		event.preventDefault ? event.preventDefault() : event.returnValue = false;
		var keycode = event.keyCode || event.which;
	
		switch(keycode){
		case 37:  // left arrow
			if(this.previousElementSibling){
				$(this).attr("tabindex", "-1").prev().attr("tabindex", "0").focus();
			}else{
				// 초점이 첫 번째 요소에 있었다면, 마지막 탭으로 초점 이동
				$(this).attr("tabindex", "-1");
				$(".tab:last-of-type").attr("tabindex", "0").focus();
			}
			break;
	
		case 39:  // right arrow
			if(this.nextElementSibling){
				$(this).attr("tabindex", "-1").next().attr("tabindex", "0").focus();
			}else{
				// 초점이 마지막 요소에 있었다면, 첫 번째 탭으로 초점 이동
				$(this).attr("tabindex", "-1");
				$(".tab:first-of-type").attr("tabindex", "0").focus();
			}
			break;
		}
	});
	
	$(".tab").on("keydown", function(event){
		event = event || window.event;
		var keycode = event.keyCode || event.which;
		
		switch(keycode){
		case 32:    // Space
		case 13:    // Enter
			// 선택된 탭 활성화
			$(this).addClass("active").attr("aria-selected", "true")
			// 기존 탭 비활성화
			.siblings().removeClass("active").attr("aria-selected", "false");
			// 연관된 탭 패널 활성화
			$("#" + $(this).attr("aria-controls")).addClass("active")
			// 기존 탭 패널 비활성화
			.siblings(".tab_content").removeClass("active");
		break;
		}
	});
	
	$(".tabs").on("keydown", ".active", function(event){
		event = event || window.event;
		var keycode = event.keyCode || event.which;
	
		// tab 키 눌렀을 때 (shift + tab은 제외)
		if(!event.shiftKey && keycode === 9){
			event.preventDefault ? event.preventDefault() : event.returnValue = false;
			$("#" + $(this).attr("aria-controls")).addClass("active")
			// 기존 탭 패널 비활성화
			.siblings(".tab_content").removeClass("active");
			$("#" + $(this).attr("aria-controls")).find("li:first-of-type a").focus()
		}
	});
	
	$(".tab").on("mousedown", function(){
		// 선택된 탭 활성화
		$(this).addClass("active").attr({"tabindex": "0","aria-selected": "true"}).focus()
		// 기존 탭 비활성화
		.siblings()
		.removeClass("active")
		.attr({"tabindex": "-1","aria-selected": "false"});
		// 연관된 탭 패널 활성화
		$("#" + $(this).attr("aria-controls")).addClass("active")
		// 기존 탭 패널 비활성화
		.siblings(".tab_content").removeClass("active");
	});

	$('#works_slide').slick({
		speed: 300,
		dots: false,
		slidesToShow: 3,
		slidesToScroll: 1,
		autoplay: true,
		autoplaySpeed: 5000,
		accessibility: false,
		responsive: [
			{
				breakpoint: 1024,
				settings: {
					slidesToShow: 2,
				}
			},
			{
				breakpoint: 768,
				settings: {
					slidesToShow: 1,
					speed: 3000,
					dots: true,
					arrows: false,
					fade: true,
					cssEase: 'ease'
				}
			}
		]
	});


});

