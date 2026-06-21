import React from "react";

const InputRowHeader = (LabelName) => {
  return (
    <>

      <label for="floatingInput">{LabelName.textName}</label>
      <input  type={LabelName.typeInput}  class="form-control"  id="floatingInput"  placeholder={LabelName.placeholder}
      ></input>

    </>
  );
};

export default InputRowHeader;
