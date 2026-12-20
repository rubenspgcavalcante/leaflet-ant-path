import { connect } from "react-redux";
import { resetOptions, updateOptions } from "../../actions/demo";

import OptionsSample from "../OptionsSample";
import { loadVector } from "modules/core/actions/demo";

const mapStateToProps = ({ vectors, options }) => ({
  vectors,
  options
});

const mapDispatchToProps = {
  loadVector,
  updateOptions,
  resetOptions
};

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(OptionsSample);
