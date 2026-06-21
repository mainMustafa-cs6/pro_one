import React from "react";
import InputRowHeader from "./input_row_header";

const MainBlood = () => {
  return (
    <form className="form container">
  
      <div className="row">
        <div className="form mb-3 col-sm-12 col-12 col-md-6">
          <InputRowHeader
            textName="First Name"
            typeInput="text"
            placeholder="Inter Thie First Name"
          />
        </div>
        <div className="form mb-3 col-sm-12 col-12 col-md-6">
          <InputRowHeader
            textName="Last Name"
            typeInput="text"
            placeholder="Inter Thie Last Name"
          />
        </div>

        <div className="form mb-3 col-sm-12 col-12 col-md-6 bacspace">
          <InputRowHeader textName="Age" typeInput="number" placeholder="Inter Thie Age number" />
        </div>
        <div className="form mb-3 col-sm-12 col-12 col-md-6">
          <InputRowHeader textName="Email" typeInput="email" placeholder="mustafa@gmail.com" />
        </div>

        <div className="form mb-3  col-sm-12 col-12 col-md-6">
          <InputRowHeader textName="Adderss" typeInput="text" placeholder="Inter Thie Adderss" />
        </div>
        <div className="form mb-3 col-sm-12 col-12 col-md-6">

          <InputRowHeader  textName="Phone Number"  typeInput="text"  placeholder="+249"  />
        </div>
  <div className="form mb-3 col-sm-12 col-12 col-md-6">
    <input class="btn btn-primary" type="submit" value="Submit"></input>
  </div>
      </div>
    </form>
  );
};

export default MainBlood;
