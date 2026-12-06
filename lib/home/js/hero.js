/* 메인 비주얼 (시안 : mediacore-hero.html) */
(function(){
  var DUR = 8000;                       // 슬라이드당 시간(ms)
  var FADE = 1200;                      // 배경 전환 시간(ms)
  var CYCLE = 8;                        // 장면 반복 주기(s)
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  var root = document.querySelector('.mv'); if(!root) return;
  var cv = root.querySelector('canvas'), ctx = cv.getContext('2d');
  var B = getComputedStyle(root).getPropertyValue('--brand-rgb').trim() || '47,111,255';
  var W=0,H=0,DPR=1,FX=0,FY=0,R=0,mobile=false,dotLayer=null;
  var css=getComputedStyle(root);
  var L=css.getPropertyValue('--c2-rgb').trim()||'195,215,43', Y=css.getPropertyValue('--c3-rgb').trim()||'253,209,24';
  var KEY=[B,L,Y];
  function c(a){return 'rgba('+B+','+Math.max(0,a)+')'}
  function kc(rgb,a){return 'rgba('+rgb+','+Math.max(0,a)+')'}
  function w(a){return 'rgba(255,255,255,'+Math.max(0,a)+')'}
  function rand(a,b){return a+Math.random()*(b-a)}
  function cl(x){return x<0?0:x>1?1:x}
  function ez(x){x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}
  function lp(a,b,t){return a+(b-a)*t}
  function rr(x,y,ww,hh,r){r=Math.min(r,ww/2,hh/2);ctx.beginPath();ctx.moveTo(x+r,y);ctx.lineTo(x+ww-r,y);ctx.quadraticCurveTo(x+ww,y,x+ww,y+r);ctx.lineTo(x+ww,y+hh-r);ctx.quadraticCurveTo(x+ww,y+hh,x+ww-r,y+hh);ctx.lineTo(x+r,y+hh);ctx.quadraticCurveTo(x,y+hh,x,y+hh-r);ctx.lineTo(x,y+r);ctx.quadraticCurveTo(x,y,x+r,y);ctx.closePath();}
  function bar(x,y,ww,hh,col){ctx.fillStyle=col;rr(x,y,ww,hh,hh/2);ctx.fill();}
  function label(txt,x,y,a,col,size,align){ctx.font='600 '+(size||12)+'px PretendardHero, Pretendard, sans-serif';ctx.textAlign=align||'left';ctx.textBaseline='middle';ctx.fillStyle=col||w(a);ctx.fillText(txt,x,y);}

  /* 브라우저 창: 선이 그려지며 나타남. 콘텐츠 영역 반환 */
  function frame(x,y,ww,hh,p,a,hl){
    var top=Math.max(Math.min(hh*0.085,26),14), per=2*(ww+hh);
    rr(x,y,ww,hh,8);
    ctx.fillStyle='rgba(9,14,28,'+(a*0.92*cl(p*2))+')';ctx.fill();
    ctx.lineWidth=1.2;ctx.strokeStyle=hl?kc(hl===true?B:hl,a*0.85):w(a*0.42);
    ctx.setLineDash([per*cl(p),per+2]);ctx.stroke();ctx.setLineDash([]);
    var q=cl((p-0.55)/0.45)*a;
    if(q>0){
      ctx.strokeStyle=w(q*0.22);ctx.beginPath();ctx.moveTo(x,y+top);ctx.lineTo(x+ww,y+top);ctx.stroke();
      for(var i=0;i<3;i++){ctx.fillStyle=w(q*0.35);ctx.beginPath();ctx.arc(x+12+i*9,y+top/2,2.4,0,6.283);ctx.fill();}
      if(ww>140){rr(x+ww*0.3,y+top*0.27,ww*0.4,top*0.46,top*0.23);ctx.strokeStyle=w(q*0.2);ctx.stroke();}
    }
    return {x:x,y:y+top,w:ww,h:hh-top};
  }
  /* 페이지 블록 */
  function blk(x,y,ww,hh,a,hl,kind){
    if(a<=0)return;
    var HC=hl===true?B:hl; function c(q){return kc(HC||B,q)}
    rr(x,y,ww,hh,4);
    ctx.fillStyle=hl?c(a*0.16):w(a*0.035);ctx.fill();
    ctx.lineWidth=1;ctx.strokeStyle=hl?c(a*0.95):w(a*0.22);ctx.stroke();
    var ink=hl?c(a*0.9):w(a*0.32), bh=Math.max(3,Math.min(hh*0.11,6));
    if(kind==='header'){
      bar(x+ww*0.03,y+hh/2-bh/2,Math.min(ww*0.14,60),bh,ink);
      if(ww>200){for(var i=0;i<4;i++)bar(x+ww*(0.6+i*0.09),y+hh/2-bh/2*0.8,ww*0.055,bh*0.8,w(a*0.22));}
      else{for(var k=0;k<3;k++)ctx.fillStyle=w(a*0.3),ctx.fillRect(x+ww-22,y+hh/2-5+k*4.5,12,1.5);}
    }else if(kind==='hero'){
      bar(x+ww*0.06,y+hh*0.3,ww*0.5,bh*1.4,ink);
      bar(x+ww*0.06,y+hh*0.3+bh*3,ww*0.34,bh*1.4,w(a*0.25));
      bar(x+ww*0.06,y+hh*0.68,Math.min(ww*0.16,70),bh*2.2,hl?c(a*0.7):c(a*0.45));
    }else if(kind==='card'){
      var sq=Math.min(hh*0.32,ww*0.22);
      rr(x+ww*0.08,y+hh*0.16,sq,sq,3);ctx.fillStyle=hl?c(a*0.5):w(a*0.12);ctx.fill();
      bar(x+ww*0.08,y+hh*0.16+sq+bh*1.6,ww*0.62,bh,ink);
      if(hh>40)bar(x+ww*0.08,y+hh*0.16+sq+bh*3.6,ww*0.42,bh,w(a*0.2));
    }else if(kind==='footer'){
      for(var f=0;f<3;f++)bar(x+ww*(0.04+f*0.2),y+hh/2-bh/2*0.7,ww*0.14,bh*0.7,w(a*0.2));
    }
  }

  /* ---------- 01 AI 서비스: 데이터가 웹 속 검색창/챗봇으로 ---------- */
  var nodes=[],pulses=[];
  function initNet(){
    nodes=[];var n=mobile?30:52;
    for(var i=0;i<n;i++){var ang=rand(0,6.283),d=rand(1.0,1.55);nodes.push({ang:ang,d:d,a:rand(0,6.28),s:rand(.15,.4),r:rand(1,2)});}
    pulses=[];
  }
  function sAI(ls,t,al){
    var p=ls%CYCLE, A=al*(1-cl((p-7.5)/0.45));
    var fw=R*1.6, fh=R*1.02, fx=FX-fw/2, fy=FY-fh/2-R*0.06;
    // 외곽 데이터 네트워크
    var pts=nodes.map(function(n){return{x:FX+Math.cos(n.ang)*n.d*R*0.95+Math.sin(t*n.s+n.a)*8,y:FY+Math.sin(n.ang)*n.d*R*0.7+Math.cos(t*n.s+n.a)*6,r:n.r}});
    var lim=R*0.42,i,j;
    ctx.lineWidth=1;
    for(i=0;i<pts.length;i++)for(j=i+1;j<pts.length;j++){var dx=pts[i].x-pts[j].x,dy=pts[i].y-pts[j].y,d=Math.sqrt(dx*dx+dy*dy);if(d<lim){ctx.strokeStyle=w(A*0.13*(1-d/lim));ctx.beginPath();ctx.moveTo(pts[i].x,pts[i].y);ctx.lineTo(pts[j].x,pts[j].y);ctx.stroke();}}
    pts.forEach(function(q){ctx.fillStyle=w(A*0.5);ctx.beginPath();ctx.arc(q.x,q.y,q.r,0,6.283);ctx.fill();});
    var cb=frame(fx,fy,fw,fh,cl(p/1.0),A);
    // 검색창
    var sx=cb.x+cb.w*0.1, sy=cb.y+cb.h*0.12, sw=cb.w*0.8, sh=Math.max(cb.h*0.13,20);
    var sa=A*cl((p-0.8)/0.4), active=p>1&&p<4.4;
    if(sa>0){
      rr(sx,sy,sw,sh,sh/2);ctx.fillStyle=w(sa*0.04);ctx.fill();ctx.lineWidth=1.2;ctx.strokeStyle=active?c(sa*0.9):w(sa*0.3);ctx.stroke();
      var typed=cl((p-1.1)/1.3), tw=sw*0.55*typed;
      bar(sx+sh*0.6,sy+sh/2-2.5,tw,5,w(sa*0.55));
      if(active&&Math.floor(t*2.2)%2===0)ctx.fillStyle=w(sa*0.8),ctx.fillRect(sx+sh*0.6+tw+3,sy+sh*0.28,1.5,sh*0.44);
      var mx=sx+sw-sh*0.62, my=sy+sh/2; ctx.strokeStyle=kc(Y,sa*0.95);ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(mx-1.5,my-1.5,sh*0.17,0,6.283);ctx.stroke();ctx.beginPath();ctx.moveTo(mx+sh*0.1,my+sh*0.1);ctx.lineTo(mx+sh*0.22,my+sh*0.22);ctx.stroke();
    }
    // 데이터 신호가 검색창으로
    var tx=sx+sw/2, ty=sy+sh/2;
    if(!reduce&&p>1.6&&p<4.0&&Math.random()<0.22&&pulses.length<18)pulses.push({i:(Math.random()*pts.length)|0,p:0,v:rand(.012,.02),col:KEY[(Math.random()*3)|0]});
    pulses=pulses.filter(function(q){q.p+=q.v;return q.p<1});
    pulses.forEach(function(q){var s=pts[q.i],e=Math.pow(q.p,1.4),x=s.x+(tx-s.x)*e,y=s.y+(ty-s.y)*e;ctx.strokeStyle=kc(q.col,A*0.15);ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(s.x,s.y);ctx.lineTo(x,y);ctx.stroke();ctx.fillStyle=kc(q.col,A*0.95);ctx.beginPath();ctx.arc(x,y,2.2,0,6.283);ctx.fill();});
    // AI 요약 답변
    var ra=A*cl((p-3.4)/0.5);
    if(ra>0){
      var ax=sx, ay=sy+sh+cb.h*0.08, aw=sw, ah=cb.h*0.3;
      rr(ax,ay,aw,ah,6);ctx.fillStyle=c(ra*0.1);ctx.fill();ctx.strokeStyle=c(ra*0.8);ctx.lineWidth=1;ctx.stroke();
      label('AI 요약',ax+12,ay+ah*0.22,ra,c(ra),mobile?10:12);
      for(i=0;i<3;i++){var lw=cl((p-3.7-i*0.25)/0.4);bar(ax+12,ay+ah*(0.45+i*0.17),aw*[0.82,0.7,0.5][i]*lw,4,w(ra*0.45));}
      for(i=0;i<2;i++){var ia=A*cl((p-4.1-i*0.3)/0.4),yy=ay+ah+cb.h*(0.07+i*0.13);rr(ax,yy,cb.h*0.07,cb.h*0.07,2);ctx.fillStyle=w(ia*0.12);ctx.fill();bar(ax+cb.h*0.11,yy+cb.h*0.012,aw*[0.6,0.45][i],4,w(ia*0.35));bar(ax+cb.h*0.11,yy+cb.h*0.05,aw*0.3,3,w(ia*0.18));}
    }
    // 챗봇 창
    var ca=A*cl((p-4.6)/0.5);
    if(ca>0){
      var cw=fw*0.42, ch=fh*0.62, cx=fx+fw-cw*0.72, cy=fy+fh-ch*0.55+(1-ez((p-4.6)/0.5))*14;
      if(mobile){cx=fx+fw-cw*0.95;}
      var cc=frame(cx,cy,cw,ch,1,ca,L);
      label('AI 챗봇',cx+cw-10,cy+Math.max(Math.min(ch*0.085,26),14)/2,ca,kc(L,ca),mobile?9:11,'right');
      var bubbles=[[1,0.55,5.0],[0,0.72,5.6],[1,0.4,6.3]];
      bubbles.forEach(function(b,k){var ba=ca*cl((p-b[2])/0.35);if(ba<=0)return;var bw=cc.w*b[1],bh=cc.h*0.2,by=cc.y+cc.h*(0.08+k*0.29),bx=b[0]?cc.x+cc.w-bw-cc.w*0.06:cc.x+cc.w*0.06;rr(bx,by,bw,bh,bh/2.4);ctx.fillStyle=b[0]?w(ba*0.1):kc(L,ba*0.3);ctx.fill();bar(bx+bw*0.1,by+bh*0.42,bw*0.7,4,w(ba*0.5));});
    }
  }

  /* ---------- 02 웹플랫폼 구축: 페이지 조립 → 반응형 ---------- */
  var LAY={
    D:[[.04,.05,.92,.08],[.04,.17,.92,.34],[.04,.56,.287,.25],[.357,.56,.287,.25],[.673,.56,.287,.25],[.04,.86,.92,.09]],
    T:[[.04,.04,.92,.07],[.04,.14,.92,.3],[.04,.48,.45,.2],[.51,.48,.45,.2],[.04,.71,.92,.13],[.04,.87,.92,.09]],
    M:[[.06,.03,.88,.06],[.06,.12,.88,.25],[.06,.4,.88,.14],[.06,.57,.88,.14],[.06,.74,.88,.1],[.06,.87,.88,.09]]
  };
  var KIND=['header','hero','card','card','card','footer'], START=[1.6,1.95,2.4,2.65,2.9,3.25];
  function sWeb(ls,t,al){
    var p=ls%CYCLE, A=al*(1-cl((p-7.5)/0.45));
    var m1=ez((p-4.3)/0.8), m2=ez((p-5.6)/0.8);
    var wf=lp(lp(1,0.6,m1),0.34,m2);
    var bw=R*1.75, bh=bw*0.6, fw=bw*wf, fx=FX-fw/2, fy=FY-bh/2-R*0.08;
    var cb=frame(fx,fy,fw,bh,cl(p/1.1),A);
    // 12컬럼 가이드
    var ga=A*cl((p-1.0)/0.4)*(1-0.6*cl((p-2.2)/0.6));
    var cols=wf>0.7?12:wf>0.45?8:4;
    if(ga>0){for(var i=0;i<cols;i++){var gx=cb.x+cb.w*0.04+i*(cb.w*0.92/cols);ctx.fillStyle=c(ga*0.07);ctx.fillRect(gx+2,cb.y+4,cb.w*0.92/cols-4,cb.h-8);}}
    for(var k=0;k<6;k++){
      var d=LAY.D[k],tt=LAY.T[k],mm=LAY.M[k],r=[];
      for(var q=0;q<4;q++)r[q]=lp(lp(d[q],tt[q],m1),mm[q],m2);
      var ba=A*cl((p-START[k])/0.35), rise=(1-ez((p-START[k])/0.45))*8;
      var hl=(p>START[k]&&p<START[k]+0.7)||(k===1&&p>4.3&&p<6.6);
      blk(cb.x+r[0]*cb.w,cb.y+r[1]*cb.h+rise,r[2]*cb.w,r[3]*cb.h,ba,hl?KEY[k%3]:false,KIND[k]);
    }
    // 디바이스 표시
    var la=A*cl((p-3.6)/0.4);
    if(la>0){
      var names=['PC','TABLET','MOBILE'], idx=p<4.9?0:p<6.2?1:2, ly=fy+bh+R*0.12, gap=mobile?54:70;
      for(var n=0;n<3;n++){var lx=FX+(n-1)*gap;label(names[n],lx,ly,la,n===idx?kc(KEY[n],la):w(la*0.35),mobile?10:11,'center');if(n===idx){ctx.fillStyle=kc(KEY[n],la);ctx.fillRect(lx-10,ly+10,20,2);}}
    }
  }

  /* ---------- 03 MC@CMS: 관리자 수정 → 홈페이지 반영 ---------- */
  function sCMS(ls,t,al){
    var p=ls%CYCLE, A=al*(1-cl((p-7.5)/0.45));
    var aw=R*1.05, ah=R*0.74, ax=FX-R*0.15-aw/2, ay=FY-R*0.3-ah/2;
    var pw=R*0.92, ph=R*0.96, px=FX+R*0.52-pw/2, py=FY+R*0.26-ph/2;
    if(mobile){ax=FX-R*0.25-aw/2;px=FX+R*0.3-pw/2;}
    var la=A*cl((p-0.8)/0.4);
    label('CMS 관리자',ax,ay-14,la,w(la*0.6),mobile?10:12);
    var ac=frame(ax,ay,aw,ah,cl(p/0.9),A);
    // 사이드바
    var sbw=ac.w*0.24;ctx.fillStyle=w(A*0.03*cl(p/0.9));ctx.fillRect(ac.x,ac.y,sbw,ac.h);
    for(var i=0;i<5;i++)bar(ac.x+sbw*0.18,ac.y+ac.h*(0.12+i*0.15),sbw*(i===1?0.64:0.5),4,i===1?c(la*0.8):w(la*0.25));
    // 순서 이동 애니메이션
    var e1=ez((p-2.1)/0.8), e2=ez((p-2.6)/0.8);
    function slots(e){return[0,1+2*e,2-e,3-e];}
    var as=slots(e1), ps=slots(e2);
    var sel1=p>1.6&&p<4.2, edit=cl((p-4.9)/0.6), sel0=p>4.6&&p<6.8;
    var rx=ac.x+sbw+ac.w*0.05, rw=ac.w-sbw-ac.w*0.1, rh=ac.h*0.17;
    var rowsA=[];
    for(i=0;i<4;i++){
      var ra=A*cl((p-1.0-i*0.15)/0.35), ry=ac.y+ac.h*0.1+as[i]*(rh+ac.h*0.05), hl=(i===1&&sel1)||(i===0&&sel0);
      var RC=i===0?Y:B;
      rr(rx,ry,rw,rh,4);ctx.fillStyle=hl?kc(RC,ra*0.16):w(ra*0.035);ctx.fill();ctx.strokeStyle=hl?kc(RC,ra*0.9):w(ra*0.2);ctx.lineWidth=1;ctx.stroke();
      for(var g=0;g<3;g++)ctx.fillStyle=w(ra*0.3),ctx.fillRect(rx+8,ry+rh/2-4+g*3.5,8,1.3);
      var bl=i===0?lp(0.35,0.62,edit):[0.35,0.5,0.42,0.3][i];
      bar(rx+24,ry+rh/2-2.5,(rw-36)*bl,5,hl?kc(RC,ra*0.9):w(ra*0.35));
      rowsA[i]={x:rx+rw,y:ry+rh/2};
    }
    // 홈페이지
    label('홈페이지',px+pw,py-14,la,w(la*0.6),mobile?10:12,'right');
    var pc=frame(px,py,pw,ph,cl((p-0.4)/0.9),A,(p>2.4&&p<3.8)?B:(p>5.2&&p<6.6)?Y:false);
    var kinds=['hero','card','card','footer'], hs=[0.3,0.2,0.2,0.12];
    var ys=[];var acc=pc.h*0.05;
    // 슬롯 높이를 블록 순서에 맞춰 계산(순서가 바뀔 때 부드럽게 이동)
    var bh=pc.h*0.17, gp=pc.h*0.035;
    for(i=0;i<4;i++){
      var ba=A*cl((p-1.3-i*0.15)/0.35), by=pc.y+pc.h*0.05+ps[i]*(bh+gp)+(i>0?pc.h*0.06:0)*(ps[i]>0?1:0);
      var bhh=i===0?bh+pc.h*0.06:bh;
      if(i!==0)by=pc.y+pc.h*0.05+(bh+pc.h*0.06+gp)+(ps[i]-1)*(bh+gp);
      var hl2=(i===1&&p>2.6&&p<4.2)||(i===0&&p>5.3&&p<6.9);
      blk(pc.x+pc.w*0.06,by,pc.w*0.88,bhh,ba,hl2?(i===0?Y:B):false,i===0?'hero':'card');
      ys[i]={x:pc.x+pc.w*0.06,y:by+bhh/2};
    }
    // 반영 신호
    function link(a,b,s,col){var q=cl((p-s)/0.6);if(q<=0||q>=1)return;var cx1=lp(a.x,b.x,0.5);ctx.strokeStyle=kc(col,A*0.4);ctx.setLineDash([3,4]);ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.bezierCurveTo(cx1,a.y,cx1,b.y,b.x,b.y);ctx.stroke();ctx.setLineDash([]);
      var u=ez(q),mt=1-u,x=mt*mt*mt*a.x+3*mt*mt*u*cx1+3*mt*u*u*cx1+u*u*u*b.x,y=mt*mt*mt*a.y+3*mt*mt*u*a.y+3*mt*u*u*b.y+u*u*u*b.y;ctx.fillStyle=kc(col,A);ctx.beginPath();ctx.arc(x,y,3,0,6.283);ctx.fill();}
    link(rowsA[1],ys[1],2.0,B); link(rowsA[0],ys[0],4.8,Y);
  }

  /* ---------- 04 온라인 홍보: 검색 상위 노출 → 매체 확산 ---------- */
  function sPR(ls,t,al){
    var p=ls%CYCLE, A=al*(1-cl((p-7.5)/0.45));
    var fw=R*1.35, fh=R*1.05, fx=FX-fw/2-R*0.12, fy=FY-fh/2;
    var cb=frame(fx,fy,fw,fh,cl(p/0.9),A);
    var sa=A*cl((p-0.7)/0.4);
    var sx=cb.x+cb.w*0.06, sy=cb.y+cb.h*0.06, sw=cb.w*0.88, sh=Math.max(cb.h*0.1,18);
    rr(sx,sy,sw,sh,sh/2);ctx.strokeStyle=w(sa*0.3);ctx.lineWidth=1;ctx.stroke();bar(sx+sh*0.5,sy+sh/2-2.5,sw*0.35,5,w(sa*0.45));
    // 순위 상승
    var r=4;[1.5,2.0,2.5,3.0].forEach(function(s){r-=ez((s<=p?(p-s)/0.4:0));});
    var rowH=cb.h*0.13, gap=cb.h*0.035, y0=sy+sh+cb.h*0.07;
    function slotY(s){return y0+s*(rowH+gap);}
    for(var j=0;j<4;j++){
      var sj=j+cl((j+1)-r), ra=A*cl((p-1.0-j*0.08)/0.3), yy=slotY(sj);
      rr(sx,yy,sw,rowH,4);ctx.fillStyle=w(ra*0.03);ctx.fill();ctx.strokeStyle=w(ra*0.16);ctx.stroke();
      bar(sx+10,yy+rowH*0.3,sw*[0.5,0.42,0.55,0.38][j],4,w(ra*0.35));bar(sx+10,yy+rowH*0.62,sw*0.66,3,w(ra*0.16));
    }
    var oa=A*cl((p-1.1)/0.3), oy=slotY(r), top=r<0.05;
    rr(sx,oy,sw,rowH,4);ctx.fillStyle=kc(Y,oa*0.14);ctx.fill();ctx.strokeStyle=kc(Y,oa*0.95);ctx.lineWidth=1.3;ctx.stroke();
    bar(sx+10,oy+rowH*0.3,sw*0.48,4,kc(Y,oa));bar(sx+10,oy+rowH*0.62,sw*0.62,3,w(oa*0.4));
    label((Math.round(r)+1)+'위',sx+sw-12,oy+rowH/2,oa,kc(Y,oa),mobile?10:12,'right');
    // 1위 도달 파동
    var wq=cl((p-3.4)/1.2);
    if(wq>0&&wq<1){ctx.strokeStyle=kc(Y,A*0.6*(1-wq));ctx.lineWidth=1;rr(sx-wq*24,oy-wq*14,sw+wq*48,rowH+wq*28,6+wq*8);ctx.stroke();}
    // 매체 확산
    var src={x:sx+sw,y:oy+rowH/2};
    var cards=mobile?[[0.55,-0.85],[0.75,0.2],[-0.75,0.9]]:[[0.72,-0.82],[0.95,-0.15],[0.82,0.55],[0.05,0.92]];
    cards.forEach(function(cd,k){
      var s=4.2+k*0.35, q=cl((p-s)/0.5), ca=A*q; if(ca<=0)return;
      var cw=R*0.36, ch=R*0.25, cx=FX+cd[0]*R-cw/2, cy=FY+cd[1]*R-ch/2;
      var tx=cx, ty=cy+ch/2, MC=k%2?L:B;
      ctx.strokeStyle=kc(MC,ca*0.45);ctx.setLineDash([3,4]);ctx.beginPath();ctx.moveTo(src.x,src.y);ctx.quadraticCurveTo((src.x+tx)/2,src.y,tx,ty);ctx.stroke();ctx.setLineDash([]);
      if(q<1){var u=ez(q),mt=1-u,mx=(src.x+tx)/2,x=mt*mt*src.x+2*mt*u*mx+u*u*tx,y=mt*mt*src.y+2*mt*u*src.y+u*u*ty;ctx.fillStyle=kc(MC,A);ctx.beginPath();ctx.arc(x,y,3,0,6.283);ctx.fill();}
      var mc=frame(cx,cy+(1-ez(q))*10,cw,ch,1,ca,MC);
      bar(mc.x+mc.w*0.1,mc.y+mc.h*0.28,mc.w*0.7,4,kc(MC,ca*0.85));bar(mc.x+mc.w*0.1,mc.y+mc.h*0.58,mc.w*0.5,3,w(ca*0.3));
    });
  }

  var scenes=[sAI,sWeb,sCMS,sPR], still=[6.9,6.9,6.0,6.9];

  function resize(){
    DPR=Math.min(window.devicePixelRatio||1,2);
    W=cv.clientWidth;H=cv.clientHeight;
    cv.width=W*DPR;cv.height=H*DPR;ctx.setTransform(DPR,0,0,DPR,0,0);
    mobile=W<900;
    if(mobile){FX=W*0.5;FY=H*0.27;R=Math.min(W*0.42,H*0.22);}
    else{ // 헤드카피 오른쪽 끝을 재서 그림이 글자와 겹치지 않게 배치
      var tr=0,ox=root.getBoundingClientRect().left;[].forEach.call(root.querySelectorAll('.mv_slide h2,.mv_slide .kw'),function(el){var rg=document.createRange();rg.selectNodeContents(el);var b=rg.getBoundingClientRect();if(b.right-ox>tr)tr=b.right-ox;});
      R=Math.min(H*0.4,Math.max(140,(W-tr-70)/2.1)); FX=tr+40+0.95*R; FY=H*0.5;
    }
    // 배경 점 격자
    dotLayer=document.createElement('canvas');dotLayer.width=W*DPR;dotLayer.height=H*DPR;
    var d=dotLayer.getContext('2d');d.setTransform(DPR,0,0,DPR,0,0);d.fillStyle='rgba(255,255,255,0.05)';
    for(var x=16;x<W;x+=32)for(var y=16;y<H;y+=32)d.fillRect(x,y,1.2,1.2);
    initNet();
  }

  /* ---------- 슬라이드 제어 ---------- */
  var slides=[].slice.call(root.querySelectorAll('.mv_slide'));
  var dots=[].slice.call(root.querySelectorAll('.dots button'));
  var pauseBtn=root.querySelector('.pause');
  var cur=0, prev=-1, start=[performance.now(),0,0,0], changedAt=0, elapsed=0, playing=!reduce, last=performance.now(), visible=true;

  function go(i){
    i=(i+slides.length)%slides.length; if(i===cur)return;
    prev=cur;cur=i;changedAt=performance.now();start[cur]=changedAt;elapsed=0;pulses=[];
    slides.forEach(function(s,k){s.classList.toggle('on',k===cur)});
    dots.forEach(function(d,k){d.setAttribute('aria-current',k===cur?'true':'false');d.querySelector('i').style.width=k<cur?'100%':'0'});
    if(reduce){prev=-1;drawStill();}
  }
  dots.forEach(function(d,k){d.addEventListener('click',function(){go(k)})});
  function setPlay(p){playing=p;pauseBtn.classList.toggle('paused',!p);root.querySelector('.mv_slides').setAttribute('aria-live',p?'off':'polite');pauseBtn.setAttribute('aria-label',p?'자동 넘김 정지':'자동 넘김 시작');}
  pauseBtn.addEventListener('click',function(){setPlay(!playing)});
  setPlay(playing);
  root.addEventListener('keydown',function(e){if(e.key==='ArrowRight')go(cur+1);if(e.key==='ArrowLeft')go(cur-1);});
  var inView=true;
  function upd(){visible=!document.hidden&&inView}
  document.addEventListener('visibilitychange',upd);
  if(window.IntersectionObserver)new IntersectionObserver(function(e){inView=e[0].isIntersecting;upd()}).observe(root); // 다른 영역을 볼 때는 쉰다

  var t0=performance.now();
  function base(){ctx.clearRect(0,0,W,H);ctx.drawImage(dotLayer,0,0,W,H);}
  function draw(now){
    var t=(now-t0)/1000;base();
    var f=prev<0?1:Math.min((now-changedAt)/FADE,1);
    if(f<1&&prev>=0)scenes[prev]((now-start[prev])/1000,t,1-f);
    scenes[cur]((now-start[cur])/1000,t,f);
  }
  function drawStill(){base();scenes[cur](still[cur],still[cur],1);}
  function loop(now){
    var dt=Math.min(now-last,100);last=now; // 다른 창을 보다 돌아와도 건너뛰지 않게
    if(visible){
      draw(now);
      if(playing){
        elapsed+=dt;
        dots[cur].querySelector('i').style.width=Math.min(elapsed/DUR*100,100)+'%';
        if(elapsed>=DUR){if(cur===slides.length-1)dots.forEach(function(d){d.querySelector('i').style.width='0'});go(cur+1);}
      }
    }
    requestAnimationFrame(loop);
  }
  window.addEventListener('resize',function(){resize();if(reduce)drawStill();});
  resize();
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){resize();if(reduce)drawStill();});
  if(reduce)drawStill(); else requestAnimationFrame(loop);
})();
