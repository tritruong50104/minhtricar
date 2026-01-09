const $=id=>document.getElementById(id);
const LS='carvibe_saas';
let db=JSON.parse(localStorage.getItem(LS))||{cars:[],customers:[],rentals:[]};
function save(){localStorage.setItem(LS,JSON.stringify(db));}
function showView(v){document.querySelectorAll('.view').forEach(s=>s.classList.add('hidden'));$(v).classList.remove('hidden');render();}
function render(){
$('dashboard').innerHTML='<div class=card><h3>Dashboard</h3><p>Tổng xe: '+db.cars.length+'</p><p>Đơn thuê: '+db.rentals.length+'</p></div>';
$('cars').innerHTML='<div class=card><h3>Xe</h3></div>';
$('customers').innerHTML='<div class=card><h3>Khách</h3></div>';
$('rentals').innerHTML='<div class=card><h3>Thuê xe</h3></div>';
$('reports').innerHTML='<div class=card><h3>Báo cáo</h3><pre>'+JSON.stringify(db,null,2)+'</pre></div>';
}
render();