const GuestInfo = ({ guest, onBack }) => {
  return (
    <div className="guest-info">
      <h2>Guest Details</h2>
      <p>Name: {guest.name}</p>
      <p>Email: {guest.email}</p>
      <p>Phone: {guest.phone}</p>
      <p>Bio: {guest.bio}</p>
      <p>Job: {guest.job}</p>

      <button className="back-button" onClick={onBack}>
        ← Back to Guest List
      </button>
    </div>
  );
};

export default GuestInfo;
