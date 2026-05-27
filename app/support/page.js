const handleSimulatedSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // 1. Capture the form data dynamically
    const formData = new FormData(e.target);
    const email = formData.get("email") || "User Email";
    const message = formData.get("message") || "No description provided.";
    const category = formData.get("category") || "General";
    
    // 2. Create the ticket object
    const newTicket = {
      id: Date.now(),
      type: activeTab === "report" ? "report" : "contact",
      email: email,
      message: message,
      category: category,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
      status: "pending"
    };

    // 3. Save to Local Storage Database
    setTimeout(() => {
      const existingTickets = JSON.parse(localStorage.getItem("dealDraft_support") || "[]");
      localStorage.setItem("dealDraft_support", JSON.stringify([newTicket, ...existingTickets]));
      
      setIsSubmitting(false);
      setSuccessMsg("Submitted successfully! Our team will review this shortly.");
      e.target.reset(); // Clear the form
      
      setTimeout(() => setSuccessMsg(""), 3000);
    }, 1200);
  };