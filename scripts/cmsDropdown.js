const dropdown1 = document.getElementById('dropdown-cms-content');


function toggleCMSDropdown() 
{
    const isCMSOpen = localStorage.getItem('isCMSOpen') === 'true';
    if (isCMSOpen) {
        setCMSDropdown(false);
        localStorage.setItem('isCMSOpen', 'false');
    } else {
        setCMSDropdown(true);
        localStorage.setItem('isCMSOpen', 'true');
    }
}

function setCMSDropdown(isCMSOpen = true)
{
    dropdown1.style.display = isCMSOpen ? 'block' : 'none';
}
