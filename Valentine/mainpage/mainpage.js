function createHeart() {
            const heart = document.createElement('div');
            heart.classList.add('heart');
            heart.style.left = (Math.random() * 30 + 50) + 'px';
            // Use 'fixed' positioning logic if needed, 
            // or just let them fly from the cat's fixed spot.
            heart.style.position = 'fixed'; 
            heart.style.bottom = (Math.random() * 30 + 50) + 'px';
            
            const duration = Math.random() * 2 + 1;
            heart.style.animation = `shoot ${duration}s ease-out forwards`;
            
            document.body.appendChild(heart);
            setTimeout(() => { heart.remove(); }, duration * 1000);
        }
        setInterval(createHeart, 300);