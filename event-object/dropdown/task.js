// находим все dropdown на странице
const dropdowns = document.querySelectorAll('.dropdown');

dropdowns.forEach(dropdown => {
    const value = dropdown.querySelector('.dropdown__value');
    const list = dropdown.querySelector('.dropdown__list');
    const items = dropdown.querySelectorAll('.dropdown__link');

    // Открытие / закрытие списка
    value.addEventListener('click', () => {
        list.classList.toggle('dropdown__list_active');
    });

    // Выбор элемента
    items.forEach(item => {
        item.addEventListener('click', (event) => {
            event.preventDefault(); // запрещаем переход по ссылке

            // меняем текст выбранного значения
            value.textContent = item.textContent;

            // закрываем список
            list.classList.remove('dropdown__list_active');
        });
    });
});
