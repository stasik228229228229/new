import styles from './RulesPage.module.css';

const rules = [
  { id: 1, title: 'Слово админа — закон.', text: 'Не оспаривайте действия администрации. Баны и муты выдаются по веским причинам и не обсуждаются.', type: 'normal' },
  { id: 2, title: 'Запрещено', text: 'использовать читы, скрипты и любое ПО для получения нечестного преимущества.', type: 'forbidden' },
  { id: 3, title: 'Запрещено', text: 'создавать лагомашины и любым способом вредить работе сервера.', type: 'forbidden' },
  { id: 4, title: 'Запрещено', text: 'флудить, спамить и рекламировать сторонние проекты в чате.', type: 'forbidden' },
  { id: 5, title: 'Запрещено', text: 'блокировать порталы в Край или строить ловушки для игроков.', type: 'forbidden' },
  { id: 6, title: 'Запрещены', text: 'любые оскорбления, разжигание ненависти и обсуждение политики.', type: 'forbidden' },
  { id: 7, title: 'События, несущие риск для построек или прогресса игрока,', text: 'должны быть заранее с ним согласованы. Игрок должен быть уведомлен и дать свое согласие на участие.', type: 'normal' },
];

export function RulesPage() {
  return (
    <section id="rules">
      <h2>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
        Основные правила
      </h2>
      <div className={styles.rulesGrid}>
        {rules.map(rule => (
          <div 
            key={rule.id} 
            className={`${styles.ruleCard} ${rule.type === 'forbidden' ? styles.forbidden : ''}`}
          >
            <p><strong>{rule.title}</strong> {rule.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}