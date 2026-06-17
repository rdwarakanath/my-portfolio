export default function TechStamp({ name, dark = false }) {
  return (
    <div className={`tech-stamp ${dark ? 'tech-stamp--dark' : ''}`}>
      [ {name} ]
    </div>
  );
}
