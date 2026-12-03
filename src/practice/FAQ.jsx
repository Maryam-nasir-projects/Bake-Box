
import { useState } from "react";

const faqs = [
  {
    id: 1,
    question: "What are your best-selling products?",
    answer: "Our brownies and cupcakes are customer favourites."
  },
  {
    id: 2,
    question: "Do you offer home delivery?",
    answer: "Yes, we offer home delivery for our customers."
  },
  {
    id: 3,
    question: "Can I place a custom cake order?",
    answer: "Yes, you can place custom cake orders."
  },
  {
    id: 4,
    question: "What payment methods do you accept?",
    answer: "We accept cash and online payments."
  }
];

function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={open ? "card open" : "card"}>

      <button onClick={() => setOpen(!open)}>
        {open ? "-" : "+"} {question}
      </button>

      {open && <p>{answer}</p>}

    </div>
  );
}

function FAQ() {
  return (
    <div>
      <h1>Frequently Asked Questions</h1>

      {faqs.map((faq) => (
        <FAQItem
          key={faq.id}
          question={faq.question}
          answer={faq.answer}
        />
      ))}
    </div>
  );
}

export default FAQ;
