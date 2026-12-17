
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

        const challenges = [
            "Compliment someone genuinely",
            "Help a friend with their work",
            "Send a thank you message",
            "Share your snacks or lunch",
            "Listen without interrupting",
            "Clean up someone else's mess",
            "Smile at 5 strangers",
            "Hold the door open for someone",
            "Donate something you don't need",
            "Call a friend you haven't talked to"
        ];

        let kindnessData = JSON.parse(window.havenRecords.getItem('mh_kindness')) || {
            history: [],
            streak: 0,
            total: 0,
            lastDate: null
        };

        function loadStats() {
            document.getElementById('streakCount').textContent = kindnessData.streak;
            document.getElementById('totalCount').textContent = kindnessData.total;

            const today = new Date().toDateString();
            const thisWeek = kindnessData.history.filter(item => {
                const itemDate = new Date(item.date);
                const diffDays = Math.floor((new Date() - itemDate) / (1000 * 60 * 60 * 24));
                return diffDays < 7;
            }).length;
            document.getElementById('weekCount').textContent = thisWeek;
        }

        function loadDailyChallenge() {
            const today = new Date().getDate();
            const challenge = challenges[today % challenges.length];
            document.getElementById('todayChallenge').textContent = challenge;
        }

        function setChallenge(text) {
            document.getElementById('todayChallenge').textContent = text;
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function completeChallenge() {
            const challenge = document.getElementById('todayChallenge').textContent;
            const today = new Date().toDateString();

            if (kindnessData.history.length > 0 && kindnessData.history[0].date === today) {
                alert('You already completed a challenge today! 🌟\n\nCome back tomorrow for more kindness!');
                return;
            }

            kindnessData.history.unshift({
                challenge: challenge,
                date: today,
                timestamp: new Date().toISOString()
            });

            kindnessData.total++;

            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            if (kindnessData.lastDate === yesterday.toDateString()) {
                kindnessData.streak++;
            } else if (kindnessData.lastDate !== today) {
                kindnessData.streak = 1;
            }
            kindnessData.lastDate = today;

            window.havenRecords.setItem('mh_kindness', JSON.stringify(kindnessData));

            alert('🎉 Amazing! Challenge Complete! 🎉\n\nYou just made the world a little brighter! ✨');

            loadStats();
            renderHistory();
            loadDailyChallenge();
        }

        function renderHistory() {
            const list = document.getElementById('historyList');
            if (kindnessData.history.length === 0) {
                list.innerHTML = '<p style="grid-column: 1/-1; text-align:center; color:#999;">No challenges completed yet. Start spreading kindness today! 🌟</p>';
                return;
            }

            list.innerHTML = kindnessData.history.slice(0, 10).map(item => `
            <div class="kindness-item completed">
                <div class="icon-box completed"><i class="fas fa-check"></i></div>
                <div class="txt">
                    <h4>${window.havenText(item.challenge)}</h4>
                    <p class="date-tag">${window.havenText(item.date)}</p>
                </div>
            </div>
        `).join('');
        }

        loadStats();
        loadDailyChallenge();
        renderHistory();
    