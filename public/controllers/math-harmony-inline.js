
        const problemEl = document.getElementById('problem');
        const optionsEl = document.getElementById('options');
        const scoreEl = document.getElementById('score');

        // Audio Engine
        const actx = new (window.AudioContext || window.webkitAudioContext)();
        function playTone(freq, type = 'sine') {
            if (actx.state === 'suspended') actx.resume();
            const osc = actx.createOscillator();
            const gain = actx.createGain();
            osc.frequency.setValueAtTime(freq, actx.currentTime);
            osc.type = type;
            gain.gain.setValueAtTime(0.1, actx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, actx.currentTime + 0.3);
            osc.connect(gain); gain.connect(actx.destination);
            osc.start(); osc.stop(actx.currentTime + 0.3);
        }

        let score = 0;
        let currentResult = 0;
        let isProcessing = false;

        function generateProblem() {
            isProcessing = false;
            // Diffculty scaling? Keep it simple for now.
            const type = Math.random() > 0.5 ? '+' : (Math.random() > 0.5 ? '-' : 'x');
            let a, b;

            if (type === 'x') {
                a = Math.floor(Math.random() * 9) + 2; // 2-10
                b = Math.floor(Math.random() * 9) + 2;
                currentResult = a * b;
            } else if (type === '-') {
                currentResult = Math.floor(Math.random() * 20) + 1;
                b = Math.floor(Math.random() * 20) + 1;
                a = currentResult + b; // Ensure a > b
            } else {
                a = Math.floor(Math.random() * 50) + 1;
                b = Math.floor(Math.random() * 50) + 1;
                currentResult = a + b;
            }

            problemEl.innerText = `${a} ${type === 'x' ? '×' : type} ${b}`;

            // Generate Answers
            let answers = [currentResult];
            while (answers.length < 4) {
                let offset = Math.floor(Math.random() * 10) + 1;
                if (Math.random() > 0.5) offset = -offset;
                const fake = currentResult + offset;
                if (fake > 0 && !answers.includes(fake)) answers.push(fake);
            }

            // Shuffle
            answers.sort(() => Math.random() - 0.5);

            optionsEl.innerHTML = '';
            answers.forEach(ans => {
                const btn = document.createElement('button');
                btn.className = 'option-btn';
                btn.innerText = ans;
                btn.onclick = () => checkAnswer(btn, ans);
                optionsEl.appendChild(btn);
            });

            // Animate in - removed opacity fade to ensure full visibility
            gsap.from('.option-btn', {
                y: 20, duration: 0.3, stagger: 0.05, ease: 'back.out'
            });
        }

        function checkAnswer(btn, val) {
            if (isProcessing) return;
            isProcessing = true;

            if (val === currentResult) {
                // Correct
                btn.classList.add('correct');
                score += 10;
                scoreEl.innerText = score;
                playTone(660);
                setTimeout(() => playTone(880), 100);

                confetti({
                    particleCount: 50,
                    spread: 60,
                    origin: { y: 0.7 },
                    colors: ['#10b981', '#6366f1']
                });

                setTimeout(generateProblem, 800);
            } else {
                // Wrong
                btn.classList.add('wrong');
                playTone(200, 'square');
                setTimeout(() => {
                    btn.classList.remove('wrong');
                    isProcessing = false;
                }, 500);
            }
        }

        generateProblem();
    