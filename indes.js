'use strict'

let toDoForm = document.querySelector('.to-do');
let list = document.querySelector('.to-do__list');

let info = JSON.parse(localStorage.getItem('task')) || [];

let clear = document.querySelector('.to-do__clear')

if (info.length>0 ){
    clear.style.display = 'block';
}

clear.addEventListener('click', asd);

toDoForm.addEventListener('submit', (event) => {
    event.preventDefault();
    let toDoInput = document.querySelector('.to-do__input');
    let task = toDoInput.value;
    if (task != ''){
        info.push(task);
        clear.style.display = 'block';
    }    
    let infoJ = JSON.stringify(info);
    localStorage.setItem( 'task', infoJ);
    ren();
    toDoInput.value = '';
})

function ren(){
    list.innerHTML = ''
    info.forEach(el => {
        let li = document.createElement('li');
        li.classList.add('to-do__item')
        li.innerHTML = ` 
                <input type="checkbox" class="to-do__item-check">
                <span class="to-do__item-text">${el}</span>
                <div class="to-do__item-remove"></div>`
        list.appendChild(li);   
    })
}

ren();

list.addEventListener('click', (event) => {
    if (event.target.classList.contains('to-do__item-remove')) {
        let item = event.target.closest('.to-do__item');
        let text = item.querySelector('.to-do__item-text').textContent;
        let index = info.indexOf(text);
        if (index !== -1) {
            info.splice(index, 1);
        }
        localStorage.setItem('task', JSON.stringify(info));
        item.remove();
        if (info.length == 0) {
            clear.style.display = 'none';
        }
    }
});

list.addEventListener('change', (event) => {
    if (event.target.classList.contains('to-do__item-check')){
        let item = event.target.closest('.to-do__item');
        let text = item.querySelector('.to-do__item-text');
        text.classList.toggle('checkhed');
    }
})

function asd(){
    info = []
    localStorage.clear();
    list.innerHTML = ''
    clear.style.display = 'none';
}