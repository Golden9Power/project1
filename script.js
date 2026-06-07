const button = document.getElementById('action-btn');

button.addEventListener('click', () => {
    alert('خوش آمدید! این یک دمو برای جلب اعتماد کارفرماست.');
    button.style.backgroundColor = '#ec4899';
    button.innerText = 'درخواست ثبت شد';
});
