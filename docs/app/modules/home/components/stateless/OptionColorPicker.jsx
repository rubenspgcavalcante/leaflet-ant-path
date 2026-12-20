import React from 'react';
import { HexColorInput, HexColorPicker } from 'react-colorful';

export default ({ property, option, display, align = 'left', onClick, onBlur, onChange }) => (
  <div
    className={`option-color-picker dropdown ${display ? 'is-active' : ''} is-${align}`}
    onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) {
        onBlur();
      }
    }}
  >
    <div className="dropdown-trigger" >
      <label >
        <small ><b >{property}</b ></small >
      </label ><br />
      <button className={`button is-small ${display ? 'is-primary' : 'is-dark'}`} onClick={onClick} aria-haspopup="true"
              aria-controls={`dropdown-menu-${property}`} >

        <span >{option}</span >
        <span className="icon is-small" >
              <i className="fa fa-angle-down" aria-hidden="true" />
            </span >
      </button >
    </div >
    <div className="dropdown-menu" id={`dropdown-menu-${property}`} role="menu" >
      <div className="dropdown-content">
        <HexColorPicker aria-label={`${property} color picker`} color={option} onChange={onChange} />
        <div className="field mt-3">
          <div className="control">
            <HexColorInput
              aria-label={`${property} hex value`}
              className="input is-small"
              color={option}
              onChange={onChange}
              prefixed
            />
          </div>
        </div>
      </div>
    </div >
  </div >
);
