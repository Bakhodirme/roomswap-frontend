import { useParams } from 'react-router-dom'
import '../styles/pages.css'

function RoomDetails() {
  const { id } = useParams()

  return (
    <section className="page">
      <h1>Room Details</h1>
      <p>Room details page placeholder for room id: {id}</p>
    </section>
  )
}

export default RoomDetails
