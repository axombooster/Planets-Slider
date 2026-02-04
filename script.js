        document.addEventListener('DOMContentLoaded', function() {
            // Create starfield
            createStars();
            
            // Get all planet sections and navigation dots
            const planetSections = document.querySelectorAll('.planet-section');
            const navDots = document.querySelectorAll('.nav-dot');
            const planetImages = document.querySelectorAll('.planet-image');
            const planetInfos = document.querySelectorAll('.planet-info');
            
            // Current active planet index
            let currentPlanetIndex = 0;
            let isScrolling = false;
            
            // Initialize the first planet as active
            updateActivePlanet(currentPlanetIndex);
            
            // Create starfield function
            function createStars() {
                const starsContainer = document.getElementById('stars');
                const starCount = 200;
                
                for (let i = 0; i < starCount; i++) {
                    const star = document.createElement('div');
                    star.classList.add('star');
                    
                    // Random position
                    const x = Math.random() * 100;
                    const y = Math.random() * 100;
                    
                    // Random size
                    const size = Math.random() * 3 + 1;
                    
                    // Random animation delay
                    const delay = Math.random() * 5;
                    
                    star.style.width = `${size}px`;
                    star.style.height = `${size}px`;
                    star.style.left = `${x}%`;
                    star.style.top = `${y}%`;
                    star.style.animationDelay = `${delay}s`;
                    
                    starsContainer.appendChild(star);
                }
            }
            
            // Update active planet based on index
            function updateActivePlanet(index) {
                // Remove active class from all planets
                planetImages.forEach(img => img.classList.remove('active'));
                planetInfos.forEach(info => info.classList.remove('active'));
                navDots.forEach(dot => dot.classList.remove('active'));
                
                // Add active class to current planet
                planetImages[index].classList.add('active');
                planetInfos[index].classList.add('active');
                navDots[index].classList.add('active');
                
                // Update current index
                currentPlanetIndex = index;
                
                // Add slight rotation effect to the planet image
                if (planetImages[index].style.transform.includes('rotate')) {
                    planetImages[index].style.transform = 'rotate(0deg)';
                } else {
                    planetImages[index].style.transform = 'rotate(5deg)';
                }
                
                // Scroll to the planet section
                planetSections[index].scrollIntoView({ behavior: 'smooth' });
                
                // Reset scrolling flag after animation completes
                setTimeout(() => {
                    isScrolling = false;
                }, 1000);
            }
            
            // Handle scroll events
            function handleScroll(e) {
                if (isScrolling) return;
                
                // Prevent default scroll behavior
                e.preventDefault();
                
                // Determine scroll direction
                const delta = e.deltaY || e.detail || e.wheelDelta;
                
                if (delta > 0 && currentPlanetIndex < planetSections.length - 1) {
                    // Scroll down - go to next planet
                    isScrolling = true;
                    updateActivePlanet(currentPlanetIndex + 1);
                } else if (delta < 0 && currentPlanetIndex > 0) {
                    // Scroll up - go to previous planet
                    isScrolling = true;
                    updateActivePlanet(currentPlanetIndex - 1);
                }
            }
            
            // Add scroll event listeners
            window.addEventListener('wheel', handleScroll, { passive: false });
            
            // Handle touch events for mobile
            let touchStartY = 0;
            
            document.addEventListener('touchstart', function(e) {
                touchStartY = e.touches[0].clientY;
            }, { passive: true });
            
            document.addEventListener('touchend', function(e) {
                if (isScrolling) return;
                
                const touchEndY = e.changedTouches[0].clientY;
                const deltaY = touchStartY - touchEndY;
                
                // Minimum swipe distance
                if (Math.abs(deltaY) < 50) return;
                
                if (deltaY > 0 && currentPlanetIndex < planetSections.length - 1) {
                    // Swipe up - go to next planet
                    isScrolling = true;
                    updateActivePlanet(currentPlanetIndex + 1);
                } else if (deltaY < 0 && currentPlanetIndex > 0) {
                    // Swipe down - go to previous planet
                    isScrolling = true;
                    updateActivePlanet(currentPlanetIndex - 1);
                }
            }, { passive: true });
            
            // Handle navigation dots click
            navDots.forEach(dot => {
                dot.addEventListener('click', function() {
                    if (isScrolling) return;
                    
                    const index = parseInt(this.getAttribute('data-index'));
                    if (index !== currentPlanetIndex) {
                        isScrolling = true;
                        updateActivePlanet(index);
                    }
                });
            });
            
            // Add parallax effect to planet images on mouse move
            document.addEventListener('mousemove', function(e) {
                if (isScrolling) return;
                
                const activePlanet = planetImages[currentPlanetIndex];
                if (!activePlanet) return;
                
                const x = (e.clientX / window.innerWidth - 0.5) * 10;
                const y = (e.clientY / window.innerHeight - 0.5) * 10;
                
                activePlanet.style.transform = `translate(${x}px, ${y}px) rotate(5deg)`;
            });
            
            // Add keyboard navigation
            document.addEventListener('keydown', function(e) {
                if (isScrolling) return;
                
                if (e.key === 'ArrowDown' && currentPlanetIndex < planetSections.length - 1) {
                    e.preventDefault();
                    isScrolling = true;
                    updateActivePlanet(currentPlanetIndex + 1);
                } else if (e.key === 'ArrowUp' && currentPlanetIndex > 0) {
                    e.preventDefault();
                    isScrolling = true;
                    updateActivePlanet(currentPlanetIndex - 1);
                } else if (e.key >= '1' && e.key <= '8') {
                    e.preventDefault();
                    const index = parseInt(e.key) - 1;
                    if (index !== currentPlanetIndex && index >= 0 && index < planetSections.length) {
                        isScrolling = true;
                        updateActivePlanet(index);
                    }
                }
            });
        });