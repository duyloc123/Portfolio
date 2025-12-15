const selectProject = document.querySelectorAll('.project__1');
const projectInfomation = document.querySelectorAll('.project__infomation');
const imageProject = document.querySelectorAll('.imageProject');

selectProject.forEach((project, index) => {
    project.addEventListener('mouseenter',() => {
        projectInfomation[index].classList.add("visible");
        imageProject[index].classList.add('visible');
    });
    project.addEventListener('mouseleave',() => {
        projectInfomation[index].classList.remove("visible");
        imageProject[index].classList.remove('visible');
    });
})

window.addEventListener("scroll", () => {
    const header = document.querySelector('.header');
    if(window.scrollY > 5) {
        header.classList.add("active");
    } else {
        header.classList.remove("active");
    }
})

const menuActive = document.querySelectorAll('.menu__list a');
const menuMobileActive = document.querySelectorAll('.menuMobile__list a');

menuActive.forEach(menu => {
    menu.addEventListener('click',(e) => {
        menuActive.forEach(item => item.classList.remove("active"));
        e.target.classList.add("active");
    })
})

menuMobileActive.forEach(menuMobie => {
    menuMobie.addEventListener('click',(e) => {
        menuMobileActive.forEach(item => item.classList.remove("active"));
        e.target.classList.add("active");
    })
})

const handleMenuMobile = document.querySelector('.menu__mobile');

handleMenuMobile.addEventListener("click",() => {
    const activeMenu = document.querySelector('.nav__menuMobile');
    activeMenu.classList.toggle('hidden');
})