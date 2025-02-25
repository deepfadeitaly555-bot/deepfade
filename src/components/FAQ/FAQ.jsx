import React from 'react';
import styles from './FAQ.module.scss';

const FAQ = () => {
    return (
        <div className={styles.faq}>
            <h1>FAQ</h1>
            <div className={styles.faqContent}>
                <div className={styles.faqItem}>
                    <h3>Question 1</h3>
                    <p>Answer 1</p>
                </div>
                <div className={styles.faqItem}>
                    <h3>Question 2</h3>
                    <p>Answer 2</p>
                </div>
                <div className={styles.faqItem}>
                    <h3>Question 3</h3>
                    <p>Answer 3</p>
                </div>
                <div className={styles.faqItem}>
                    <h3>Question 4</h3>
                    <p>Answer 4</p>
                </div>
            </div>
        </div>
    );
};
export default FAQ;