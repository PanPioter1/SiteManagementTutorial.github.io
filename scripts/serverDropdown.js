const dropdown2 = document.getElementById('dropdown-server-content');


function toggleServerDropdown() 
{
    const isServerOpen = localStorage.getItem('isServerOpen') === 'true';
    if (isServerOpen) {
        setServerDropdown(false);
        localStorage.setItem('isServerOpen', 'false');
    } else {
        setServerDropdown(true);
        localStorage.setItem('isServerOpen', 'true');
    }
}

function setServerDropdown(open = true)
{
    dropdown2.style.display = open ? 'block' : 'none';
}
