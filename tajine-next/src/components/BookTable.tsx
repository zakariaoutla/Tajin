"use client";
import React, { useState } from "react";

export default function BookTable() {
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    const formData = new FormData(e.currentTarget);
    const firstName = formData.get("firstName") as string;
    const lastName = formData.get("lastName") as string;
    const phone = formData.get("phone") as string;
    const date = formData.get("date") as string;

    if (!firstName) {
      setErrorMsg("Attention! Le champ prénom est obligatoire");
      return;
    }
    if (!lastName) {
      setErrorMsg("Attention! Le champ nom est obligatoire !");
      return;
    }
    if (phone.length < 6) {
      setErrorMsg("Attention! Le mot de passe (numéro) doit contenir au moins 6 caractères!");
      return;
    }
    
    if (date) {
      const today = new Date();
      const birthDate = new Date(date);
      let age = today.getFullYear() - birthDate.getFullYear();
      const m = today.getMonth() - birthDate.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }
      if (age < 18) {
        setErrorMsg("Attention! Vous être mineur!");
        return;
      }
    }

    setSuccessMsg("Success! Votre réservation a été valider !");
  };

  return (
    <div className="Book" id="book-table">
      <div className="px-4">
        <div className="row gx-5">
          <div className="book-img col-md-6">
            <div className="p-3"></div>
          </div>
          <div className="form-book col-md-6">
            <div className="p-3 text-center text-light">
              <h1>Make a Reservation</h1>
            </div>
            <div>
              <form className="book-text text-light" onSubmit={handleSubmit}>
                {errorMsg && (
                  <div className="alert alert-danger" dangerouslySetInnerHTML={{ __html: errorMsg }}></div>
                )}
                <div className="form-group row pt-5">
                  <div className="col">
                    <label className="form-label">First Name</label>
                    <input type="text" className="form-control" name="firstName" />
                  </div>
                  <div className="col">
                    <label className="form-label">Last Name</label>
                    <input type="text" className="form-control" name="lastName" />
                  </div>
                </div>
                <div className="form-group row pt-5">
                  <div className="col">
                    <label className="form-label">Email</label>
                    <input type="email" className="form-control" name="email" />
                  </div>
                  <div className="col">
                    <label className="form-label">Phone number</label>
                    <input type="number" className="form-control" name="phone" />
                  </div>
                  <div>
                    <div className="form-group row pt-5">
                      <div className="col">
                        <label className="form-label">Number of Guests</label>
                        <input type="number" className="form-control" name="guests" />
                      </div>
                      <div className="col">
                        <label className="form-label">Date of Reservation</label>
                        <input type="date" className="form-control text-light" name="date" />
                      </div>
                    </div>
                  </div>
                  <div className="btn12 text-center">
                    <button className="btn w-100" type="submit" style={{ textDecoration: 'none', color: 'white', borderRadius: '30px', backgroundColor: '#ef5423', padding: '18px', letterSpacing: '10px' }}>Submit</button>
                  </div>
                  {successMsg && (
                    <div className="alert alert-success text-center mt-3" dangerouslySetInnerHTML={{ __html: successMsg }}></div>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
