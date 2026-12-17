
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

        let selectedType = 'big';
        let winsData = JSON.parse(window.havenRecords.getItem('mh_wins')) || [];

        function selectType(type) {
            selectedType = type;
            document.getElementById('bigBtn').classList.toggle('active', type === 'big');
            document.getElementById('smallBtn').classList.toggle('active', type === 'small');
        }

        function addWin() {
            const input = document.getElementById('winInput');
            const text = input.value.trim();

            if (!text) {
                alert('Please write your win! 💪');
                return;
            }

            winsData.unshift({
                text: text,
                type: selectedType,
                date: new Date().toLocaleDateString(),
                timestamp: new Date().toISOString()
            });

            window.havenRecords.setItem('mh_wins', JSON.stringify(winsData));
            input.value = '';

            alert('🎉 WIN ADDED! 🎉\n\nYou\'re doing amazing! Keep going! 💪✨');
            renderWins();
        }

        function deleteWin(index) {
            if (confirm('Are you sure you want to delete this win?')) {
                winsData.splice(index, 1);
                window.havenRecords.setItem('mh_wins', JSON.stringify(winsData));
                renderWins();
            }
        }

        function renderWins() {
            const list = document.getElementById('winsList');
            document.getElementById('winCount').textContent = winsData.length;

            if (winsData.length === 0) {
                list.innerHTML = '<p style="grid-column: 1/-1; text-align:center; color:#999;">No wins yet. Add your first achievement! 🌟</p>';
                return;
            }

            list.innerHTML = winsData.map((win, index) => `
            <div class="win-item ${window.havenText(win.type)}">
                <div class="win-header">
                    <span class="win-badge ${window.havenText(win.type)}">${win.type === 'big' ? '🏆 Big Win' : '⭐ Small Win'}</span>
                    <button class="delete-btn" onclick="deleteWin(${index})" title="Delete win">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="win-text">${window.havenText(win.text)}</div>
                <div class="win-date">${window.havenText(win.date)}</div>
            </div>
        `).join('');
        }

        document.getElementById('winInput').addEventListener('keypress', function (e) {
            if (e.key === 'Enter') addWin();
        });

        renderWins();
    