export default function LeadCard({lead, onOptOut}){
    return(
        <div className="lead-card">
            <div className="lead-header">
                <div>
                    <h2>{lead.name}</h2>
                    <p>{lead.email}</p>
                </div>
                <span className={`status ${lead.optOut ? "blocked" : "active"}`}>{lead.optOut ? "Opted Out" : "Active"}</span>
            </div>

            <div className="lead-details">
                <p><strong>Source:</strong>{lead.source}</p>

                <p>
                    <strong>Approval:</strong>{lead.approvalStatus}
                </p>

                <p>
                    <strong>Last OutCome:</strong>{lead.lastOutcome}
                </p>

                <p>
                    <strong >Next Action:</strong>{" "}
                    {lead.optOut ? "Contact Blocked" : lead.nextAction}
                </p>
            </div>
            {lead.optOut ? (
                <p className="blocked-message">
                    Contact is blocked. This lead has opted out.
                </p>
            ):(
                <button onClick={()=> onOptOut(lead.id)}>Mark as Opted Out</button>
            )}
        </div>
    )
}