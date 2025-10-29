<?php
// Simple landing page for Eduflipped (Coming Soon)
// Lightweight PHP includes so we can grow into a framework later.
?>
<?php include __DIR__ . '/includes/header.php'; ?>

<main class="hero">
    <div class="container">
        <div class="badge">EduFlipped</div>
        <h1 class="title">Adaptive, engaging learning — coming soon.</h1>
        <p class="subtitle">We’re building a flipped-classroom platform with smart video segmentation and interactive activities tailored to each learner.</p>

        <div class="cta">
            <a class="button" href="#features">See what's coming</a>
        </div>

        <div class="countdown" id="countdown">Launching Q4 2025</div>
    </div>
</main>

<section id="features" class="section">
    <div class="container">
        <h2>What’s on the way</h2>
        <div class="features">
            <article class="card">
                <h3>Video Personalisation (Adaptive Learning Engine)</h3>
                <ul>
                    <li>CGPA-based video segmentation rules defined by admins.</li>
                    <li>Dynamic player loads the right segment length per student.</li>
                    <li>...and more</li>
                </ul>

            </article>
            <article class="card">
                <h3>Interactive Learning Activities</h3>
                <ul>
                    <li>Embedded quizzes or games after each video segment.</li>
                    <li>Pop‑up checkpoints and reflection questions.</li>
                    <li>Track interactive engagement score.</li>
                </ul>

            </article>
            <article class="card">
                <h3>Admin Control Panel</h3>
                <ul>
                    <li>Manage segmentation rules and course settings.</li>
                    <li>Audit learner progress and engagement metrics.</li>
                    <li>Role‑based access for instructors and admins.</li>
                </ul>

            </article>
        </div>

        <div class="notify">
            <p>Want updates? Drop us a line at <span class="email">hello@eduflipped.com</span></p>
        </div>
    </div>
</section>

<?php include __DIR__ . '/includes/footer.php'; ?>