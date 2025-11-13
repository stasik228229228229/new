import styles from './WikiPage.module.css';

// ----> ЗАПОЛНИ ЭТОТ МАССИВ <----
// 1. Убедись, что названия файлов в 'image' совпадают с тем, как ты назвал их в папке public.
// 2. Замени 'Текст для фотографии...' на свои подписи.
const wikiItems = [
  { id: 1, image: '/wiki-1.jpg', caption: 'Палочка строителя, меняет у блоков направление а иногда и состояние' },
  { id: 2, image: '/wiki-2.jpg', caption: '' },
  { id: 3, image: '/wiki-3.jpg', caption: 'Текст для третьей фотографии' },
  { id: 4, image: '/wiki-4.jpg', caption: 'Текст для четвертой фотографии' },
  { id: 5, image: '/wiki-5.jpg', caption: 'Личный тотем Сашочки' },
  { id: 6, image: '/wiki-6.jpg', caption: 'Личный тотем Тараса' },
  { id: 7, image: '/wiki-7.jpg', caption: 'Личный тотем Вадима' },
  { id: 8, image: '/wiki-8.jpg', caption: 'Гвозди' },
  { id: 9, image: '/wiki-9.jpg', caption: 'Чокопай' },
  { id: 10, image: '/wiki-10.jpg', caption: 'Круассан' },
];

export function WikiPage() {
  return (
    <section id="wiki">
      <h2>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>
        Вики сервера
      </h2>
      <div className={styles.gallery}>
        {wikiItems.map(item => (
          <div key={item.id} className={styles.galleryItem}>
            <img src={item.image} alt={item.caption} />
            <div className={styles.galleryCaption}>{item.caption}</div>
          </div>
        ))}
      </div>
    </section>
  );
}