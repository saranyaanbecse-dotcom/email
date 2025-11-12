import React, { useState } from "react";
import EmailList from "./EmailList";

const App = () => {
  // Current mailbox state
  const [currentMailbox, setCurrentMailbox] = useState("inbox");

  // Email data structure
  const emails = [
    { id: 1, subject: "Meeting Tomorrow", sender: "hr@company.com", isRead: false, mailbox: "inbox" },
    { id: 2, subject: "Welcome to our platform", sender: "support@service.com", isRead: true, mailbox: "inbox" },
    { id: 3, subject: "Limited Time Offer!", sender: "promo@ads.com", isRead: true, mailbox: "spam" },
    { id: 4, subject: "Draft: Project Proposal", sender: "you@yourmail.com", isRead: false, mailbox: "drafts" },
  ];

  // Filter emails based on selected mailbox
  const filteredEmails = emails.filter((email) => email.mailbox === currentMailbox);

  return (
    <div style={{ fontFamily: "Arial", maxWidth: "600px", margin: "20px auto" }}>
      <h2>Email Inbox Viewer</h2>

      {/* Mailbox Toggle Buttons */}
      <div style={{ marginBottom: "20px" }}>
        <button onClick={() => setCurrentMailbox("inbox")}>Inbox</button>
        <button onClick={() => setCurrentMailbox("spam")}>Spam</button>
        <button onClick={() => setCurrentMailbox("drafts")}>Drafts</button>
      </div>

      {/* Email List */}
      <EmailList emails={filteredEmails} currentMailbox={currentMailbox} />
    </div>
  );
};

export default App;
