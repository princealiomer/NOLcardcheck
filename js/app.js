document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('form');
    const input = document.getElementById('nol-id');
    const submitBtn = form.querySelector('button');
    const resultSection = document.getElementById('result-section');
    const balanceDisplay = document.getElementById('balance-display');
    const pendingDisplay = document.getElementById('pending-display');
    const expiryDisplay = document.getElementById('expiry-display');
    const cardIdDisplay = document.getElementById('card-id-display');
    const errorContainer = document.getElementById('error-container');
    const errorMessage = document.getElementById('error-message');

    // Helper to format currency
    const formatCurrency = (val) => `AED ${parseFloat(val).toFixed(2)}`;

    // Helper to show error
    const showError = (msg) => {
        errorContainer.classList.remove('hidden');
        errorMessage.textContent = msg;
        resultSection.classList.add('hidden');
    };

    // Helper to clear error
    const clearError = () => {
        errorContainer.classList.add('hidden');
        errorMessage.textContent = '';
    };

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const nolId = input.value.trim();

        if (!nolId) {
            showError('Please enter a NOL Tag ID');
            return;
        }

        // UI Loading State
        const originalBtnContent = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
            <span class="material-icons-round animate-spin mr-2">refresh</span>
            Checking...
        `;
        clearError();
        resultSection.classList.add('hidden');

        try {
            // Call the API
            const response = await fetch(`/api/check-balance?nolId=${encodeURIComponent(nolId)}`);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Failed to fetch balance');
            }

            // Update UI with data
            balanceDisplay.textContent = `AED ${data.balance}`;
            pendingDisplay.textContent = `AED ${data.pending}`;
            expiryDisplay.textContent = data.expiry;
            if (cardIdDisplay) cardIdDisplay.textContent = nolId;

            // Show result
            resultSection.classList.remove('hidden');

            // Scroll to result
            resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        } catch (err) {
            console.error(err);
            showError(err.message);
        } finally {
            // Reset Button
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnContent;
        }
    });

    // Format input (simple spacing)
    input.addEventListener('input', (e) => {
        let val = e.target.value.replace(/\D/g, '');
        if (val.length > 14) val = val.slice(0, 14);
        e.target.value = val.replace(/(\d{4})(?=\d)/g, '$1 ').trim();
    });
});
