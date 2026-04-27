import ExperienceCard from "../components/ExperienceCard";

export default function Experience() {
    const experiences = [
        {
            title: "TEDx Logistics Director",
            description: "Organized logistics for Rutgers' annual TEDx event, coordinating speakers, volunteers, and operations.",
        },
        {
            title: "Data Structures Learning Assistant",
            description: "Taught students core CS concepts like stacks, queues, linked lists, and memory representation.",
        },
        {
            title: "Women in Computer Science Advocate",
            description: "Led initiatives to improve inclusion and retention of women in CS programs.",
        },
    ];

    return (
        <div style={styles.container}>
            <h1>Experience</h1>

            <div style={styles.grid}>
                {experiences.map((item, index) => (
                    <ExperienceCard key={index} title={item.title} description={item.description} />
                ))}
            </div>
        </div>
    );
} 

const styles = {
  container: {
    maxWidth: "1000px",
    margin: "0 auto",
    padding: "20px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "20px",
    marginTop: "20px",
  },
};