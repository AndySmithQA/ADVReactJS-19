import { Link } from 'react-router-dom'
import { use } from 'react'

export default function Tickets() {
    // React 19: use() hook to unwrap promises from loaders
    const tickets = use(ticketsLoader())
    return (
        <div className="tickets">
            {tickets.map(ticket => (
               <Link to={ticket.id.toString()} key={ticket.id}>
                    <p>{ticket.title}</p>
                    <p>From {ticket.user}</p>
               </Link> 
            ))}
        </div>
    )
}

//loader

export const ticketsLoader = async () => {
    const res = await fetch('http://localhost:4000/tickets')

    return res.json()
}
