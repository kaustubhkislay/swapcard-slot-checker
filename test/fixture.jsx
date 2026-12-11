import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { ApolloClient, ApolloProvider, InMemoryCache, HttpLink, gql, useQuery } from "@apollo/client";

// This fixture uses real React and Apollo hooks. These are the two query names,
// variable shapes, and component boundaries used by Swapcard's meeting form.
const list = gql`query MeetSlotsAvailableQuery($eventId: ID!, $peopleIds: [ID!], $exhibitorIds: [ID!]) {
  event: Core_event(_id: $eventId) {
    availableMeetingSlots(peopleIds: $peopleIds, exhibitorIds: $exhibitorIds, cursor: {first: 4}) {
      totalCount nodes { id starts ends }
    }
  }
}`;
const conflicts = gql`query ParticipantAgendaConflictsQuery($input: Core_ParticipantAgendaConflictsInput!) {
  conflictParticipants: Core_participantAgendaConflicts(input: $input) {
    participantId conflicts { ... on Core_Planning { __typename id title } }
  }
}`;
const client = new ApolloClient({ cache: new InMemoryCache(), link: new HttpLink({ uri: "/fixture-query" }) });
function Warning({ slot, participants }) {
  const { data } = useQuery(conflicts, {
    variables: { input: { slotId: slot?.id || "", participantIds: ["self", ...participants.map(p => p.id)] } },
    skip: !slot, fetchPolicy: "cache-and-network"
  });
  return data?.conflictParticipants.some(row => row.conflicts.length) ? <p>Time conflicts</p> : null;
}
function Tile({ time, endTime, onClick }) {
  return <div className="time-slot__Wrapper" onClick={onClick}>{time}–{endTime}</div>;
}
const MeetingContext = React.createContext(null);
function Form({ guest, setGuest }) {
  const [slot, select] = useState(null);
  const [step, setStep] = useState(guest ? null : "PARTICIPANTS");
  const participants = guest ? [{ id: guest }] : [];
  const peopleIds = participants.map(person => person.id);
  const [location, setLocation] = useState("");
  function setSlot(value) {
    select(value);
    setLocation("");
  }
  const { data } = useQuery(list, { variables: { eventId: "event", peopleIds, exhibitorIds: [] }, fetchPolicy: "cache-and-network" });
  return <MeetingContext.Provider value={{ slot, setSlot, peopleIds, exhibitorIds: [], location, setLocation,
    step, participants, setParticipants: selected => setGuest(selected[0].id), resetStep: () => setStep(null) }}>
    {step ? <div className="participants__Wrapper">Select participants</div> : <div className="creation-form__Steps">
    <span id="recipient">{guest}</span>
    <div>{data?.event.availableMeetingSlots.nodes.map(s =>
      <Tile key={s.id} time={s.starts} endTime={s.ends} onClick={() => setSlot(s)} />)}</div>
    <Warning slot={slot} participants={participants} />
    <input aria-label="Message" defaultValue="My unsent draft" />
    <p id="selection">{slot?.id || "No time selected"}</p>
    {slot && <button onClick={() => setLocation("Lobby")}>{location || "Choose Lobby"}</button>}
    <button onClick={() => { window.sent = true; }}>Send meeting request</button>
  </div>}</MeetingContext.Provider>;
}
const TimeZoneContext = React.createContext({ timezone: "America/Los_Angeles" });
const EventContext = React.createContext(null);
function Actions({ open }) {
  return <div className="actions__ButtonsRow"><button className="actions__ActionButton" onClick={open}>Meet</button></div>;
}
function ListActions({ onBookMeeting }) {
  return <button className="content__Button" onClick={onBookMeeting}>Book a meeting</button>;
}
function Cards() {
  return <main style={{ width: 340 }}>{["guest", "next", "unavailable", "self", "distant"].map(id =>
    <article key={id} style={{ position: "relative", marginTop: id === "distant" ? 1600 : 4 }}>
      <a href={"/event/test/person/" + id} style={{display:"block", padding:8}}>
        <div className="list__Content"><strong>{id}</strong></div>
      </a>
    </article>)}</main>;
}
function App() {
  const [open, setOpen] = useState(false);
  const [guest, setGuest] = useState("guest");
  const [timezone, setTimezone] = useState("America/Los_Angeles");
  function changeGuest() {
    if (location.pathname.includes("/person/")) history.pushState(null, "", "/event/test/person/next");
    setGuest("next");
  }
  return <TimeZoneContext.Provider value={{ timezone }}><EventContext.Provider value={{ id: "event", slug: "test", eventPerson: { id: "self" } }}>
    <Actions personId={guest} eventId="event" canMeet={true} open={() => setOpen(true)} />
    <button onClick={() => setOpen(false)}>Close</button>
    <button onClick={() => setTimezone("America/Chicago")}>Change time zone</button>
    <button onClick={changeGuest}>Change attendee</button>
    {location.pathname.endsWith("/cards") && <><ListActions canSendMeetingRequests onBookMeeting={() => {
      setGuest(null); setOpen(true);
    }} /><Cards /></>}
    {open && <section role="dialog"><Form guest={guest} setGuest={setGuest} /></section>}
  </EventContext.Provider></TimeZoneContext.Provider>;
}
createRoot(document.getElementById("app")).render(<ApolloProvider client={client}><App /></ApolloProvider>);
