import React from "react";

const EmailItem = ({ email }) => {
  const itemStyle = {
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "10px",
    marginBottom: "10px",
    backgroundColor: email.isRead ? "#f5f5f5" : "#fff",
   
  };

  const subjectStyle = {
    fontWeight: email.isRead ? "normal" : "bold",
  };

  return (
    <div style={itemStyle}>
      <p><strong>From:</strong> {email.sender}</p>
      <p style={subjectStyle}>{email.subject}</p>
    </div>
  );
};

export default EmailItem;
