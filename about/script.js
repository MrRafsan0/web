        // Kali Linux Glitch Effect Logic
        const kaliTrigger = document.getElementById('kaliTrigger');
        const brandName = document.getElementById('brandName');

        if (kaliTrigger && brandName) {
            kaliTrigger.addEventListener('click', () => {
                // Add the glitch class
                brandName.classList.add('glitch');
                
                // Remove it after 2 seconds so it doesn't glitch forever
                setTimeout(() => {
                    brandName.classList.remove('glitch');
                }, 2000);
            });
        }