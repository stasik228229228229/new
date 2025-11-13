import { useState } from 'react';
import styles from './GuidesPage.module.css';

const guidesData = [
  {
    id: 1,
    title: 'Гайд на Litematica',
    content: (
      <ol className={styles.guideSteps}>
        <li>Скачайте саму Litematica с сайта <a href="https://www.curseforge.com/minecraft/mc-mods/litematica" target="_blank" rel="noopener noreferrer">Minecraft Inside</a>.</li>
        <li>Откройте файлы вашего лаунчера (TLauncher/Legacy) и найдите там папку <code className={styles.code}>mods</code>.</li>
        <li>Закиньте в неё скачанный файл мода.</li>
        <li>Запустите Minecraft и зайдите на сервер.</li>
        <li>В файлах игры у вас появится папка <code className={styles.code}>schematics</code>, в которую вы можете закидывать скачанные схемы.</li>
      </ol>
    )
  },
  {
    id: 2,
    title: 'Гайд на нашу сборку модов',
    content: (
      <ol className={styles.guideSteps}>
        <li>Откройте файлы вашего лаунчера и найдите папку <code className={styles.code}>mods</code>.</li>
        <li>Скопируйте все моды из скачанного архива с нашей сборкой.</li>
        <li>Вставьте скопированные файлы в папку <code className={styles.code}>mods</code>.</li>
        <li>Зайдите в мир и настройте моды:</li>
        <li>Нажмите <code className={styles.code}>v</code>, чтобы настроить голосовой чат (VoiceMod).</li>
        <li>Нажмите <code className={styles.code}>m</code>, чтобы открыть настройки мини-карты.</li>
      </ol>
    )
  },
];

export function GuidesPage() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="guides">
      <h2>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>
        Гайды и руководства
      </h2>
      <div className={styles.accordion}>
        {guidesData.map((guide, index) => (
          <div 
            key={guide.id} 
            className={`${styles.guideItem} ${activeIndex === index ? styles.active : ''}`}
          >
            <button className={styles.guideTitle} onClick={() => handleToggle(index)}>
              {guide.title}
            </button>
            <div 
              className={styles.guideContent}
              style={{ maxHeight: activeIndex === index ? '500px' : '0' }}
            >
              {guide.content}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}