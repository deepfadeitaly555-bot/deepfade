import React, { useState } from 'react';
import styles from './FAQ.module.scss';

const data = [
    {
        id: 1,
        question: 'What are your opening hours?',
        answer: 'We are open from 9:00 AM to 7:00 PM, Monday through Saturday. We are closed on Sundays and public holidays.'
    },
    {
        id: 2,
        question: 'Do I need to book an appointment?',
        answer: 'Walk-ins are welcome, but we recommend booking an appointment to ensure availability and avoid waiting times. You can book online or call us directly.'
    },
    {
        id: 3,
        question: 'What services do you offer?',
        answer: 'We offer a variety of services including haircuts, beard trims, shaves, hair styling, and grooming products. Check out our services page for more details.'
    },
    {
        id: 4,
        question: 'How much does a haircut cost?',
        answer: 'Our standard haircut starts at $30. Prices may vary depending on the stylist and additional services requested.'
    },
    {
        id: 5,
        question: 'Do you offer grooming products?',
        answer: 'Yes, we have a selection of high-quality grooming products such as hair wax, beard oil, shaving cream, and more. Ask our staff for recommendations!'
    },
    {
        id: 6,
        question: 'Can I bring my child for a haircut?',
        answer: 'Absolutely! We welcome clients of all ages and offer special pricing for children’s haircuts.'
    }
];

const FAQ = () => {
    const [activeId, setActiveId] = useState(null);

    const toggleAccordion = (id) => {
        setActiveId(activeId === id ? null : id);
    };

    return (
        <div className={styles.faq}>
            <h1 className={styles.faq_title}>
                <span>FAQ</span>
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