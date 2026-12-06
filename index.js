<script>
    const menuBtn   = document.getElementById('menuBtn');
    const menuIcon  = document.getElementById('menuIcon');
    const navLinks  = document.getElementById('navLinks');
    const dropItems = document.querySelectorAll('.has-dropdown');

    function closeDropdowns() {
        dropItems.forEach(item => {
            item.classList.remove('open');
            item.querySelector('.drop-btn').setAttribute('aria-expanded', 'false');
        });
    }

    function closeMenu() {
        navLinks.classList.remove('open');
        menuIcon.textContent = '☰';
        menuBtn.setAttribute('aria-expanded', 'false');
        closeDropdowns();
    }

    // Open / close the phone menu
    menuBtn.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        menuIcon.textContent = isOpen ? '✕' : '☰';
        menuBtn.setAttribute('aria-expanded', isOpen);
        if (!isOpen) closeDropdowns();
    });

    // Open / close each dropdown (tap or click)
    dropItems.forEach(item => {
        item.querySelector('.drop-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            const willOpen = !item.classList.contains('open');
            closeDropdowns();
            if (willOpen) {
                item.classList.add('open');
                item.querySelector('.drop-btn').setAttribute('aria-expanded', 'true');
            }
        });
    });

    // Close the menu after choosing a link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Close dropdowns when clicking elsewhere
    document.addEventListener('click', closeDropdowns);

    // Reset when the window becomes wide
    window.addEventListener('resize', () => {
        if (window.innerWidth > 900) closeMenu();
    });
</script>
