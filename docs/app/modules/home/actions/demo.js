import { RESET_OPTIONS, UPDATE_OPTIONS } from "./index";

export const updateOptions = (options) => ({ type: UPDATE_OPTIONS, payload: options });

export const resetOptions = () => ({ type: RESET_OPTIONS });

