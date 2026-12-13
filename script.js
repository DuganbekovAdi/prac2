const form = document.getElementById('ticket-form');
const receipt = document.getElementById('receipt');

form.addEventListener('submit', function (event) {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const type = document.getElementById('type').value;
    const quantity = Number(document.getElementById('quantity').value);

    receipt.hidden = false;
    receipt.classList.add('error');

    if (name === '') {
        receipt.textContent = 'Ошибка: введите имя зрителя.';
        return;
    }

    if (!Number.isInteger(quantity) || quantity <= 0) {
        receipt.textContent = 'Ошибка: количество билетов должно быть больше нуля и целым числом.';
        return;
    }

    const price = type === 'vip' ? 3000 : 1500;
    const total = price * quantity;

    receipt.classList.remove('error');
    receipt.textContent = `Билеты оформлены на: ${name}. К оплате: ${total} тг.`;
});
