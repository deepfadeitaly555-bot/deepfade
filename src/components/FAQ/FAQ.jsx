import React from 'react';
import styles from './FAQ.module.scss';

const data = [
    {
        id: 1,
        question: 'Question 1',
        answer: 'Answer 1'
    },
    {
        id: 2,
        question: 'Question 2',
        answer: 'Answer 2'
    },
    {
        id: 3,
        question: 'Question 3',
        answer: 'Answer 3'
    }
]

const FAQ = () => {
    return (
        <div className={styles.faq}>
            <h1 className={styles.faq_title}>FAQ</h1>
            <div className={styles.faq_content}>
                {data.map((item) => (
                    <div className={styles.faq_item} key={item.id}>
                        <h3 className={styles.faq_item_question}>{item.question}</h3>
                        <p className={styles.faq_item_answer}>{item.answer}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};
export default FAQ;