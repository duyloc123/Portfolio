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

menuActive.forEach(menu => {
    menu.addEventListener('click',(e) => {
        menuActive.forEach(item => item.classList.remove("active"));
        e.target.classList.add("active");
    })
})