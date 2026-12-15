var openBtn = document.getElementById('open-sidebar-btn')
var closeBtn = document.getElementById('close-sidebar-btn')
var menuNav = document.querySelector('.nav-holder')

function openSideBar() {
    menuNav.style.transform = 'translateX(0%)'
}

function closeSideBar() {
    menuNav.style.transform = 'translateX(100%)'
}