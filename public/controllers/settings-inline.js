
        // Theme Logic
        function initTheme() {
            const savedTheme = window.havenRecords.getItem('mh_theme') || 'light';
            document.documentElement.setAttribute('data-theme', savedTheme);
            const toggle = document.getElementById('themeToggle');
            const icon = toggle.querySelector('i');
            if (savedTheme === 'dark') icon.className = 'fas fa-moon';
            else icon.className = 'fas fa-sun';
        }

        document.getElementById('themeToggle').addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-theme');
            const next = current === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', next);
            window.havenRecords.setItem('mh_theme', next);
            const icon = document.getElementById('themeToggle').querySelector('i');
            icon.className = next === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
        });

        initTheme();

        // Data Logic
        // Data Logic
        const email = window.havenRecords.getItem('mh_user') || sessionStorage.getItem('mh_user');
        const userDB = JSON.parse(window.havenRecords.getItem('mh_users_db') || '[]');
        const currentUser = userDB.find(u => u.email === email) || { name: 'Friend', joined: new Date().toLocaleDateString() };

        document.getElementById('userName').textContent = currentUser.name || 'Friend';
        document.getElementById('userEmail').textContent = email;

        // Format join date
        if (currentUser.joined) {
            document.getElementById('joinDate').textContent = new Date(currentUser.joined).toLocaleDateString();
        }

        // Stats
        function getUserKey(k) { return email ? `${email}_${k}` : k; }

        // Journal Count
        const journals = JSON.parse(window.havenRecords.getItem(getUserKey('mh_journal')) || '[]');
        document.getElementById('journalCount').textContent = journals.length;

        // Mood Count
        const moods = JSON.parse(window.havenRecords.getItem(getUserKey('mh_moods')) || '[]');
        document.getElementById('moodCount').textContent = moods.length;

        // Export
        window.exportData = function () {
            const data = {
                profile: {name:currentUser.name, email, joined:currentUser.joined},
                journals: journals,
                moods: moods
            };
            const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `mindful-haven-data-${new Date().toISOString().split('T')[0]}.json`;
            a.click();
        };

        // Delete
        window.deleteAccount = function () {
            if (confirm('Are you sure? This removes your local account, journal and moods. Other browser records may remain.')) {
                // Remove user specific keys
                window.havenRecords.removeItem(getUserKey('mh_journal'));
                window.havenRecords.removeItem(getUserKey('mh_moods'));

                // Remove user from DB (simulated)
                const newDB = userDB.filter(u => u.email !== email);
                window.havenRecords.setItem('mh_users_db', JSON.stringify(newDB));

                // Sign out
                signOut();
            }
        };
    