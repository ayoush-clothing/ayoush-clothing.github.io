
(function(){
var VF="01022657897",IP="01029881569",SHIP=80,WA="201022657897";
var P=JSON.parse(document.getElementById('pd').textContent);
var cart=[],color=P.colors.length?P.colors[0]:'';
function $(i){return document.getElementById(i)}
function esc(x){var d=document.createElement('div');d.textContent=x;return d.innerHTML}
function load(){try{cart=JSON.parse(localStorage.getItem('ayoush_cart')||'[]')}catch(e){cart=[]}}
function save(){try{localStorage.setItem('ayoush_cart',JSON.stringify(cart))}catch(e){}var n=cart.reduce(function(a,c){return a+c.qty},0),b=$('cbadge');if(b){b.textContent=n;b.style.display=n?'flex':'none'}}
function toast(m){var t=$('toast');t.textContent=m;t.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(function(){t.style.display='none'},1800)}
function open_(){var p=$('pop');p.classList.add('open');p.scrollTop=0}
function closeP(){var p=$('pop');p.classList.remove('open')}
function fixImg(s){if(!s)return P.images[0][0];return /^(\/|https?:)/.test(s)?s:'/'+s}
function imgFor(c){var k=P.images.filter(function(x){return x[1]&&x[1]==c})[0];return k?k[0]:P.images[0][0]}
function addCur(){var c=color||'';var e=cart.filter(function(x){return x.id==P.id&&x.color==c})[0];if(e)e.qty++;else cart.push({id:P.id,name:P.name,price:P.price,color:c,qty:1,img:'/'+imgFor(c)});save()}
function totals(){var s=cart.reduce(function(a,c){return a+c.price*c.qty},0);return {sub:s,ship:cart.length?SHIP:0,tot:s+(cart.length?SHIP:0)}}
function showCart(){var h='<h3>سلة المشتريات</h3>';if(!cart.length){h+='<div class="ds" style="text-align:center;padding:30px 0">السلة فاضية</div><button class="go" type="button" onclick="closeP()">كمّلي تسوق</button>';$('pbody').innerHTML=h;open_();return}
cart.forEach(function(c,i){h+='<div class="li"><img src="'+esc(fixImg(c.img))+'" alt=""><div class="m"><div class="nmx"></div><div style="color:#666">'+(c.color?'اللون: '+esc(c.color):'اللون: لم يحدد')+'</div><div><b>'+c.price*c.qty+' ج.م</b></div><div class="q"><button type="button" data-a="-" data-i="'+i+'">-</button><span>'+c.qty+'</span><button type="button" data-a="+" data-i="'+i+'">+</button><button class="rm" type="button" data-a="x" data-i="'+i+'" style="width:auto;border:0;margin-right:10px">حذف</button></div></div></div>'});
var t=totals();h+='<div class="tot" style="margin-top:12px"><span>مجموع المنتجات</span><span>'+t.sub+' ج.م</span></div><div class="tot"><span>الشحن</span><span>'+t.ship+' ج.م</span></div><div class="tot big"><span>الإجمالي</span><span>'+t.tot+' ج.م</span></div><button class="go" type="button" id="co">إتمام الطلب</button><button class="go sec" type="button" onclick="closeP()">كمّلي تسوق</button>';
$('pbody').innerHTML=h;[].forEach.call(document.querySelectorAll('#pbody .nmx'),function(n,i){n.textContent=cart[i].name});
[].forEach.call(document.querySelectorAll('#pbody .q button'),function(b){b.onclick=function(){var i=+b.getAttribute('data-i'),a=b.getAttribute('data-a');if(a=='+')cart[i].qty++;else if(a=='-'){cart[i].qty--;if(cart[i].qty<1)cart.splice(i,1)}else cart.splice(i,1);save();showCart()}});$('co').onclick=showCheckout;open_()}
function showCheckout(){if(!cart.length){showCart();return}var t=totals();var h='<h3>إتمام الطلب</h3>';
cart.forEach(function(c){h+='<div class="tot" style="font-size:14px"><span>'+esc(c.name)+' × '+c.qty+(c.color?' ('+esc(c.color)+')':'')+'</span><span>'+c.price*c.qty+' ج.م</span></div>'});
h+='<div class="hd" style="margin-top:12px">بيانات الاستلام (مطلوبة)</div><label>الاسم *</label><input id="fn" autocomplete="name"><label>رقم الموبايل *</label><input id="fp" type="tel" inputmode="tel" autocomplete="tel"><label>المحافظة *</label><input id="fg"><label>المدينة *</label><input id="fci"><label>المنطقة *</label><input id="fz"><label>الشارع (واسم أو رقم العمارة والدور) *</label><input id="fs"><label>ملاحظات عن اللون والمقاس (اختياري)</label><textarea id="fnote" rows="3" placeholder="مثال: المقاس XL، اللون كحلي"></textarea>'+
'<div class="tot" style="margin-top:14px"><span>مجموع المنتجات</span><span>'+t.sub+' ج.م</span></div><div class="tot"><span>الشحن</span><span>'+t.ship+' ج.م</span></div><div class="tot big"><span>الإجمالي</span><span>'+t.tot+' ج.م</span></div>'+
'<div class="pay"><b>حولي الإجمالي ('+t.tot+' ج.م) على:</b><br>فودافون كاش: <b>'+VF+'</b><br>إنستا باي / كاش كايرو: <b>'+IP+'</b></div>'+
'<div class="note">بعد التحويل اضغطي «ارسال». هيفتح واتساب برسالة فيها بيانات الطلب، وارفقي <b>صورة التحويل</b> في نفس المحادثة (اضغطي على المشبك).</div><div class="ds" style="text-align:center;margin-top:8px">استرداد المال خلال يوم عمل (<a href="/#refund" onclick="closeP()">سياسة الاسترداد</a>)</div><div class="err" id="fe"></div><button class="go" type="button" id="sd">ارسال</button><button class="go sec" type="button" onclick="showCart()">رجوع للسلة</button>';
$('pbody').innerHTML=h;$('sd').onclick=send;open_()}
function send(){var n=$('fn').value.trim(),p=$('fp').value.trim(),g=$('fg').value.trim(),ci=$('fci').value.trim(),z=$('fz').value.trim(),st=$('fs').value.trim(),nt=$('fnote').value.trim();
if(!n||!p||!g||!ci||!z||!st){$('fe').textContent='من فضلك املي كل البيانات (الاسم، الموبايل، المحافظة، المدينة، المنطقة، الشارع).';return}
var t=totals(),m='طلب جديد من موقع مصنع عيوش\n';cart.forEach(function(c,i){m+=(i+1)+') '+c.name+'\nاللون: '+(c.color||'لم يحدد')+' | الكمية: '+c.qty+' | السعر: '+c.price*c.qty+' ج.م\n'});
m+='ملاحظات (اللون/المقاس): '+(nt||'لا يوجد')+'\nمجموع المنتجات: '+t.sub+' ج.م\nالشحن: '+t.ship+' ج.م\nالإجمالي: '+t.tot+' ج.م\nالاسم: '+n+'\nالموبايل: '+p+'\nالمحافظة: '+g+'\nالمدينة: '+ci+'\nالمنطقة: '+z+'\nالشارع: '+st+'\n\nهبعت صورة التحويل هنا في المحادثة.';
var url='https://wa.me/'+WA+'?text='+encodeURIComponent(m);
$('pbody').innerHTML='<div class="ok"><div class="ck">✓</div><h3>تم استلام طلبك</h3><p style="font-size:18px;line-height:1.8">هيتم شحن المنتج في خلال 4 أيام بعد مراجعة الدفع</p><div class="note">لو واتساب ما اتفتحش تلقائيا اضغطي على الزر تحت، وابعتي صورة التحويل في المحادثة عشان نراجع الدفع.</div><a class="go" style="text-decoration:none;text-align:center" href="'+url+'" target="_blank">افتحي واتساب وابعتي صورة التحويل</a></div>';
cart=[];save();window.open(url,'_blank')}
window.closeP=closeP;window.showCart=showCart;window.showCheckout=showCheckout;
function pick(i){color=P.colors[i];[].forEach.call(document.querySelectorAll('#chips button'),function(b,j){b.classList.toggle('on',j==i)});var k=P.images.findIndex(function(x){return x[1]==color});var g=$('gal');if(k>=0&&g&&g.children[k]){var f=g.children[k];g.scrollTo({left:f.offsetLeft-g.offsetLeft,behavior:'smooth'})}}
function init(){
 [].forEach.call(document.querySelectorAll('#chips button'),function(b){b.onclick=function(){pick(+b.getAttribute('data-i'))}});
 $('buy').onclick=function(){addCur();showCheckout()};
 $('add').onclick=function(){addCur();toast('تمت الإضافة للسلة')};
 $('cartb').onclick=showCart;
 load();save();
}
if(document.readyState!=='loading')init();else document.addEventListener('DOMContentLoaded',init);
})();
