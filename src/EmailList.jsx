import React from "react";
import EmailItem from "./EmailItem";

const EmailList = ({ emails, currentMailbox }) => {
  // Conditional rendering: Empty mailbox
  if (emails.length === 0) {
    return <p>Your {currentMailbox} is empty!</p>;
  }

  // Otherwise, render email items
  return (
    <div>
      {emails.map((email) => (
        <EmailItem key={email.id} email={email} />
      ))}
    </div>
  );
};

export default EmailList;
