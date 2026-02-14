export default function Person({ person }) {
  return (
    <li key="the person id" className="cards-grid">
      
        <div className="card">
          <img src={person.image.src} alt={person.image.alt} />
          <div className="item">
            <h2>{person.firstname}</h2>
            <p><strong>{person.class}</strong></p>
            <i><strong>{person.activities}</strong></i>
          </div>
        </div>
    </li>
  );
}
