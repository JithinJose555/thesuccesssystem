document.addEventListener('DOMContentLoaded', () => {
    // Reveal Observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -100px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Elements to reveal
    const reveals = document.querySelectorAll('.animate-up, .animate-reveal');
    reveals.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(40px)';
        el.style.transition = 'all 1s cubic-bezier(0.165, 0.84, 0.44, 1)';
        observer.observe(el);
    });

    // Special case for reveal class
    const observerReveal = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    reveals.forEach(el => observerReveal.observe(el));

    // Counter Animation for Reviews
    const reviewCounter = document.querySelector('.rating-huge');
    if (reviewCounter) {
        let count = 0;
        const target = 4.88;
        const updateCounter = () => {
             if (count < target) {
                count += 0.05;
                reviewCounter.innerHTML = `${count.toFixed(2)}<span>/5.0</span>`;
                setTimeout(updateCounter, 20);
            } else {
                reviewCounter.innerHTML = `4.88<span>/5.0</span>`;
            }
        };
        
        // Only start counter when in view
        const counterObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                updateCounter();
                counterObserver.unobserve(entries[0].target);
            }
        }, { threshold: 1 });
        counterObserver.observe(reviewCounter);
    }

    // Dynamic "Just Joined" mockup (optional enhancement)
    const showNotification = () => {
        const names = ["Marcus from Zurich", "Sofia from London", "Chen from Singapore", "Aiden from NYC"];
        const programs = ["AI + Automation", "IELTS Surgical Logic", "High-Performance Psychology"];
        
        const notification = document.createElement('div');
        notification.className = 'join-notification';
        notification.innerHTML = `
            <div class="notif-content">
                <strong>${names[Math.floor(Math.random() * names.length)]}</strong>
                <span>just enrolled in ${programs[Math.floor(Math.random() * programs.length)]}</span>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Add styling for notification directly or in CSS
        const style = document.createElement('style');
        style.textContent = `
            .join-notification {
                position: fixed;
                bottom: 40px;
                left: 40px;
                background: white;
                padding: 20px;
                border-radius: 20px;
                box-shadow: 0 10px 30px rgba(0,0,0,0.1);
                z-index: 1001;
                animation: slideUp 0.5s ease-out, fadeOut 0.5s 4s forwards;
                border: 1px solid rgba(0,0,0,0.1);
                display: flex;
                align-items: center;
                gap: 15px;
            }
            .notif-content { font-size: 14px; }
            .notif-content strong { display: block; margin-bottom: 4px; }
            @keyframes slideUp { from { transform: translateY(150%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
            @keyframes fadeOut { from { opacity: 1; } to { opacity: 0; transform: translateY(10px); pointer-events: none; } }
        `;
        document.head.appendChild(style);
        
        setTimeout(() => notification.remove(), 5000);
    };

    // Random notifications every 8 seconds
    setInterval(() => {
        showNotification();
    }, 8000);

    // Program Curriculums
    const curriculums = {
        psychology: {
            title: "Psychology + Lead Mastery",
            items: [
                "Identity Transformation",
                "The Psychology of Influence",
                "Verbal Mastery: Words That Land",
                "Voice Power: Speak with Authority",
                "The Success Mindset",
                "Persuasion Architecture",
                "Reading People",
                "Handling Conflict Without Breaking"
            ]
        },
        ai: {
            title: "AI + Automation",
            items: [
                "AI Tools for Communication",
                "Automation Systems",
                "Prompt Engineering Mastery",
                "AI for Content Creation",
                "Automation for Sales",
                "AI for Language Learning",
                "Tech Systems That Scale",
                "Future-Proofing Your Career"
            ]
        },
        ielts: {
            title: "IELTS + Exam Prep",
            items: [
                "IELTS Speaking: Fluency + Confidence",
                "IELTS Writing: Structure That Scores",
                "IELTS Listening: Pattern Recognition",
                "IELTS Reading: Speed + Accuracy",
                "Immigration Success System",
                "Mock Tests + Group Feedback",
                "Time Management for IELTS",
                "The Psychology of Test Success"
            ]
        }
    };

    window.showProgramDetail = (type) => {
        const data = curriculums[type];
        const drawer = document.getElementById('program-drawer');
        const content = document.getElementById('drawer-data');
        
        // Populate the drawer with the Syllabus Header and FULL LIST
        content.innerHTML = `
            <div class="drawer-header animate-up">
                <span class="label">Course Curriculum</span>
                <h2>${data.title}</h2>
                <p>Designed for Julian Jude's elite students. 2026 Academic Syllabus.</p>
            </div>
            
            <div class="syllabus-container">
                <h4 class="curriculum-sub-label">What you will master:</h4>
                <ul class="drawer-list">
                    ${data.items.map((item, index) => `
                        <li class="curriculum-item" style="animation-delay: ${index * 0.1}s">
                            <span class="check">✓</span> ${item}
                        </li>
                    `).join('')}
                </ul>
            </div>
            <div class="risk-guarantee">
                <p><strong>The Sovereign Guarantee:</strong> All programs come with a 30-day logical transformation guarantee. If you don't see results, we don't keep your money.</p>
            </div>
        `;
        
        drawer.classList.add('active');
        document.body.style.overflow = 'hidden'; 
    };

    window.closeDrawer = () => {
        document.getElementById('program-drawer').classList.remove('active');
        document.body.style.overflow = 'auto';
    };

    window.closeDrawerOutside = (e) => {
        if (e.target.classList.contains('drawer-overlay')) {
            closeDrawer();
        }
    };

    // Review Ticker Cloning
    const track = document.querySelector('.reviews-track');
    if (track) {
        const reviews = [
            { author: "Michael R.", body: "The Verbal Mastery module changed how I negotiate. Closed a $50k deal last week." },
            { author: "Elena S.", body: "IELTS Band 8.5 on my first try. Julian's logical structure is a cheat code for the exam." },
            { author: "David T.", body: "Built an AI sales agent in 2 days. My business is finally automated and scaling." },
            { author: "Lin W.", body: "I was stuck at Band 6.0 for years. After 2 weeks with the Sovereign Fix, I'm at 7.5. Unbelievable." },
            { author: "Ahmed K.", body: "The best investment I've ever made. The psychology of influence is worth 100x the price." },
            { author: "Sarah P.", body: "Finally an AI system that actually makes sense. My agency is now 90% automated." },
            { author: "James L.", body: "The authority Julian projects is contagious. My confidence has skyrocketed." },
            { author: "Maria G.", body: "I was skeptical, but the results speak for themselves. 8.5 in all bands." }
        ];

        const html = reviews.map(r => `
            <div class="review-card">
                <div class="review-header">
                    <span class="stars-gold">★★★★★</span>
                    <span class="review-tag">Verified</span>
                </div>
                <p class="review-body">"${r.body}"</p>
                <div class="review-author">— ${r.author}</div>
            </div>
        `).join('');

        track.innerHTML = html + html; // Clone for seamless scroll
    }
});
