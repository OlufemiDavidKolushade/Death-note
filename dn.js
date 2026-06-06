/*const book = document.getElementById('book');
const input = document.getElementById('nameInput');
const btn = document.getElementById('writeBtn');
const list = document.getElementById('deathList');

// Toggle open/close
book.addEventListener('click', (e) => {
    if (e.target !== btn && e.target !== input) {
        book.classList.toggle('open');
    }
});

// Write function
btn.addEventListener('click', () => {
    const name = input.value.trim();
    if (name) {
        const li = document.createElement('li');
        li.textContent = name;
        list.appendChild(li);
        input.value = "";
    }
});
*/

        const book = document.getElementById('book');
        const input = document.getElementById('nameInput');
        const btn = document.getElementById('writeBtn');
        const list = document.getElementById('deathList');
        
        // Attempt to load sound; will fail silently if file is missing
        const sound = new Audio('page-turn.mp3'); 

        book.addEventListener('click', (e) => {
            // Prevent flipping if interacting with inputs
            if (e.target !== btn && e.target !== input) {
                book.classList.toggle('open');
                sound.play().catch(() => console.log("Sound file not found"));
            }
        });

        btn.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent book from closing when writing
            const name = input.value.trim();
            if (name) {
                const li = document.createElement('li');
                li.textContent = "• " + name;
                list.appendChild(li);
                input.value = "";
            }
        });

        