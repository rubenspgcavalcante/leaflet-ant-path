import React, { PureComponent } from "react";
import { func } from "prop-types";
import throttle from "lodash/throttle";

import OptionSlider from "./stateless/OptionSlider";
import OptionColorPicker from "./stateless/OptionColorPicker";
import * as vectors from "../../../utils/vectors.constant";

const vectorLabels = {
  [vectors.POLYLINE]: "Polyline",
  [vectors.POLYGON]: "Polygon",
  [vectors.RECTANGLE]: "Rectangle",
  [vectors.CIRCLE]: "Circle",
};

const ToggleOptions = ({ options, onChange }) => (
  <div className="field">
    <div className="control is-inline">
      <label className="checkbox">
        <input
          type="checkbox"
          checked={options.paused}
          onChange={(ev) => onChange({ paused: ev.target.checked })}
        />
        <small>
          <b>paused</b>
        </small>
      </label>
    </div>
    <div className="control is-inline">
      <label className="checkbox">
        <input
          type="checkbox"
          checked={options.reverse}
          onChange={(ev) => onChange({ reverse: ev.target.checked })}
        />
        <small>
          <b>reverse</b>
        </small>
      </label>
    </div>
    <div className="control is-inline">
      <label className="checkbox">
        <input
          type="checkbox"
          checked={options.hardwareAcceleration}
          onChange={(ev) => onChange({ hardwareAcceleration: ev.target.checked })}
        />
        <small>
          <b>hardwareAcceleration</b>
        </small>
      </label>
    </div>
  </div>
);

export default class Controls extends PureComponent {
  static propTypes = {
    updateOptions: func.isRequired,
    loadVector: func.isRequired,
    onReset: func.isRequired,
  };

  delayedChange = throttle((options) => {
    this.props.updateOptions(options);
  }, 50);

  constructor(props) {
    super(props);
    this.state = {
      showColorPicker: false,
      showPulseColorPicker: false,
    };
  }

  closeDropdown(id) {
    const capitalized = id[0].toUpperCase() + id.slice(1);
    const property = `show${capitalized}Picker`;
    this.setState(() => ({ [property]: false }));
  }

  toggleDropdown(id) {
    if (id === "color") {
      this.setState((prev) => ({
        showColorPicker: !prev.showColorPicker,
        showPulseColorPicker: false,
      }));
    } else if (id === "pulseColor") {
      this.setState((prev) => ({
        showColorPicker: false,
        showPulseColorPicker: !prev.showPulseColorPicker,
      }));
    }
  }

  render() {
    const delayedChange = this.delayedChange.bind(this);
    const { options, onReset } = this.props;
    const { showColorPicker, showPulseColorPicker } = this.state;

    return (
      <div>
        <div className="instrument-heading">
          <div>
            <h2>Instruments</h2>
          </div>
          <button
            aria-label="Reset route settings"
            className="reset-control"
            onClick={onReset}
            type="button"
          >
            Reset
          </button>
        </div>
        <ToggleOptions options={options} onChange={delayedChange} />
        <div className="field">
          <div className="control has-icons-left">
            <div className="select is-rounded">
              <select
                value={options.use}
                onChange={(ev) => {
                  const use = ev.target.value;
                  if (use === vectors.CIRCLE) {
                    this.props.updateOptions({ ...options, use, radius: 300 });
                  } else {
                    delete options.radius;
                    this.props.updateOptions({ ...options, use });
                  }
                  this.props.loadVector(use);
                }}
              >
                {Object.values(vectors).map((vector) => (
                  <option key={vector} value={vector}>
                    {vectorLabels[vector]}
                  </option>
                ))}
              </select>
            </div>
            <div className="icon is-small is-left">
              <i className="fa fa-exchange" />
            </div>
          </div>
        </div>

        <OptionSlider
          property="delay"
          onOptionChange={(delay) => delayedChange({ delay })}
          min={1}
          max={800}
          option={options.delay}
        />

        <OptionSlider
          property="weight"
          onOptionChange={(weight) => delayedChange({ weight })}
          min={1}
          max={20}
          option={options.weight}
        />

        {options.use === vectors.CIRCLE ? (
          <OptionSlider
            property="radius"
            onOptionChange={(radius) => delayedChange({ radius })}
            min={100}
            max={800}
            option={options.radius}
          />
        ) : null}

        <div className="columns">
          <div className="column is-6">
            <OptionSlider
              property="dashArray[0]"
              onOptionChange={(dashArrayX) =>
                delayedChange({ dashArray: [dashArrayX, options.dashArray[1]] })
              }
              min={1}
              max={100}
              option={options.dashArray[0]}
            />
          </div>

          <div className="column is-6">
            <OptionSlider
              property="dashArray[1]"
              onOptionChange={(dashArrayY) =>
                delayedChange({ dashArray: [options.dashArray[0], dashArrayY] })
              }
              min={1}
              max={100}
              option={options.dashArray[1]}
            />
          </div>
        </div>
        <div className="columns is-mobile">
          <div className="column is-centered is-6">
            <OptionColorPicker
              onClick={() => this.toggleDropdown("color")}
              onBlur={() => this.closeDropdown("color")}
              display={showColorPicker}
              property="color"
              option={options.color}
              onChange={(color) => this.props.updateOptions({ color })}
            />
          </div>
          <div className="column is-centered is-6">
            <OptionColorPicker
              onClick={() => this.toggleDropdown("pulseColor")}
              display={showPulseColorPicker}
              property="pulseColor"
              option={options.pulseColor}
              align="right"
              onBlur={() => this.closeDropdown("pulseColor")}
              onChange={(pulseColor) => this.props.updateOptions({ pulseColor })}
            />
          </div>
        </div>
      </div>
    );
  }
}
