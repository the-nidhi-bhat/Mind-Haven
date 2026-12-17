
        // Theme Logic
        function syncTheme() {
            const saved = window.havenRecords.getItem('mh_theme') || 'light';
            document.documentElement.setAttribute('data-theme', saved);
            const btn = document.getElementById('themeToggle');
            const icon = btn.querySelector('i');
            const text = btn.querySelector('span');
            if (saved === 'dark') {
                icon.className = 'fas fa-moon';
                text.textContent = 'Dark';
            } else {
                icon.className = 'fas fa-sun';
                text.textContent = 'Light';
            }
        }

        document.getElementById('themeToggle').addEventListener('click', function () {
            const html = document.documentElement;
            const curr = html.getAttribute('data-theme');
            const next = curr === 'dark' ? 'light' : 'dark';
            html.setAttribute('data-theme', next);
            window.havenRecords.setItem('mh_theme', next);
            syncTheme();
        });

        syncTheme();

        let selectedEmoji = '😊';
        let selectedImage = null;
        let momentsData = [];

        // Load data on page load
        function loadData() {
            try {
                const stored = window.havenRecords.getItem('mh_moments');
                if (stored) {
                    momentsData = JSON.parse(stored);
                }
            } catch (e) {
                console.error('Error loading data:', e);
                momentsData = [];
            }
        }

        function selectEmoji(emoji) {
            selectedEmoji = emoji;
            document.querySelectorAll('.emoji-btn').forEach(btn => {
                btn.classList.remove('active');
                if (btn.textContent.trim() === emoji) {
                    btn.classList.add('active');
                }
            });
        }

        // Aggressive image compression for localStorage
        function compressImage(file, maxWidth = 600, quality = 0.6) {
            return new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.readAsDataURL(file);
                reader.onload = function (e) {
                    const img = new Image();
                    img.src = e.target.result;
                    img.onload = function () {
                        const canvas = document.createElement('canvas');
                        let width = img.width;
                        let height = img.height;

                        // More aggressive resize - max 600px
                        if (width > height) {
                            if (width > maxWidth) {
                                height = (height * maxWidth) / width;
                                width = maxWidth;
                            }
                        } else {
                            if (height > maxWidth) {
                                width = (width * maxWidth) / height;
                                height = maxWidth;
                            }
                        }

                        canvas.width = width;
                        canvas.height = height;

                        const ctx = canvas.getContext('2d');
                        ctx.drawImage(img, 0, 0, width, height);

                        // Convert to compressed JPEG at 60% quality
                        let compressedBase64 = canvas.toDataURL('image/jpeg', quality);

                        // If still too large (>200KB), compress more
                        if (compressedBase64.length > 200000) {
                            compressedBase64 = canvas.toDataURL('image/jpeg', 0.4);
                        }

                        // If STILL too large (>150KB), resize smaller
                        if (compressedBase64.length > 150000) {
                            const smallCanvas = document.createElement('canvas');
                            smallCanvas.width = width * 0.7;
                            smallCanvas.height = height * 0.7;
                            const smallCtx = smallCanvas.getContext('2d');
                            smallCtx.drawImage(canvas, 0, 0, smallCanvas.width, smallCanvas.height);
                            compressedBase64 = smallCanvas.toDataURL('image/jpeg', 0.5);
                        }

                        console.log('Compressed image size:', (compressedBase64.length / 1024).toFixed(2), 'KB');
                        resolve(compressedBase64);
                    };
                    img.onerror = reject;
                };
                reader.onerror = reject;
            });
        }

        // Handle image upload with compression
        document.getElementById('imageInput').addEventListener('change', async function (event) {
            const file = event.target.files[0];
            if (file) {
                try {
                    const preview = document.getElementById('imagePreview');
                    preview.style.display = 'block';
                    preview.alt = 'Compressing...';

                    // Compress the image aggressively
                    selectedImage = await compressImage(file, 600, 0.6);

                    // Update preview
                    preview.src = selectedImage;
                    preview.alt = 'Preview';

                } catch (error) {
                    console.error('Error processing image:', error);
                    alert('Error loading image. Please try again.');
                    this.value = '';
                    selectedImage = null;
                }
            }
        });

        function addMoment() {
            const input = document.getElementById('momentInput');
            const text = input.value.trim();

            if (!text) {
                alert('Please describe your happy moment! 😊');
                return;
            }

            const newMoment = {
                text: text,
                emoji: selectedEmoji,
                image: selectedImage,
                date: new Date().toLocaleDateString(),
                timestamp: new Date().toISOString()
            };

            momentsData.unshift(newMoment);

            try {
                const dataString = JSON.stringify(momentsData);
                console.log('Total data size:', (dataString.length / 1024).toFixed(2), 'KB');
                window.havenRecords.setItem('mh_moments', dataString);
            } catch (e) {
                console.error('Error saving to localStorage:', e);

                // If storage full, try saving without the oldest moments
                if (e.name === 'QuotaExceededError') {
                    momentsData.shift(); // Remove the one we just added

                    // Try to save only the most recent 20 moments
                    if (momentsData.length > 20) {
                        momentsData = momentsData.slice(0, 20);
                        try {
                            window.havenRecords.setItem('mh_moments', JSON.stringify(momentsData));
                            alert('Storage was full! Saved by keeping only your 20 most recent moments. \n\nConsider deleting some old moments.');
                        } catch (e2) {
                            alert('Storage is completely full! Please delete some moments first.');
                            return;
                        }
                    } else {
                        alert('Storage full! Try:\n1. Delete some old moments\n2. Use a smaller image\n3. Skip the image');
                        return;
                    }
                } else {
                    alert('Error saving moment. Please try again.');
                    return;
                }
            }

            // Reset form
            input.value = '';
            selectedImage = null;
            document.getElementById('imagePreview').style.display = 'none';
            document.getElementById('imageInput').value = '';

            alert('📸 Moment Captured! 📸\n\nYour happiness is saved forever! ✨');
            renderMoments();
        }

        function deleteMoment(index) {
            if (confirm('Delete this happy moment?')) {
                momentsData.splice(index, 1);
                window.havenRecords.setItem('mh_moments', JSON.stringify(momentsData));
                renderMoments();
            }
        }

        function renderMoments() {
            const list = document.getElementById('momentsList');
            document.getElementById('momentCount').textContent = momentsData.length;

            if (momentsData.length === 0) {
                list.innerHTML = '<p style="grid-column: 1/-1; text-align:center; color:#999;">No moments yet. Start capturing your happy memories! 📸✨</p>';
                return;
            }

            list.innerHTML = momentsData.map((moment, index) => `
            <div class="moment-card">
                <button class="delete-btn" onclick="deleteMoment(${index})" title="Delete moment">
                    <i class="fas fa-times"></i>
                </button>
                ${moment.image ?
                    `<img src="${window.havenText(moment.image)}" class="moment-image" alt="Happy moment">` :
                    `<div class="moment-image" style="display:flex; align-items:center; justify-content:center; font-size:4rem;">${window.havenText(moment.emoji)}</div>`
                }
                <div class="moment-content">
                    ${moment.image ? `<div class="moment-emoji">${window.havenText(moment.emoji)}</div>` : ''}
                    <div class="moment-text">${window.havenText(moment.text)}</div>
                    <div class="moment-date">${window.havenText(moment.date)}</div>
                </div>
            </div>
        `).join('');
        }

        document.getElementById('momentInput').addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                addMoment();
            }
        });

        // Initialize on page load
        loadData();
        renderMoments();
    