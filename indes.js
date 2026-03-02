'use strict'

let toDoForm = document.querySelector('.to-do');
let list = document.querySelector('.to-do__list');

let info = JSON.parse(localStorage.getItem('task')) || [];

toDoForm.addEventListener('submit', (event) => {
    event.preventDefault();
    let toDoInput = document.querySelector('.to-do__input');
    let task = toDoInput.value;
    
    info.push(task);
    let infoJ = JSON.stringify(info);
    localStorage.setItem( 'task', infoJ);
    ren();
    toDoInput.value = '';
})

function ren(){
    list.innerHTML = ''
    info.forEach(el => {
        let li = document.createElement('li')
        li.textContent = el;
        list.appendChild(li)
    })
}

ren()

function delLast(){
    info.pop();
    localStorage.setItem('task', JSON.stringify(info));
    ren()
}

function asd(){
    info = []
    localStorage.clear();
    list.innerHTML = ''
}