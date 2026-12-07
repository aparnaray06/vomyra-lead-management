import { useState } from "react";
import leadsData from "./data/leads.json";
import LeadCard from "./Components/LeadCard";
import "./App.css";

export default function App(){
  const [leads, setLeads] = useState(leadsData);
  function handleOptOut(id){
    const updateLeads = leads.map((lead)=>{
      if(lead.id === id){
        return{
          ...lead,
          optOut: true
        };
      }
      return lead;
    });
    setLeads(updateLeads);
  }

  return(
    <div className="app">
      <header>
        <h1>Vomyra Lead Management</h1>
        <p>Manage leads and track their status</p>
      </header>

      <div className="summary">
        <div className="summary-card">
          <h3>Total Leads</h3>
          <h2>{leads.length}</h2>
        </div>

        <div className="summary-card">
          <h3>Active Leads</h3>
          <h2>{leads.filter((lead)=> !lead.optOut).length}</h2>
        </div>

        <div className="summary-card">
          <h3>Opted Out</h3>
          <h2>{leads.filter((lead)=>lead.optOut).length}</h2>
        </div>
      </div>

      <h2 className="section-title">All Leads</h2>
      <div className="lead-list">
        {leads.map((lead)=>(
          <LeadCard 
          key={lead.id}
          lead={lead}
          onOptOut={handleOptOut}/>
        ))}
      </div>
    </div>
  )
}