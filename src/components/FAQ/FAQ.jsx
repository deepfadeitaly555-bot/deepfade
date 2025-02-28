import React, { useState } from 'react';
import styles from './FAQ.module.scss';
import { useTranslation } from 'react-i18next';



const FAQ = () => {
    const [t, i18n] = useTranslation();
    const [activeId, setActiveId] = useState(null);
    const data = [
        {
            id: 1,
            question: t("faq_question_1"),
            answer: t("faq_answer_1")
        },
        {
            id: 2,
            question: t("faq_question_2"),
            answer: t("faq_answer_2")
        },
        {
            id: 3,
            question: t("faq_question_3"),
            answer: t("faq_answer_3")
        },
        {
            id: 4,
            question: t("faq_question_4"),
            answer: t("faq_answer_4")
        },
        {
            id: 5,
            question: t("faq_question_5"),
            answer: t("faq_answer_5")
        },
        {
            id: 6,
            question: t("faq_question_6"),
            answer: t("faq_answer_6")
        }
    ];

    const toggleAccordion = (id) => {
        setActiveId(activeId === id ? null : id);
    };

    return (
        <div className={styles.faq}>
            <h1 className={styles.faq_title}>
                <span>{t("faq_title")}</span>
            </h1>
            <div className={styles.faq_content}>
                {data.map((item) => (
                    <div className={styles.faq_item} key={item.id}>
                        <h3 
                            className={styles.faq_item_question} 
                            id={`question-${item.id}`}
                            onClick={() => toggleAccordion(item.id)}
                            aria-expanded={activeId === item.id}
                            aria-controls={`answer-${item.id}`}
                        >
                            {item.question}
                        </h3>
                        <p 
                            id={`answer-${item.id}`}
                            className={`${styles.faq_item_answer} ${activeId === item.id ? styles.active : ''}`}
                            aria-hidden={activeId !== item.id}
                        >
                            {item.answer}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FAQ;