import React from "react";

const MainBlood = () => {
  return (
    <div className="container">
      <form action="" method="get">
        <div className="InputForm">
          <label htmlFor="FN">First Name</label>
          <input type="text" name="FirstNameInput" id="FN" />
        
      
          <label htmlFor="LN">Last Name</label>
          <input type="text" name="LastNameInput" id="LN" />
      </div>

        <div className="InputForm">
          <label htmlFor="Em">Email</label>
          <input type="text" name="EmailInput" id="Em" />
      
      
          <label htmlFor="Age">Age</label>
          <input type="number" name="AgeInput" id="Age" />
        </div>

        <div className="InputForm">
          <label htmlFor="Adderss">Adderss</label>
          <input type="text" name="AdderssInput" id="Adderss" />
      
      
          <label htmlFor="Phon">Phone Number</label>
          <input type="number" name="PhonNumberInput" id="Phon" />
        </div>
        <br />

      <div className="btn_button">
          <input type="button" value="Insert"  />
          <input type="button" value="Update" />
          <input type="button" value="Delet" />
          <input type="button" value="search" />
      </div>
      </form>
    </div>
  );
};

export default MainBlood;
