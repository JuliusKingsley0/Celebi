import { useParams } from "react-router-dom";

export default function Details() {
  const { type, id } = useParams();

  return (
    <div className="page">
      <h1>Details</h1>

      <p>Type: {type}</p>
      <p>ID: {id}</p>
    </div>
  );
}