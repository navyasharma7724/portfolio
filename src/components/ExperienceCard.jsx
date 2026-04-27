export default function ExperienceCard({ title, description }) {
    return (
        <div style={styles.card}>
            <h2>{title}</h2>
            <p>{description}</p>
        </div>
    );
}

const styles = {
    card: {
        padding: '20px',
        border: '1px solid #ddd',
        borderRadius: '10px',
        backgroundColor: 'white',
        transition: "0.2s",
        boxShadow: "0 2px 5px rgba(0,0,0,0.08)",
    },
};