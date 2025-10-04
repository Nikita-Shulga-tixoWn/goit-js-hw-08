const images = [
    {
        preview:
            'https://cdn.pixabay.com/photo/2019/05/14/16/43/rchids-4202820__480.jpg',
        original:
            'https://cdn.pixabay.com/photo/2019/05/14/16/43/rchids-4202820_1280.jpg',
        description: 'Hokkaido Flower',
    },
    {
        preview:
            'https://cdn.pixabay.com/photo/2019/05/14/22/05/container-4203677__340.jpg',
        original:
            'https://cdn.pixabay.com/photo/2019/05/14/22/05/container-4203677_1280.jpg',
        description: 'Container Haulage Freight',
    },
    {
        preview:
            'https://cdn.pixabay.com/photo/2019/05/16/09/47/beach-4206785__340.jpg',
        original:
            'https://cdn.pixabay.com/photo/2019/05/16/09/47/beach-4206785_1280.jpg',
        description: 'Aerial Beach View',
    },
    {
        preview:
            'https://cdn.pixabay.com/photo/2016/11/18/16/19/flowers-1835619__340.jpg',
        original:
            'https://cdn.pixabay.com/photo/2016/11/18/16/19/flowers-1835619_1280.jpg',
        description: 'Flower Blooms',
    },
    {
        preview:
            'https://cdn.pixabay.com/photo/2018/09/13/10/36/mountains-3674334__340.jpg',
        original:
            'https://cdn.pixabay.com/photo/2018/09/13/10/36/mountains-3674334_1280.jpg',
        description: 'Alpine Mountains',
    },
    {
        preview:
            'https://cdn.pixabay.com/photo/2019/05/16/23/04/landscape-4208571__340.jpg',
        original:
            'https://cdn.pixabay.com/photo/2019/05/16/23/04/landscape-4208571_1280.jpg',
        description: 'Mountain Lake Sailing',
    },
    {
        preview:
            'https://cdn.pixabay.com/photo/2019/05/17/09/27/the-alps-4209272__340.jpg',
        original:
            'https://cdn.pixabay.com/photo/2019/05/17/09/27/the-alps-4209272_1280.jpg',
        description: 'Alpine Spring Meadows',
    },
    {
        preview:
            'https://cdn.pixabay.com/photo/2019/05/16/21/10/landscape-4208255__340.jpg',
        original:
            'https://cdn.pixabay.com/photo/2019/05/16/21/10/landscape-4208255_1280.jpg',
        description: 'Nature Landscape',
    },
    {
        preview:
            'https://cdn.pixabay.com/photo/2019/05/17/04/35/lighthouse-4208843__340.jpg',
        original:
            'https://cdn.pixabay.com/photo/2019/05/17/04/35/lighthouse-4208843_1280.jpg',
        description: 'Lighthouse Coast Sea',
    },
];


const galleryEl = document.querySelector('.gallery');

// 2) Розмітка: створюємо <li> з <a><img> для кожного об'єкта (через createElement)
const galleryItems = images.map(({ preview, original, description }) => {
    const li = document.createElement('li');
    li.classList.add('gallery-item');

    const link = document.createElement('a');
    link.classList.add('gallery-link');
    // href = original — але ми заборонимо перехід (preventDefault) при кліку
    link.href = original;

    const img = document.createElement('img');
    img.classList.add('gallery-image');
    img.src = preview;                  // маленьке зображення
    img.alt = description;              // опис
    img.dataset.source = original;      // велике зображення в data-source

    // збираємо
    link.append(img);
    li.append(link);
    return li;
});

// 3) Додаємо всі елементи в DOM за одну операцію
galleryEl.append(...galleryItems);

// 4) Делегування: слухаємо клік по контейнеру
galleryEl.addEventListener('click', onGalleryClick);

// Змінна для збереження поточної модалки (щоб закривати її з інших місць)
let instance = null;

function onGalleryClick(event) {
    // 4.1 Забороняємо стандартну поведінку посилання (щоб не перезавантажувати/не завантажувати картинку)
    event.preventDefault();

    // 4.2 Визначаємо ціль кліку
    const target = event.target;

    // Переконуємося, що клік по зображенню (IMG.gallery-image)
    if (target.nodeName !== 'IMG' || !target.classList.contains('gallery-image')) {
        return; // якщо клік не по нашому <img>, нічого не робимо
    }

    // 4.3 Беремо посилання на велике зображення і опис
    const largeImageSrc = target.dataset.source;
    const description = target.alt || '';

    // 4.4 Формуємо розмітку модалки (вставляємо в basicLightbox)
    const modalMarkup = `<img src="${largeImageSrc}" alt="${description}">`;

    // 4.5 Ініціалізуємо модальне вікно бібліотеки basicLightbox
    instance = basicLightbox.create(modalMarkup, {
        onShow: (inst) => {
            // коли модалка показується — додаємо слухач клавіші Esc
            window.addEventListener('keydown', onEscClose);
        },
        onClose: (inst) => {
            // при закритті — прибираємо слухач
            window.removeEventListener('keydown', onEscClose);
        },
    });

    instance.show();
}

// 5) Закриття модалки по клавіші Escape
function onEscClose(event) {
    if (event.code === 'Escape' && instance) {
        instance.close();
    }
}