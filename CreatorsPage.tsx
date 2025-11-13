import styles from './CreatorsPage.module.css';

const creatorsData = {
  admins: [
    { id: 1, name: 'Garry', handle: '@garryfriskov' },
    { id: 2, name: 'Frog', handle: '@Ggdevbv' },
  ],
  builders: [
    'Наильёныш', 'Зевабрик', 'Гнидкинс', 'Toad', 'Frog', 'Garry', 'Тарканище', 'Мищ'
  ],
};

export function CreatorsPage() {
  return (
    <section id="creators">
      <h2>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
        Создатели сервера
      </h2>

      <div className={styles.creatorsSection}>
        <h3>Администрация</h3>
        <div className={styles.adminList}>
          {creatorsData.admins.map(admin => (
            <div key={admin.id} className={styles.creatorItem}>
              <strong>{admin.name}</strong> — {admin.handle}
            </div>
          ))}
        </div>
      </div>

      <div className={styles.creatorsSection}>
        <h3>Строители спавна</h3>
        <div className={styles.builderList}>
          {creatorsData.builders.map(builder => (
            <div key={builder} className={styles.builderItem}>
              {builder}
            </div>
          ))}
        </div>
      </div>

      <div className={styles.infoCard}>
        <h3>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>
          Важные постройки
        </h3>
        <p>Пока что таких нету, но всегда можно быть первым!</p>
      </div>
    </section>
  );
}