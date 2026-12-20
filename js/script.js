var openBtn = document.getElementById('open-sidebar-btn')
var closeBtn = document.getElementById('close-sidebar-btn')
var menuNav = document.querySelector('.nav-holder')


const galleryTypes = document.querySelectorAll('.gallery-types button')
var activeBtn = document.querySelector('active-btn')
var allBtn = document.getElementById('all-btn')
var imageBtn = document.getElementById('image-btn')
var audioBtn = document.getElementById('audio-btn')
var videoBtn = document.getElementById('video-btn')
var galleryContainer = document.querySelector('.gallery-image-div')


function openSideBar() {
    menuNav.style.transform = 'translateX(0%)'
}

function closeSideBar() {
    menuNav.style.transform = 'translateX(100%)'
}


galleryTypes.forEach(button => {
    button.setAttribute('aria-pressed', button.classList.contains('active-btn') ? 'true' : 'false')

    button.addEventListener('click', () => {

        const selectedType = button.id
        
        galleryTypes.forEach(galleryType => {
            galleryType.classList.remove('active-btn')
            galleryType.setAttribute('aria-pressed', 'false')
        })

        button.classList.add('active-btn')
        button.setAttribute('aria-pressed', 'true')

        document.querySelectorAll('.media-item').forEach(item => {
            if (selectedType === 'all-btn') {
                item.hidden = false
                return
            }

            item.hidden = !item.querySelector(selectedType)
        })

        if (typeof galleryContainer !== 'undefined' && galleryContainer) {
            galleryContainer.scrollLeft = 0
        }
    })
})

var LearnMoreBtn = document.getElementById('learnMoreBtn')

if(LearnMoreBtn) {
    LearnMoreBtn.addEventListener('click', ()=> {
        window.location.href = "./contact.html"
    })

}