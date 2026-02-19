// 1. Select all the elements we need
const form = document.getElementById('survey-form');
const steps = Array.from(document.querySelectorAll('.form-step'));
const nextBtn = document.getElementById('next-btn');
const prevBtn = document.getElementById('prev-btn');
const progressBar = document.getElementById('progress-bar');

let currentStep = 0;

// 2. Function to update the UI based on the current step
function updateForm() {
    // Hide all steps, then show only the current one
    steps.forEach((step, index) => {
        step.classList.toggle('hidden', index !== currentStep);
    });

    // Update Progress Bar (Steps are 0-indexed, so we add 1)
    const progressPercent = ((currentStep + 1) / steps.length) * 100;
    progressBar.style.width = progressPercent + '%';

    // Toggle Navigation Buttons
    prevBtn.classList.toggle('hidden', currentStep === 0);
    
    if (currentStep === steps.length - 1) {
        nextBtn.classList.add('hidden');
    } else {
        nextBtn.classList.remove('hidden');
    }
}

// 3. Next Button Logic
nextBtn.addEventListener('click', () => {
    // Basic validation: Check if current step's required fields are filled
    const inputs = steps[currentStep].querySelectorAll('input[required], select[required]');
    const isValid = Array.from(inputs).every(input => input.reportValidity());

    if (isValid && currentStep < steps.length - 1) {
        currentStep++;
        updateForm();
    }
});

// 4. Previous Button Logic
prevBtn.addEventListener('click', () => {
    if (currentStep > 0) {
        currentStep--;
        updateForm();
    }
});

// 5. Final Submission
form.addEventListener('submit', (e) => {
    e.preventDefault(); // Stop the page from refreshing

    // Extract all data using FormData API
    const formData = new FormData(form);
    const results = Object.fromEntries(formData.entries());

    console.log('Survey Submitted Successfully:', results);

    // Show a Success Message
    form.innerHTML = `
        <div style="text-align: center; padding: 20px;">
            <h2 style="color: #22c55e;">✔ Feedback Received!</h2>
            <p>Thank you for helping us build a better engineering culture.</p>
        </div>
    `;
});