const name = 'Маляров Іван' ;
document.getElementById('headerName').textContent = name;

const currentYear = new Date().getFullYear();
document.getElementById('footerName').textContent = `${currentYear} ${name}`;

const button = document.getElementById("theme-toggle");

let isDarkMode = false;

button.addEventistener{'click', function(){
    isdarkMode = !isDarkMode;
    document.body.classList.toggle('dark-mode', isDarkMode);

    button.textContent = isDarkMode ?
        'з1':
        'зм';
}}