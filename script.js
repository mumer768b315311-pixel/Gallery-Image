const menuEl = document.querySelector('.menu-list')
const leftBtn = document.querySelector('#left')
const rightBtn = document.querySelector('#right')
const menulink = document.querySelectorAll('.menu-link')


function iconVisible(){
  let menuScroll = menuEl.scrollLeft;
  let menuWidth = menuEl.scrollWidth - menuEl.clientWidth;
  leftBtn.style.display = menuScroll > 0 ? 'block': 'none';
  rightBtn.style.display = menuWidth - menuScroll ? 'block':'none'
}
rightBtn.addEventListener('click',()=>{
  menuEl.scrollLeft += 150;
 setTimeout(iconVisible,50)
})

leftBtn.addEventListener('click',()=>{
  menuEl.scrollLeft -= 150;
 setTimeout(iconVisible,50)
})


let isDrag = false;

menuEl.addEventListener('mousemove',(drag)=>{
    if(!isDrag) return;
    menuEl.scrollLeft -= drag.movementX;
    iconVisible()
})

document.addEventListener('mouseup',()=>{
  isDrag = false;
})

menuEl.addEventListener('mousedown',()=>{
  isDrag = true;
})


window.onload = ()=>{
  rightBtn.style.display = menuEl.scrollWidth > menuEl.clientWidth || menuEl.scrollWidth >= window.innerWidth? 'block' : 'none';
  leftBtn.style.display = menuEl.scrollWidth >= window.innerWidth? '' : 'none';
}

window.onresize = ()=>{
  rightBtn.style.display = menuEl.scrollWidth > menuEl.clientWidth || menuEl.scrollWidth >= window.innerWidth? 'block' : 'none';
  leftBtn.style.display = menuEl.scrollWidth >= window.innerWidth? '' : 'none';
  
}

function active(btnclick){
  menulink.forEach((btn1)=>{
    btn1.classList.remove('active')
  })
    menulink[btnclick].classList.add('active');
}

const cardImg = document.querySelectorAll('.card-img')


menulink.forEach((btn,i)=>{
  btn.addEventListener('click',()=>{
  // btn.classList.add('active');
  // document.querySelector('.active').classList.remove('active')
  
  active(i);
 cardImg.forEach((img)=>{
  img.classList.add('hide')
  if(img.dataset.name == btn.dataset.name  || btn.dataset.name == 'home'){
    img.classList.remove('hide')
  }
 })
  

  })
})



const searchBtn = document.querySelector('.search')


searchBtn.addEventListener('click',()=>{
  
  searchBtnEl()
})

const searchInput = document.querySelector('#search');

searchInput.addEventListener('keypress',(e)=>{
 
  if(e.key =="Enter"){
      searchBtnEl()
  }
})

function searchBtnEl(){
  const inputEl = document.querySelector('#search');
  const textEl = document.querySelectorAll('.card-img h1');
 let card = document.querySelectorAll('.card-img');
 
textEl.forEach((text,index)=>{
  if(text.innerText.includes((inputEl.value).toUpperCase())){
    card[index].classList.remove('hide')
  }
   else{
    card[index].classList.add('hide')
  }

})
}