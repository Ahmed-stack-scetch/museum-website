document.addEventListener('DOMContentLoaded', function() {

    // ==================================================
    // 1. UNIVERSAL NAVIGATION TOGGLE LOGIC
    // ==================================================
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }

    // ==================================================
    // 2. PASSWORD TOGGLE LOGIC (Login/Sign Up)
    // ==================================================
    const toggleButtons = document.querySelectorAll('.toggle-password');

    toggleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            const passwordInput = document.getElementById(targetId);

            if (passwordInput) {
                // Toggle the type attribute between 'password' and 'text'
                const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
                passwordInput.setAttribute('type', type);

                // Change the icon between open/closed eye
                if (type === 'text') {
                    // This is the Font Awesome Eye-slash icon equivalent if you switch to that library
                    this.innerHTML = '&#128065;'; // Open eye symbol
                } else {
                    this.innerHTML = '&#x1F441;'; // Closed eye symbol
                }
            }
        });
    });


    // ==================================================
    // 3. TICKET BOOKING CALCULATION LOGIC (Booking Page)
    // ==================================================

    const summaryItemsContainer = document.getElementById('summary-items');
    const subtotalAmountSpan = document.getElementById('subtotal-amount');
    const grandTotalAmountSpan = document.getElementById('grand-total-amount');
    const ticketForm = document.getElementById('ticket-booking-form');
    
    // Fee Calculation: 8% tax/fee, based on design example ($25 subtotal -> $27 total)
    const fixedFeePercentage = 0.08; 

    function updateOrderSummary() {
        if (!ticketForm) return; // Only run if we are on the booking page

        let subtotal = 0;
        
        // Clear previous summary items
        summaryItemsContainer.innerHTML = '';

        const ticketInputs = ticketForm.querySelectorAll('input[type="number"]');
        
        ticketInputs.forEach(input => {
            const quantity = parseInt(input.value) || 0;
            const price = parseFloat(input.getAttribute('data-price')) || 0;
            const ticketType = input.name;
            const itemTotal = quantity * price;

            if (quantity > 0) {
                subtotal += itemTotal;

                // Create the summary item for the right panel
                const summaryItem = document.createElement('div');
                summaryItem.classList.add('summary-item');
                summaryItem.innerHTML = `
                    <span>${ticketType.charAt(0).toUpperCase() + ticketType.slice(1)} (${quantity})</span>
                    <span class="item-amount">$${itemTotal.toFixed(2)}</span>
                `;
                summaryItemsContainer.appendChild(summaryItem);
            }
        });

        // Calculate Grand Total
        const totalFee = subtotal * fixedFeePercentage;
        const grandTotal = subtotal + totalFee;
        
        // Update the display spans
        subtotalAmountSpan.textContent = `$${subtotal.toFixed(2)}`;
        grandTotalAmountSpan.textContent = `$${grandTotal.toFixed(2)}`;
    }

    // --- Quantity Control Logic ---
    const quantityControls = document.querySelectorAll('.qty-btn');

    quantityControls.forEach(button => {
        button.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            const inputField = document.getElementById(`${targetId}-qty`);
            let currentValue = parseInt(inputField.value);

            if (this.classList.contains('plus-btn')) {
                currentValue += 1;
            } else if (this.classList.contains('minus-btn') && currentValue > 0) {
                currentValue -= 1;
            }

            inputField.value = currentValue;
            
            // Enable/Disable minus button
            const minusBtn = inputField.previousElementSibling;
            if (currentValue === 0) {
                minusBtn.setAttribute('disabled', true);
            } else {
                minusBtn.removeAttribute('disabled');
            }

            updateOrderSummary(); // Recalculate summary on change
        });
    });

    // Run the calculation once on page load (if on the booking page)
    if (ticketForm) {
        updateOrderSummary();
    }
});
// ==================================================
// 4. EXHIBITS PAGE TABS LOGIC
// ==================================================
const tabButtons = document.querySelectorAll('.tab-button');
const tabPanes = document.querySelectorAll('.tab-pane');

tabButtons.forEach(button => {
    button.addEventListener('click', function() {
        // Remove 'active' class from all buttons and panes
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabPanes.forEach(pane => pane.classList.remove('active'));

        // Add 'active' class to the clicked button
        this.classList.add('active');

        // Find the corresponding tab pane and activate it
        const targetTab = this.getAttribute('data-tab');
        const targetPane = document.getElementById(targetTab);
        
        if (targetPane) {
            targetPane.classList.add('active');
        }
    });
});