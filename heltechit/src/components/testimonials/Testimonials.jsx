import React from "react"
import "./Testimonials.css"

const testimonials = [
    {
        name: "Babu Da",
        role: "Manager - Hindustan Sweets",
        content:
            "The attention to POS detail and clean architecture is outstanding. It has completely transformed how our team approaches new features.",
        initials: "AR",
        rating: 5,
    },
    {
        name: "Sanjeev Yadav",
        role: "Group CEO",
        content:
            "ERP is built for performance and usability. I love how the dark theme preserves readability while staying visually striking.",
        initials: "SC",
        rating: 5,
    },
    {
        name: "Probir Basak",
        role: "CTO @ Aamar Poribar",
        content:
            "I've worked with many engineers, but the pixel-perfect interfaces delivered here are truly next level. Highly recommended.",
        initials: "MT",
        rating: 5,
    },
    {
        name: "Elena Rodriguez",
        role: "Front End Engineer",
        content:
            "The component-based approach is so intuitive. It's rare to find a design system that feels both robust and flexible.",
        initials: "ER",
        rating: 5,
    },
]

const Testimonials = () => {
    return (
        <section className="testimonials">
            <div className="testimonials-header">
                <h2>Trusted by Industry Leaders</h2>
                <p>
                    See what our clients have to say about their experience working with our team.
                </p>
            </div>

            <div className="testimonials-grid">
                {testimonials.map((item, index) => (
                    <div className="testimonial-card" key={index}>
                        <div className="stars">
                            {[...Array(item.rating)].map((_, i) => (
                                <span key={i}>★</span>
                            ))}
                        </div>

                        <p className="content">"{item.content}"</p>

                        <div className="user">
                            <div className="avatar">{item.initials}</div>
                            <div>
                                <h4>{item.name}</h4>
                                <p>{item.role}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Testimonials
